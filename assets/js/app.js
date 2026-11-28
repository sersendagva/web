(() => {
  const cfg = window.PHYSICS_CONFIG || {};
  const apiRoot = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/content`;
  const rawRoot = `https://raw.githubusercontent.com/${cfg.owner}/${cfg.repo}/${cfg.branch}/content`;
  const dialog = document.getElementById("content-dialog");
  const dialogBody = document.getElementById("dialog-body");
  const allLessons = [];
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("ai-link").href = cfg.chatgptUrl || "https://chatgpt.com/";

  function safeText(value) { return String(value || "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function card(item, kind) {
    const grade = item.grade ? `${item.grade}-р анги` : (kind === "experiments" ? "ТУРШИЛТ" : kind === "tests" ? "СОРИЛ" : "ХИЧЭЭЛ");
    const cardEl = document.createElement("article");
    cardEl.className = "resource-card";
    cardEl.innerHTML = `<div class="card-top"><span class="tag">${safeText(grade)}</span><span aria-hidden="true">✦</span></div>
      <h3>${safeText(item.title || "Гарчиггүй")}</h3><p>${safeText(item.summary || item.description || "Дэлгэрэнгүй мэдээлэл үзэх.")}</p>
      <button class="card-link" type="button">Дэлгэрэнгүй үзэх →</button>`;
    cardEl.querySelector("button").addEventListener("click", () => showItem(item, kind));
    return cardEl;
  }
  async function fetchCollection(name) {
    if (!cfg.owner || cfg.owner === "YOUR_GITHUB_USERNAME") throw new Error("assets/js/config.js файлд GitHub owner болон repo тохируулна уу.");
    const res = await fetch(`${apiRoot}/${name}?ref=${encodeURIComponent(cfg.branch || "main")}`);
    if (res.status === 404) return [];
    if (!res.ok) throw new Error(`GitHub API алдаа: ${res.status}`);
    const entries = await res.json();
    const jsonFiles = entries.filter(x => x.type === "file" && x.name.endsWith(".json"));
    return Promise.all(jsonFiles.map(async file => {
      const r = await fetch(`${rawRoot}/${name}/${encodeURIComponent(file.name)}`);
      if (!r.ok) return null;
      const item = await r.json();
      item._filename = file.name;
      return item;
    })).then(a => a.filter(Boolean));
  }
  function showItem(item, kind) {
    const title = safeText(item.title || "Материал");
    let body = `<span class="tag">${safeText(item.grade ? item.grade + "-р анги" : kind.toUpperCase())}</span><h2>${title}</h2><p>${safeText(item.summary || item.description || "")}</p>`;
    if (item.video) body += `<p><a href="${safeText(item.video)}" target="_blank" rel="noopener">Видео үзэх ↗</a></p>`;
    if (item.pdf) body += `<p><a href="${safeText(item.pdf)}" target="_blank" rel="noopener">PDF материал нээх ↗</a></p>`;
    if (item.body) body += `<div class="markdown-body">${window.marked ? marked.parse(item.body) : safeText(item.body)}</div>`;
    if (item.questions && Array.isArray(item.questions)) {
      body += "<h3>Асуултууд</h3><ol>" + item.questions.map(q => `<li>${safeText(q.question || q)}</li>`).join("") + "</ol>";
    }
    body += `<p style="margin-top:25px"><button class="btn primary" id="ask-ai">AI-аас тайлбар асуух ↗</button></p>`;
    dialogBody.innerHTML = body;
    document.getElementById("ask-ai").addEventListener("click", () => {
      const prompt = `Би физикийн ${item.grade || ""}-р ангийн "${item.title || ""}" сэдвийг судалж байна. Дараах агуулгыг сурагчдад ойлгомжтой Монгол хэлээр тайлбарлаж, жишээ бодлого гаргаж өгнө үү:\n\n${item.body || item.summary || item.description || ""}`;
      window.open((cfg.chatgptUrl || "https://chatgpt.com/") + "?q=" + encodeURIComponent(prompt), "_blank", "noopener");
    });
    dialog.showModal();
  }
  function render(list, target, kind) {
    const el = document.getElementById(target);
    el.innerHTML = "";
    if (!list.length) { el.innerHTML = '<div class="empty">Одоогоор контент алга. Багшийн хэсгээс материал нэмнэ үү.</div>'; return; }
    list.forEach(item => el.appendChild(card(item, kind)));
  }
  function applyLessonFilters() {
    const q = document.getElementById("search").value.toLowerCase().trim();
    const grade = document.getElementById("grade-filter").value;
    render(allLessons.filter(x => (!grade || String(x.grade) === grade) && `${x.title} ${x.summary} ${x.body}`.toLowerCase().includes(q)), "lessons-list", "lessons");
  }
  async function init() {
    try {
      const [lessons, experiments, tests] = await Promise.all([
        fetchCollection("lessons"), fetchCollection("experiments"), fetchCollection("tests")
      ]);
      allLessons.push(...lessons);
      const grades = [...new Set(lessons.map(x => String(x.grade || "")).filter(Boolean))].sort((a,b)=>Number(a)-Number(b));
      grades.forEach(g => document.getElementById("grade-filter").insertAdjacentHTML("beforeend", `<option value="${safeText(g)}">${safeText(g)}-р анги</option>`));
      applyLessonFilters();
      render(experiments, "experiments-list", "experiments");
      render(tests, "tests-list", "tests");
    } catch (err) {
      ["lessons-list","experiments-list","tests-list"].forEach(id => document.getElementById(id).innerHTML = `<div class="empty">${safeText(err.message)}<br>README.md зааврыг дагаж тохируулна уу.</div>`);
    }
  }
  document.getElementById("search").addEventListener("input", applyLessonFilters);
  document.getElementById("grade-filter").addEventListener("change", applyLessonFilters);
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  init();
})();