(function () {
  const data = window.COURSE_DATA;
  const STORAGE_PROGRESS = "tw_study_progress_v1";
  const STORAGE_THEME = "tw_theme_v1";

  let activeTab = "all";
  let searchQuery = "";
  let progress = loadJson(STORAGE_PROGRESS, {});
  let lightboxState = { title: "", images: [], index: 0 };

  const root = document.getElementById("sections-root");
  const sidebarNav = document.getElementById("sidebar-nav");
  const sidebar = document.getElementById("sidebar");
  const toolsGrid = document.getElementById("tools-grid");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");
  const themeToggle = document.getElementById("theme-toggle");

  // Lightbox elements
  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxRaw = document.getElementById("lightbox-open-raw");

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(progress));
    updateProgressUI();
  }

  function getAllTrackableIds() {
    return [
      ...data.theory,
      ...data.labs,
      ...data.exercises,
      ...data.quizzes,
      ...data.project,
      ...data.archive2526
    ].map((item) => item.id);
  }

  function updateProgressUI() {
    const ids = getAllTrackableIds();
    const doneCount = ids.filter((id) => Boolean(progress[id])).length;
    const pct = ids.length ? Math.round((doneCount / ids.length) * 100) : 0;
    progressText.textContent = `${doneCount} / ${ids.length} (${pct}%)`;
    progressBar.style.width = `${pct}%`;
  }

  function matchesSearch(item) {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const haystack = [
      item.title,
      item.subtitle || "",
      item.description || "",
      item.summary || "",
      item.group || "",
      ...(item.rules || []),
      ...(item.snippets ? item.snippets.map((s) => `${s.title} ${s.code}`) : []),
      ...(item.tags || []),
      ...(item.links ? item.links.map((l) => l.label) : [])
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function iconForKind(kind) {
    if (kind === "pdf") return "📄";
    if (kind === "launch") return "🚀";
    if (kind === "zip") return "🗜️";
    return "📎";
  }

  function renderTheoryCard(item) {
    const isDone = Boolean(progress[item.id]);
    const tagsHtml = (item.tags || [])
      .slice(0, 5)
      .map((t) => `<span class="badge">${escapeHtml(t)}</span>`)
      .join("");

    const rulesHtml =
      item.rules && item.rules.length
        ? `<div class="rules-box">
            <div class="rules-title">Regole d'oro da ricordare</div>
            <ul class="rules-list">
              ${item.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>`
        : "";

    const snippetsHtml = (item.snippets || [])
      .map(
        (sn) => `
        <div class="snippet-box">
          <div class="snippet-header">
            <span>${escapeHtml(sn.title)} (${escapeHtml(sn.lang)})</span>
            <button class="mini-btn copy-code-btn" type="button">Copia codice</button>
          </div>
          <pre><code>${escapeHtml(sn.code)}</code></pre>
        </div>`
      )
      .join("");

    const linksHtml = (item.links || [])
      .map(
        (link) =>
          `<a class="link-btn ${escapeHtml(link.kind)}" href="${encodeURI(link.url)}" target="_blank" rel="noopener">
            ${iconForKind(link.kind)} ${escapeHtml(link.label)}
          </a>`
      )
      .join("");

    const quizBtnsHtml = (item.quizIds || [])
      .map((qid) => {
        const q = data.quizzes.find((x) => x.id === qid);
        if (!q) return "";
        return `<button class="link-btn launch" type="button" data-quiz-id="${escapeHtml(qid)}" data-idx="0">
          📝 Quiz: ${escapeHtml(q.title)} (${q.images.length})
        </button>`;
      })
      .join("");

    return `
      <article class="card ${isDone ? "done" : ""}" data-id="${escapeHtml(item.id)}">
        <div class="card-top">
          <div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            ${item.summary ? `<p class="card-sub">${escapeHtml(item.summary)}</p>` : ""}
          </div>
          <label class="check-wrap" title="Segna come studiato">
            <input type="checkbox" class="progress-check" data-id="${escapeHtml(item.id)}" ${isDone ? "checked" : ""}>
            <span>Studiato</span>
          </label>
        </div>
        <div class="badges">${tagsHtml}</div>
        ${
          rulesHtml || snippetsHtml
            ? `<div class="study-body">${rulesHtml}${snippetsHtml}</div>`
            : ""
        }
        <div class="links-row">${linksHtml}${quizBtnsHtml}</div>
      </article>
    `;
  }

  function renderCard(item, isQuiz = false) {
    const isDone = Boolean(progress[item.id]);
    const tagsHtml = (item.tags || [])
      .slice(0, 4)
      .map((t) => `<span class="badge">${escapeHtml(t)}</span>`)
      .join("");

    const serverBadge = item.needsServer
      ? `<span class="badge server" title="Richiede server locale (python3 -m http.server o XAMPP)">Richiede server</span>`
      : "";

    let bodyHtml = "";
    if (isQuiz) {
      const thumbs = item.images
        .map(
          (src, idx) =>
            `<button class="quiz-thumb-btn" type="button" data-quiz-id="${escapeHtml(item.id)}" data-idx="${idx}" title="Apri immagine ${idx + 1}">
              <img src="${encodeURI(src)}" alt="${escapeHtml(item.title)} ${idx + 1}" loading="lazy">
            </button>`
        )
        .join("");
      bodyHtml = `
        <div class="quiz-thumbs">${thumbs}</div>
        <div class="links-row">
          <button class="link-btn launch" type="button" data-quiz-id="${escapeHtml(item.id)}" data-idx="0">
            🖼️ Sfoglia Quiz (${item.images.length})
          </button>
        </div>
      `;
    } else {
      const linksHtml = (item.links || [])
        .map(
          (link) =>
            `<a class="link-btn ${escapeHtml(link.kind)}" href="${encodeURI(link.url)}" target="_blank" rel="noopener">
              ${iconForKind(link.kind)} ${escapeHtml(link.label)}
            </a>`
        )
        .join("");
      bodyHtml = `<div class="links-row">${linksHtml}</div>`;
    }

    const sub = item.subtitle || item.description || "";
    return `
      <article class="card ${isDone ? "done" : ""}" data-id="${escapeHtml(item.id)}">
        <div class="card-top">
          <div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            ${sub ? `<p class="card-sub">${escapeHtml(sub)}</p>` : ""}
          </div>
          <label class="check-wrap" title="Segna come completato">
            <input type="checkbox" class="progress-check" data-id="${escapeHtml(item.id)}" ${isDone ? "checked" : ""}>
            <span>Fatto</span>
          </label>
        </div>
        <div class="badges">${serverBadge}${tagsHtml}</div>
        ${bodyHtml}
      </article>
    `;
  }

  function renderSection(secId, sectionTitle, items, mode) {
    const filtered = items.filter(matchesSearch);
    if (!filtered.length) return "";

    const isTheory = mode === "theory";
    const isQuiz = mode === "quiz";
    const hasGroups = filtered.some((i) => i.group);

    if (!hasGroups) {
      return `
        <section class="section-block" id="${escapeHtml(secId)}">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(sectionTitle)}</h2>
          </div>
          <div class="${isTheory ? "theory-stack" : "cards-grid"}">
            ${filtered.map((item) => (isTheory ? renderTheoryCard(item) : renderCard(item, isQuiz))).join("")}
          </div>
        </section>
      `;
    }

    const groups = new Map();
    for (const item of filtered) {
      const g = item.group || "Altro";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(item);
    }

    let inner = "";
    for (const [groupName, groupItems] of groups.entries()) {
      inner += `
        <h3 class="group-heading">${escapeHtml(groupName)}</h3>
        <div class="${isTheory ? "theory-stack" : "cards-grid"}">
          ${groupItems.map((item) => (isTheory ? renderTheoryCard(item) : renderCard(item, isQuiz))).join("")}
        </div>
      `;
    }

    return `
      <section class="section-block" id="${escapeHtml(secId)}">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(sectionTitle)}</h2>
        </div>
        ${inner}
      </section>
    `;
  }

  function renderSidebar(visibleSections) {
    const links = visibleSections
      .map((s) => `<li><a href="#${escapeHtml(s.secId)}">${escapeHtml(s.short)}</a></li>`)
      .join("");
    sidebarNav.innerHTML = `${links}<li><a href="#sec-tools">🛠️ Note &amp; Strumenti</a></li>`;
  }

  function render() {
    const sections = [
      { key: "theory", secId: "sec-theory", short: "📚 Teoria & Regole", title: "📚 Teoria — Regole, Codice & Slide PDF", items: data.theory, mode: "theory" },
      { key: "labs", secId: "sec-labs", short: "🧪 Laboratori (01–07)", title: "🧪 Laboratori (lanciabili in HTML)", items: data.labs, mode: "card" },
      { key: "exercises", secId: "sec-exercises", short: "✏️ Esercizi & Demo", title: "✏️ Esercizi & Esempi", items: data.exercises, mode: "card" },
      { key: "quizzes", secId: "sec-quizzes", short: "📝 Quiz", title: "📝 Quiz (Teoria & Laboratori)", items: data.quizzes, mode: "quiz" },
      { key: "project", secId: "sec-project", short: "🎯 Progetto d'Esame", title: "🎯 Progetto d'Esame", items: data.project, mode: "card" },
      { key: "archive2526", secId: "sec-archive2526", short: "🗂️ Archivio 25-26", title: "🗂️ Archivio Corso 25-26", items: data.archive2526, mode: "card" }
    ];

    const activeSections = sections.filter((s) => activeTab === "all" || activeTab === s.key);
    renderSidebar(activeSections);

    const html = activeSections
      .map((s) => renderSection(s.secId, s.title, s.items, s.mode))
      .join("");

    root.innerHTML =
      html ||
      `<div class="empty-state">Nessun risultato trovato per "<strong>${escapeHtml(searchQuery)}</strong>".</div>`;
  }

  function renderTools() {
    toolsGrid.innerHTML = data.tools
      .map(
        (group) => `
        <div class="tools-card">
          <h3>${escapeHtml(group.title)}</h3>
          <ul>
            ${group.items
              .map((it) =>
                it.url
                  ? `<li><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener">${escapeHtml(it.label)} ↗</a></li>`
                  : `<li>${escapeHtml(it.label)}</li>`
              )
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  // Lightbox logic
  function openLightbox(quizId, idx) {
    const quiz = data.quizzes.find((q) => q.id === quizId);
    if (!quiz) return;
    lightboxState = { title: quiz.title, images: quiz.images, index: idx };
    updateLightbox();
    lightbox.hidden = false;
  }

  function updateLightbox() {
    const { title, images, index } = lightboxState;
    const src = encodeURI(images[index]);
    lightboxTitle.textContent = title;
    lightboxCounter.textContent = `${index + 1} / ${images.length}`;
    lightboxImg.src = src;
    lightboxRaw.href = src;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  function stepLightbox(delta) {
    const len = lightboxState.images.length;
    if (!len) return;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    updateLightbox();
  }

  // Event listeners
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      render();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    clearSearchBtn.hidden = !searchQuery;
    render();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.hidden = true;
    render();
    searchInput.focus();
  });

  root.addEventListener("change", (e) => {
    if (e.target.classList.contains("progress-check")) {
      const id = e.target.dataset.id;
      progress[id] = e.target.checked;
      saveProgress();
      const card = e.target.closest(".card");
      if (card) card.classList.toggle("done", e.target.checked);
    }
  });

  root.addEventListener("click", async (e) => {
    const quizBtn = e.target.closest("[data-quiz-id]");
    if (quizBtn) {
      openLightbox(quizBtn.dataset.quizId, Number(quizBtn.dataset.idx) || 0);
      return;
    }

    const copyBtn = e.target.closest(".copy-code-btn");
    if (copyBtn) {
      const code = copyBtn.closest(".snippet-box").querySelector("code").textContent;
      try {
        await navigator.clipboard.writeText(code);
        copyBtn.textContent = "Copiato!";
        setTimeout(() => (copyBtn.textContent = "Copia codice"), 1500);
      } catch {
        copyBtn.textContent = "Errore copia";
      }
    }
  });

  document.getElementById("sidebar-toggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  sidebarNav.addEventListener("click", () => {
    sidebar.classList.remove("open");
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target.dataset.close === "true") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  document.getElementById("copy-server-cmd").addEventListener("click", async (e) => {
    const cmd = document.getElementById("server-cmd").textContent;
    try {
      await navigator.clipboard.writeText(cmd);
      e.target.textContent = "Copiato!";
      setTimeout(() => (e.target.textContent = "Copia"), 1500);
    } catch {
      e.target.textContent = "Manuale";
    }
  });

  document.getElementById("reset-progress").addEventListener("click", () => {
    progress = {};
    saveProgress();
    render();
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Init
  applyTheme(localStorage.getItem(STORAGE_THEME) || "dark");
  updateProgressUI();
  render();
  renderTools();
})();
