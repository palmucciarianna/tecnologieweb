(function () {
  const data = window.COURSE_DATA;
  const STORAGE_PROGRESS = "tw_study_progress_v1";
  const STORAGE_THEME = "tw_theme_v1";

  let activeTab = "all";
  let searchQuery = "";
  let progress = loadJson(STORAGE_PROGRESS, {});
  let lightboxState = { title: "", images: [], index: 0 };

  const root = document.getElementById("sections-root");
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
    progressText.textContent = `${doneCount} / ${ids.length} completati (${pct}%)`;
    progressBar.style.width = `${pct}%`;
  }

  function matchesSearch(item) {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const haystack = [
      item.title,
      item.subtitle || "",
      item.description || "",
      item.group || "",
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

  function renderGroupedSection(sectionTitle, items, isQuiz = false) {
    const filtered = items.filter(matchesSearch);
    if (!filtered.length) return "";

    const hasGroups = filtered.some((i) => i.group);
    if (!hasGroups) {
      return `
        <section class="section-block">
          <h2 class="section-title">${escapeHtml(sectionTitle)}</h2>
          <div class="cards-grid">
            ${filtered.map((item) => renderCard(item, isQuiz)).join("")}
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
        <div class="cards-grid">
          ${groupItems.map((item) => renderCard(item, isQuiz)).join("")}
        </div>
      `;
    }

    return `
      <section class="section-block">
        <h2 class="section-title">${escapeHtml(sectionTitle)}</h2>
        ${inner}
      </section>
    `;
  }

  function render() {
    const sections = [
      { key: "theory", title: "📚 Teoria — Slide PDF", items: data.theory, isQuiz: false },
      { key: "labs", title: "🧪 Laboratori (lanciabili in HTML)", items: data.labs, isQuiz: false },
      { key: "exercises", title: "✏️ Esercizi & Esempi", items: data.exercises, isQuiz: false },
      { key: "quizzes", title: "📝 Quiz (Teoria & Laboratori)", items: data.quizzes, isQuiz: true },
      { key: "project", title: "🎯 Progetto d'Esame", items: data.project, isQuiz: false },
      { key: "archive2526", title: "🗂️ Archivio Corso 25-26", items: data.archive2526, isQuiz: false }
    ];

    const html = sections
      .filter((s) => activeTab === "all" || activeTab === s.key)
      .map((s) => renderGroupedSection(s.title, s.items, s.isQuiz))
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

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quiz-id]");
    if (btn) {
      openLightbox(btn.dataset.quizId, Number(btn.dataset.idx) || 0);
    }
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
      setTimeout(() => (e.target.textContent = "Copia comando"), 1500);
    } catch {
      e.target.textContent = "Copia manualmente";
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
