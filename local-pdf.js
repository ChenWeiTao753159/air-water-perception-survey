(() => {
  const dialog = document.createElement("dialog");
  dialog.className = "local-pdf";
  dialog.setAttribute("aria-labelledby", "local-pdf-title");
  dialog.innerHTML = `
    <div class="dialog-head">
      <h2 id="local-pdf-title">本地 PDF</h2>
      <form method="dialog"><button type="submit">关闭</button></form>
    </div>
    <p role="status"></p>
    <div class="paper-links">
      <button type="button" data-folder>选择 PDF 目录</button>
      <button type="button" data-file>手动选择 PDF</button>
      <a target="_blank" rel="noopener noreferrer" hidden>在新标签页打开</a>
    </div>
    <input type="file" accept=".pdf,application/pdf" hidden>
    <iframe title="本地 PDF 预览" hidden></iframe>`;
  document.body.append(dialog);
  const status = dialog.querySelector("[role=status]");
  const folderButton = dialog.querySelector("[data-folder]");
  const fileInput = dialog.querySelector("input");
  const preview = dialog.querySelector("iframe");
  const external = dialog.querySelector("a");
  let filename;
  let objectUrl;
  let directory;
  let nextPreview = 0;
  const canSelectFolder = typeof window.showDirectoryPicker === "function";
  folderButton.hidden = !canSelectFolder;

  // 只记住浏览器授权的目录句柄，PDF 文件始终从本机按需读取。
  const storage = canSelectFolder && window.indexedDB ? new Promise((resolve, reject) => {
    const request = indexedDB.open("air-water-local-pdf", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("settings");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).then(db => new Promise((resolve, reject) => {
    const request = db.transaction("settings").objectStore("settings").get("directory");
    request.onsuccess = () => {
      directory ??= request.result;
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  })).catch(() => null) : Promise.resolve(null);

  function clearPreview() {
    preview.hidden = external.hidden = true;
    preview.removeAttribute("src");
    external.removeAttribute("href");
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
  }

  function showPdf(file) {
    clearPreview();
    objectUrl = URL.createObjectURL(file.slice(0, file.size, "application/pdf"));
    preview.src = external.href = objectUrl;
    preview.hidden = external.hidden = false;
    status.textContent = file.name;
  }

  async function openFromDirectory(handle) {
    const request = ++nextPreview;
    const expected = filename;
    try {
      const file = await (await handle.getFileHandle(expected)).getFile();
      if (dialog.open && request === nextPreview) showPdf(file);
    } catch (error) {
      if (!dialog.open || request !== nextPreview) return;
      status.textContent = error.name === "NotFoundError"
        ? `目录中找不到 ${expected}，请重选目录或手动选择文件。`
        : `无法读取 ${expected}，请重选目录或手动选择文件。`;
    }
  }

  document.addEventListener("click", async event => {
    const button = event.target.closest("button[data-local-pdf]");
    if (!button) return;
    filename = button.dataset.localPdf;
    const request = ++nextPreview;
    clearPreview();
    dialog.showModal();
    status.textContent = canSelectFolder
      ? `请选择 air-water-survey-papers 目录以打开 ${filename}，也可手动选择文件。`
      : `请手动选择 ${filename}。`;
    if (!canSelectFolder) {
      fileInput.click();
      return;
    }
    await storage;
    if (!dialog.open || request !== nextPreview) return;
    if (!directory) {
      await chooseDirectory();
      return;
    }
    try {
      const permission = await directory.requestPermission({mode: "read"});
      if (!dialog.open || request !== nextPreview) return;
      if (permission === "granted") await openFromDirectory(directory);
      else status.textContent = "目录访问尚未授权，可重新选择 PDF 目录或手动选择文件。";
    } catch {
      if (dialog.open && request === nextPreview) {
        status.textContent = "无法恢复目录访问，请重新选择 PDF 目录或手动选择文件。";
      }
    }
  });

  async function chooseDirectory() {
    if (folderButton.disabled) return;
    const request = ++nextPreview;
    folderButton.disabled = true;
    try {
      directory = await window.showDirectoryPicker({
        mode: "read", id: "air-water-pdf-archive", startIn: directory || "desktop"
      });
      const db = await storage;
      if (db) {
        try { db.transaction("settings", "readwrite").objectStore("settings").put(directory, "directory"); }
        catch { /* 本页仍可继续使用当前目录。 */ }
      }
      if (dialog.open && request === nextPreview) await openFromDirectory(directory);
    } catch (error) {
      if (error.name !== "AbortError" && dialog.open && request === nextPreview) {
        status.textContent = "浏览器无法打开目录，请手动选择 PDF。";
      }
    } finally {
      folderButton.disabled = false;
    }
  }

  folderButton.addEventListener("click", chooseDirectory);
  dialog.querySelector("[data-file]").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const [file] = fileInput.files;
    fileInput.value = "";
    if (!file || !dialog.open) return;
    ++nextPreview;
    if (file.name.toLowerCase() !== filename.toLowerCase()) {
      status.textContent = `所选文件为 ${file.name}，请改选 ${filename}。`;
      return;
    }
    showPdf(file);
  });
  dialog.addEventListener("close", () => {
    ++nextPreview;
    clearPreview();
  });
})();
