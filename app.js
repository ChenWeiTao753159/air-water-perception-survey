const get = (id) => document.getElementById(id);
const results = get("results");
const filters = get("filters");
const reader = get("reading");
const topics = ["全部", ...new Set(papers.map(paper => paper.topic))];
const selected = new Set();
let topic = "全部";
let view = "cards";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

const tags = paper => paper.modalities.map(name => '<span class="tag">' + escapeHtml(name) + '</span>').join("");
const link = paper => {
  const source = paper.pdfUrl || paper.url;
  const label = paper.pdfUrl ? "打开公开 PDF" : paper.pages ? "访问论文页" : "访问数据集";
  return '<a href="' + escapeHtml(source) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
};
const archive = paper => paper.pages ? "本地已归档 · " + paper.pages + " 页" : "数据集项目页";
const pick = paper => '<label class="pick"><input type="checkbox" value="' + paper.id +
  '" aria-label="对比 ' + escapeHtml(paper.title) + '"' + (selected.has(paper.id) ? ' checked' : '') + '>对比</label>';
const meta = paper => escapeHtml([paper.author, paper.venue, paper.year].join(" · "));
const readingLink = paper => readings[paper.id]
  ? '<a class="reading-link" href="#reading-' + escapeHtml(paper.id) + '">查看精读</a>'
  : "";

function renderCard(paper) {
  return '<article class="paper' + (paper.topic === "联合感知" ? ' focus' : '') + '">' +
    '<div><span class="evidence">' + escapeHtml(paper.evidence) + '</span></div>' +
    '<h3>' + escapeHtml(paper.title) + '</h3><p class="meta">' + meta(paper) + '</p><p class="meta">' + archive(paper) + '</p>' +
    '<p class="summary">' + escapeHtml(paper.summary) + '</p><div class="tags">' + tags(paper) + '</div>' +
    '<details><summary>查看实验与证据</summary><p>' + escapeHtml(paper.experiment + ' · ' + paper.roles + ' · ' + paper.source) +
    '</p><p>' + escapeHtml(paper.note) + '</p></details><div class="actions"><div class="paper-links">' +
    readingLink(paper) + link(paper) + '</div>' + pick(paper) + '</div></article>';
}

function renderTable(matches) {
  const rows = matches.map(paper => '<tr><td><strong>' + escapeHtml(paper.title) + '</strong><p class="meta">' +
    meta(paper) + '</p>' + readingLink(paper) + '</td><td><div class="tags">' + tags(paper) + '</div></td><td>' +
    escapeHtml(paper.experiment) + '</td><td>' + escapeHtml(paper.evidence) + '<p class="meta">' +
    escapeHtml(paper.roles) + '</p></td><td>' + link(paper) + '<p class="meta">' + archive(paper) + '</p></td><td>' + pick(paper) + '</td></tr>');
  return '<div class="table-wrap" tabindex="0" aria-label="文献表格，支持横向滚动"><table class="list-table">' +
    '<thead><tr><th>文献</th><th>模态</th><th>实验</th><th>目标与证据</th><th>来源</th><th>选择</th></tr></thead><tbody>' +
    rows.join("") + '</tbody></table></div>';
}

function updateSelection() {
  get("compare-bar").hidden = selected.size === 0;
  get("selection").textContent = '已选 ' + selected.size + ' / 3 篇';
  get("open-compare").disabled = selected.size < 2;
  for (const checkbox of results.querySelectorAll("input[type=checkbox]")) {
    checkbox.checked = selected.has(checkbox.value);
    checkbox.disabled = selected.size >= 3 && !checkbox.checked;
  }
}

function render() {
  const words = get("query").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const modality = get("modality").value;
  const experiment = get("experiment").value;
  const matches = papers.filter(paper =>
    (topic === "全部" || paper.topic === topic) &&
    (!modality || paper.modalities.includes(modality)) &&
    (!experiment || paper.experiment === experiment) &&
    words.every(word => [...Object.values(paper), ...(readings[paper.id] || []),
      ...(readingDetails[paper.id] || [])].join(" ").toLowerCase().includes(word))
  );
  const sorters = {
    recent: (a, b) => b.year - a.year,
    oldest: (a, b) => a.year - b.year,
    title: (a, b) => a.title.localeCompare(b.title, "zh-CN")
  };
  const sorter = sorters[get("sort").value];
  if (sorter) matches.sort(sorter);
  get("count").textContent = '显示 ' + matches.length + ' / ' + papers.length + ' 条';
  for (const button of get("topics").children) button.setAttribute("aria-pressed", button.dataset.topic === topic);
  for (const id of ["cards", "table"]) get(id).setAttribute("aria-pressed", id === view);
  results.innerHTML = !matches.length
    ? '<p class="empty">没有符合条件的文献。可清除筛选或换一个关键词。</p>'
    : view === "cards" ? '<div class="grid">' + matches.map(renderCard).join("") + '</div>' : renderTable(matches);
  updateSelection();
}

