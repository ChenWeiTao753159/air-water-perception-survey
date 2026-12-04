(() => {
  const paperId = new URLSearchParams(location.search).get("paper");
  const paper = papers.find(item => item.id === paperId);
  const status = document.getElementById("pdf-status");
  const filename = paper?.localPdf;
  if (!filename) {
    status.textContent = "这个条目没有本地 PDF。";
    return;
  }

  document.title = filename + "｜本地 PDF";
  const restore = document.getElementById("pdf-restore");
  const folder = document.getElementById("pdf-folder");
  const manual = document.getElementById("pdf-manual");
  const input = document.getElementById("pdf-input");
  const preview = document.getElementById("pdf-preview");
  const canSelectFolder = typeof window.showDirectoryPicker === "function";
  let directory;
  let objectUrl;
  let request = 0;
  status.textContent = canSelectFolder
    ? `首次使用请选择 air-water-survey-papers 目录，以打开 ${filename}。`
    : `请手动选择 ${filename}。`;
  folder.hidden = !canSelectFolder;
  manual.hidden = false;

  // 与文献索引同源，只复用授权过的目录句柄，PDF 仍从本机读取。
  const storage = canSelectFolder && window.indexedDB ? new Promise((resolve, reject) => {
    const open = indexedDB.open("air-water-local-pdf", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("settings");
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  }).catch(() => null) : Promise.resolve(null);

  function showPdf(file) {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file.slice(0, file.size, "application/pdf"));
    preview.src = objectUrl;
    preview.hidden = false;
    status.textContent = file.name;
  }

  async function openFromDirectory(handle, current) {
    try {
      const file = await (await handle.getFileHandle(filename)).getFile();
      if (current === request) showPdf(file);
    } catch (error) {
      if (current !== request) return;
      status.textContent = error.name === "NotFoundError"
        ? `目录中找不到 ${filename}，请重选目录或手动选择文件。`
        : `无法读取 ${filename}，请重选目录或手动选择文件。`;
    }
  }

  async function useSavedDirectory() {
    const db = await storage;
    if (!db || request) return;
    const get = db.transaction("settings").objectStore("settings").get("directory");
    get.onsuccess = async () => {
      if (request || !get.result) return;
      directory = get.result;
      try {
        const permission = await directory.queryPermission({mode: "read"});
        if (request) return;
        if (permission === "granted") await openFromDirectory(directory, request);
        else if (permission === "prompt") {
          restore.hidden = false;
          status.textContent = `请允许访问已选目录以打开 ${filename}。`;
        }
      } catch {
        // 保留重新选择目录和手动选文件的入口。
      }
    };
  }

  restore.addEventListener("click", async () => {
    const current = ++request;
    restore.disabled = true;
    try {
      const permission = await directory.requestPermission({mode: "read"});
      if (current !== request) return;
      if (permission === "granted") {
        restore.hidden = true;
        await openFromDirectory(directory, current);
      } else {
        status.textContent = "目录访问尚未授权，可重新选择目录或手动选择 PDF。";
      }
    } catch {
      if (current === request) status.textContent = "无法恢复目录访问，请重新选择目录或手动选择 PDF。";
    } finally {
      restore.disabled = false;
    }
  });

  folder.addEventListener("click", async () => {
    const current = ++request;
    folder.disabled = true;
    try {
      const handle = await window.showDirectoryPicker({
        mode: "read", id: "air-water-pdf-archive", startIn: directory || "desktop"
      });
      if (current !== request) return;
      directory = handle;
      restore.hidden = true;
      const db = await storage;
      if (db) {
        try { db.transaction("settings", "readwrite").objectStore("settings").put(handle, "directory"); }
        catch { /* 本标签页仍可打开已选目录中的 PDF。 */ }
      }
      await openFromDirectory(handle, current);
    } catch (error) {
      if (current === request && error.name !== "AbortError") {
        status.textContent = "浏览器无法打开目录，请手动选择 PDF。";
      }
    } finally {
      folder.disabled = false;
    }
  });

  manual.addEventListener("click", () => input.click());
  input.addEventListener("change", () => {
    const [file] = input.files;
    input.value = "";
    if (!file) return;
    ++request;
    if (file.name.toLowerCase() !== filename.toLowerCase()) {
      status.textContent = `所选文件为 ${file.name}，请改选 ${filename}。`;
      return;
    }
    showPdf(file);
  });
  useSavedDirectory().catch(() => {});
})();