function renderComparison() {
  const items = [...selected].map(id => papers.find(paper => paper.id === id));
  const fields = [
    ["观测对象", paper => paper.roles],
    ["感知输入", paper => paper.modalities.join(" / ") || "见论文"],
    ["实验类型", paper => paper.experiment],
    ["同场证据", paper => paper.evidence],
    ["PDF 归档", archive],
    ["研究方法", paper => readings[paper.id]?.[0] || paper.summary],
    ["关键结果", paper => readings[paper.id]?.[1] || "见来源"],
    ["结果与核实范围", paper => paper.note + "（已读" + paper.source + "）"]
  ];
  const rows = fields.map(([label, value]) => '<tr><th scope="row">' + label + '</th>' +
    items.map(paper => '<td>' + escapeHtml(value(paper)) + '</td>').join("") + '</tr>');
  get("comparison-body").innerHTML = '<div class="table-wrap" tabindex="0" aria-label="对比表格，支持横向滚动"><table><thead><tr><th scope="col">比较维度</th>' +
    items.map(paper => '<th scope="col">' + escapeHtml(paper.title) + '</th>').join("") +
    '</tr></thead><tbody>' + rows.join("") + '<tr><th scope="row">来源</th>' +
    items.map(paper => '<td><div class="paper-links">' + readingLink(paper) + link(paper) + '</div></td>').join("") +
    '</tr></tbody></table></div>';
  get("comparison").showModal();
}

function renderReadingFigures(paper) {
  const figures = readingFigures[paper.id];
  if (!figures) return "";
  return '<section class="reading-section"><h3>关键图</h3><div class="reading-figures">' +
    figures.map(([file, alt, caption, credit, licensed]) => {
      const path = 'figures/' + file + '.webp';
      const license = licensed
        ? ' · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>'
        : "";
      return '<figure><a href="' + path + '" target="_blank" rel="noopener noreferrer" aria-label="放大图片：' +
        escapeHtml(alt) + '"><img src="' + path + '" alt="' + escapeHtml(alt) + '" decoding="async" loading="lazy"></a>' +
        '<figcaption><p>' + escapeHtml(caption) + '</p><p class="meta"><a href="' + escapeHtml(paper.url) +
        '" target="_blank" rel="noopener noreferrer">' + escapeHtml(credit) + '</a>' + license + '</p></figcaption></figure>';
    }).join("") + '</div></section>';
}

function renderReading() {
  const match = /^#reading-([\w-]+)$/.exec(location.hash);
  const paper = match && papers.find(item => item.id === match[1]);
  const reading = paper && readings[paper.id];
  if (!reading) {
    if (reader.open) reader.close();
    return;
  }
  const comparison = get("comparison");
  if (comparison.open) comparison.close();
  get("reading-title").textContent = paper.title;
  get("reading-meta").textContent = [paper.author, paper.venue, paper.year].join(" · ");
  const [method, result, limits, source] = reading;
  const [methodDetail, design, reproduce] = readingDetails[paper.id];
  const section = (label, ...paragraphs) => '<section class="reading-section"><h3>' + label +
    '</h3>' + paragraphs.map(paragraph => '<p>' + escapeHtml(paragraph) + '</p>').join("") + '</section>';
  get("reading-body").innerHTML =
    section("方法与流程", method, methodDetail) +
    section("实验设计", design) +
    section("关键结果", result) +
    renderReadingFigures(paper) +
    section("适用条件", limits) +
    section("复现要点", reproduce) +
    section("原文定位", source);
  get("reading-source").innerHTML = '<div class="paper-links"><a href="' + escapeHtml(paper.url) +
    '" target="_blank" rel="noopener noreferrer">论文页面</a>' + (paper.pdfUrl ? link(paper) : "") + '</div>';
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
}

for (const name of topics) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.topic = name;
  const total = name === "全部" ? papers.length : papers.filter(paper => paper.topic === name).length;
  button.innerHTML = escapeHtml(name) + '<span>' + total + '</span>';
  button.addEventListener("click", () => { topic = name; render(); });
  get("topics").append(button);
}
for (const [id, options] of [
  ["modality", papers.flatMap(paper => paper.modalities)],
  ["experiment", papers.map(paper => paper.experiment)]
]) {
  for (const option of new Set(options)) get(id).add(new Option(option, option));
}

filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("input", render);
get("reset").addEventListener("click", () => { filters.reset(); topic = "全部"; render(); });
get("joint").addEventListener("click", () => { filters.reset(); topic = "联合感知"; render(); });
for (const id of ["cards", "table"]) get(id).addEventListener("click", () => { view = id; render(); });
results.addEventListener("change", event => {
  const checkbox = event.target;
  if (!checkbox.matches("input[type=checkbox]")) return;
  if (!checkbox.checked) selected.delete(checkbox.value);
  else if (selected.size < 3) selected.add(checkbox.value);
  updateSelection();
});
get("clear-selection").addEventListener("click", () => { selected.clear(); updateSelection(); });
get("open-compare").addEventListener("click", renderComparison);
window.addEventListener("hashchange", renderReading);
reader.addEventListener("close", () => {
  if (location.hash.startsWith("#reading-")) history.replaceState(null, "", "#library");
});
const archived = papers.filter(paper => paper.pages).length;
const readingCount = papers.filter(paper => readings[paper.id]).length;
get("archive-status").textContent = archived + " 篇论文已归档 · " + readingCount + " 篇精读 · " +
  (papers.length - archived) + " 个数据集项目页";
render();
renderReading();
