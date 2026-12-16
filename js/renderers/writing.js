import { escapeHTML }             from "../utils.js";
import { track, bindScrollDepth } from "../analytics.js";

// ── Tabs ──────────────────────────────────────────────────────────────────────

function renderWritingTabs(entries = [], activeIndex = 0) {
  if (entries.length <= 1) return "";

  return `
    <div class="writing-tabs" role="tablist" aria-label="writings">
      ${entries
        .map(
          (entry, index) => `
          <button
            class="writing-tab ${index === activeIndex ? "is-active" : ""}"
            type="button"
            role="tab"
            aria-selected="${index === activeIndex ? "true" : "false"}"
            data-writing-index="${index}"
          >
            ${escapeHTML(entry.label ?? entry.title ?? `writing ${index + 1}`)}
          </button>
        `
        )
        .join("")}
    </div>
  `;
}

function renderWritingSubTabs(entry = {}, activeSubIndex = 0) {
  const subEntries = Array.isArray(entry.entries) ? entry.entries : [];

  if (subEntries.length <= 1) return "";

  return `
    <div class="writing-subtabs" role="tablist" aria-label="writing series entries">
      ${subEntries
        .map(
          (subEntry, index) => `
            <button
              class="writing-subtab ${index === activeSubIndex ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${index === activeSubIndex ? "true" : "false"}"
              data-writing-subindex="${index}"
            >
              <span class="writing-subtab-roman">
                ${escapeHTML(subEntry.label ?? `${index + 1}.`)}
              </span>

              ${JSON.stringify(subEntry)
                ? `
                  <span class="writing-subtab-title">
                    ${escapeHTML(subEntry.fullLabel)}
                  </span>
                `
                : ""}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}
// ── Text entry ────────────────────────────────────────────────────────────────

function renderWritingBody(entry = {}) {
  const paragraphs = Array.isArray(entry.body) ? entry.body : [];

  return `
    <div class="writing-body-card">
      <div class="writing-body-scroll">
        ${entry.title
          ? `<h2 class="writing-body-title">${escapeHTML(entry.title)}</h2>`
          : ""}
        ${entry.dek
          ? `<p class="writing-body-dek">${escapeHTML(entry.dek)}</p>`
          : ""}
        <div class="writing-body-rule"></div>
        <div class="writing-body-text">
          ${paragraphs
            .map(p => `<p class="writing-paragraph">${escapeHTML(p)}</p>`)
            .join("")}
        </div>
      </div>
    </div>
  `;
}

// Optional per-entry piece that sits beside the essay (song, film clip, etc.)
// companion: { title, by, year, src, aspectRatio }
function renderWritingCompanion(companion) {
  if (!companion?.src) return "";

  // enablejsapi lets the mobile bar play/pause the video in place
  const src    = `${companion.src}${companion.src.includes("?") ? "&" : "?"}playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
  const credit = [companion.by, companion.year].filter(Boolean).join(", ");

  return `
    <div class="writing-companion">
      <div class="writing-companion-bar">
        <button class="writing-companion-play" type="button" aria-label="play"></button>
        <button class="writing-companion-expand" type="button" aria-expanded="false" aria-label="show video and essay details">
          <span class="writing-companion-bar-text">
            <span class="writing-companion-bar-title">${escapeHTML(companion.title ?? "")}</span>
            <span class="writing-companion-bar-by">${escapeHTML(companion.by ?? "")}</span>
          </span>
          <span class="writing-companion-chevron" aria-hidden="true"></span>
        </button>
      </div>
      <div
        class="writing-companion-frame"
        style="aspect-ratio: ${escapeHTML(companion.aspectRatio ?? "16 / 9")};"
      >
        <iframe
          src="${escapeHTML(src)}"
          title="${escapeHTML([companion.title, companion.by].filter(Boolean).join(" – "))}"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
      <div class="writing-companion-caption">
        <p class="writing-meta-label">companion piece</p>
        <p class="writing-companion-title">${escapeHTML(companion.title ?? "")}</p>
        ${credit ? `<p class="writing-companion-credit">${escapeHTML(credit)}</p>` : ""}
      </div>
    </div>
  `;
}

function renderWritingSources(sources) {
  const list = Array.isArray(sources) ? sources.filter(s => s && s.text) : [];
  if (!list.length) return "";

  return `
    <details class="writing-meta-sources">
      <summary class="writing-meta-sources-toggle">
        <span class="writing-meta-label">works cited</span>
        <span class="writing-meta-sources-count">${list.length}</span>
      </summary>
      <ol class="writing-meta-sources-list">
        ${list
          .map(s => `
            <li class="writing-meta-source">
              <span class="writing-meta-source-text">${escapeHTML(s.text)}</span>
              ${s.url
                ? `<a class="writing-meta-source-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(sourceHost(s.url))} ↗</a>`
                : ""}
            </li>`)
          .join("")}
      </ol>
    </details>
  `;
}

function sourceHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "link";
  }
}

// The eyebrow only earns its place when it isn't repeating the active tab
function showEyebrow(entry, seriesLabel = "") {
  const clean = text => String(text ?? "").trim().toLowerCase();
  return Boolean(entry.eyebrow) && clean(entry.eyebrow) !== clean(seriesLabel);
}

function renderWritingMeta(entry = {}, seriesLabel = "") {
  const tags = Array.isArray(entry.tags) ? entry.tags : [];

  const fields = [
    { label: "author",      value: entry.author      ?? null },
    { label: "form",        value: entry.form        ?? null },
    { label: "subject",     value: entry.subject     ?? null },
    { label: "publication", value: entry.publication ?? null },
    { label: "year",        value: entry.year        ?? null },
  ].filter(f => f.value);

  return `
    <aside class="writing-meta-card">
      <div class="writing-meta-inner">
        ${showEyebrow(entry, seriesLabel)
          ? `<p class="writing-meta-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        ${renderWritingCompanion(entry.companion)}

        ${fields.length
          ? `<div class="writing-meta-fields">
               ${fields
                 .map(f => `
                   <div class="writing-meta-field" data-field="${escapeHTML(f.label)}">
                     <p class="writing-meta-label">${escapeHTML(f.label)}</p>
                     <p class="writing-meta-value">${escapeHTML(f.value)}</p>
                   </div>`)
                 .join("")}
             </div>`
          : ""}

        ${tags.length
          ? `<div class="writing-meta-tags">
               ${tags.map(tag => `<span class="writing-meta-tag">${escapeHTML(tag)}</span>`).join("")}
             </div>`
          : ""}

        ${entry.note
          ? `<div class="writing-meta-note">
               <p class="writing-meta-note-text">${escapeHTML(entry.note)}</p>
             </div>`
          : ""}

        ${renderWritingSources(entry.sources)}
      </div>
    </aside>
  `;
}

// ── Presentation entry ────────────────────────────────────────────────────────

function renderSlide(slide, index) {
  const isActive = index === 0;
  const baseClass = `writing-pres-slide ${isActive ? "is-active" : ""}`;

  if (slide.type === "video") {
    return `
      <div
        class="${baseClass} writing-pres-slide--video"
        data-slide-index="${index}"
      >
        <iframe
          class="writing-pres-iframe"
          src=""
          data-src="https://www.youtube.com/embed/${escapeHTML(slide.videoId)}?rel=0"
          title="${escapeHTML(slide.alt ?? `video ${index + 1}`)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          frameborder="0"
        ></iframe>
      </div>
    `;
  }

  return `
    <img
      class="${baseClass}"
      src="${escapeHTML(slide.src)}"
      alt="${escapeHTML(slide.alt ?? `slide ${index + 1}`)}"
      loading="${isActive ? "eager" : "lazy"}"
      data-slide-index="${index}"
    />
  `;
}

function renderPresentationBody(entry = {}) {
  const slides = Array.isArray(entry.slides) ? entry.slides : [];

  return `
    <div class="writing-pres-viewer">
      <div class="writing-pres-track">
        ${slides.map((slide, index) => renderSlide(slide, index)).join("")}
      </div>

      <button class="writing-pres-arrow writing-pres-arrow-prev" type="button" aria-label="previous slide" disabled>
        <span>‹</span>
      </button>
      <button class="writing-pres-arrow writing-pres-arrow-next" type="button" aria-label="next slide" ${slides.length <= 1 ? "disabled" : ""}>
        <span>›</span>
      </button>

      <div class="writing-pres-counter" aria-live="polite">
        <span class="writing-pres-counter-current">1</span>
        <span>/</span>
        <span>${slides.length}</span>
      </div>
    </div>
  `;
}

function renderPresentationMeta(entry = {}, seriesLabel = "") {
  const tags = Array.isArray(entry.tags) ? entry.tags : [];

  const fields = [
    { label: "author",  value: entry.author  ?? null },
    { label: "form",    value: entry.form    ?? null },
    { label: "subject", value: entry.subject ?? null },
    { label: "year",    value: entry.year    ?? null },
  ].filter(f => f.value);

  return `
    <aside class="writing-meta-card writing-pres-meta">
      <div class="writing-meta-inner">
        ${showEyebrow(entry, seriesLabel)
          ? `<p class="writing-meta-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        <h3 class="writing-meta-title">${escapeHTML(entry.title ?? "")}</h3>
        ${entry.dek
          ? `<p class="writing-pres-dek">${escapeHTML(entry.dek)}</p>`
          : ""}

        ${fields.length
          ? `<div class="writing-meta-fields">
               ${fields
                 .map(f => `
                   <div class="writing-meta-field">
                     <p class="writing-meta-label">${escapeHTML(f.label)}</p>
                     <p class="writing-meta-value">${escapeHTML(f.value)}</p>
                   </div>`)
                 .join("")}
             </div>`
          : ""}

        ${tags.length
          ? `<div class="writing-meta-tags">
               ${tags.map(tag => `<span class="writing-meta-tag">${escapeHTML(tag)}</span>`).join("")}
             </div>`
          : ""}

        ${entry.note
          ? `<div class="writing-meta-note">
               <p class="writing-meta-note-text">${escapeHTML(entry.note)}</p>
             </div>`
          : ""}
      </div>
    </aside>
  `;
}

// ── Stage (branches on entry type) ───────────────────────────────────────────

function renderWritingStage(entry = {}, seriesLabel = "") {
  if (entry.type === "writing-presentation") {
    return `
      <div class="writing-stage writing-stage--presentation">
        ${renderPresentationBody(entry)}
        ${renderPresentationMeta(entry, seriesLabel)}
      </div>
    `;
  }

  return `
    <div class="writing-stage">
      ${renderWritingBody(entry)}
      ${renderWritingMeta(entry, seriesLabel)}
    </div>
  `;
}

// ── Bind ──────────────────────────────────────────────────────────────────────

function bindPresentationArrows(scope = document) {
  scope.querySelectorAll(".writing-stage--presentation").forEach(stageEl => {
    if (stageEl.dataset.presBound === "true") return;

    const slideEls = [...stageEl.querySelectorAll(".writing-pres-slide")];
    const prevBtn  = stageEl.querySelector(".writing-pres-arrow-prev");
    const nextBtn  = stageEl.querySelector(".writing-pres-arrow-next");
    const counter  = stageEl.querySelector(".writing-pres-counter-current");

    if (!slideEls.length || !prevBtn || !nextBtn) return;

    let current = 0;

    const pauseVideo = el => {
      const iframe = el.querySelector(".writing-pres-iframe");
      if (iframe) iframe.src = "";
    };

    const resumeVideo = el => {
      const iframe = el.querySelector(".writing-pres-iframe");
      if (iframe) iframe.src = iframe.dataset.src;
    };

    const go = index => {
      pauseVideo(slideEls[current]);
      slideEls[current].classList.remove("is-active");
      current = Math.max(0, Math.min(index, slideEls.length - 1));
      slideEls[current].classList.add("is-active");
      resumeVideo(slideEls[current]);
      if (counter) counter.textContent = current + 1;
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current === slideEls.length - 1;
      track("writing_pres_slide_change", { slideIndex: current }); 
    };

    prevBtn.addEventListener("click", () => go(current - 1));
    nextBtn.addEventListener("click", () => go(current + 1));

    stageEl.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft")  { e.preventDefault(); go(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
    });

    stageEl.dataset.presBound = "true";

    // load the first slide if it's a video
    resumeVideo(slideEls[0]);
  });
}

// Mobile only: the companion is a now-playing bar. Play/pause drives the YouTube
// player in place; the arrow expands the video and the essay details.
function bindCompanionBar(scope = document) {
  const companion = scope.querySelector(".writing-companion");
  const playBtn   = companion?.querySelector(".writing-companion-play");
  const expandBtn = companion?.querySelector(".writing-companion-expand");
  const iframe    = companion?.querySelector("iframe");
  if (!playBtn || !expandBtn || !iframe) return;

  let playing = false;
  let ready   = false;
  let wanted  = false;
  let timer   = 0;

  const send = message => iframe.contentWindow?.postMessage(JSON.stringify(message), "*");
  const command = func => send({ event: "command", func, args: [] });

  const setPlaying = next => {
    playing = next;
    companion.classList.toggle("is-playing", next);
    playBtn.setAttribute("aria-label", next ? "pause" : "play");
    if (next) { wanted = false; clearTimeout(timer); }
  };

  const setOpen = next => {
    companion.classList.toggle("is-open", next);
    expandBtn.setAttribute("aria-expanded", String(next));
    if (!next) companion.closest(".writing-meta-card")?.scrollTo(0, 0);
  };

  const onMessage = event => {
    if (!iframe.isConnected) { window.removeEventListener("message", onMessage); return; }
    if (event.source !== iframe.contentWindow) return;

    let data;
    try { data = JSON.parse(event.data); } catch { return; }

    if (!ready) {
      ready = true;
      if (wanted) command("playVideo");
    }

    const state = data?.info?.playerState;
    if (state === 1) setPlaying(true);
    if (state === 0 || state === 2) setPlaying(false);
  };

  window.addEventListener("message", onMessage);
  iframe.addEventListener("load", () => send({ event: "listening", id: "companion", channel: "widget" }));

  playBtn.addEventListener("click", () => {
    clearTimeout(timer);

    if (playing || wanted) {
      wanted = false;
      command("pauseVideo");
      return;
    }

    wanted = true;
    command("playVideo");
    // If the phone blocks remote play, open the video so it can be tapped directly
    timer = setTimeout(() => { wanted = false; if (iframe.isConnected && !playing) setOpen(true); }, 3000);
  });

  expandBtn.addEventListener("click", () => setOpen(!companion.classList.contains("is-open")));
}

function bindWritingTabs(scope = document) {
  scope.querySelectorAll(".writing-feature-module").forEach(moduleEl => {
    if (moduleEl.dataset.writingTabsBound === "true") return;

    let entries = [];
    try {
      entries = JSON.parse(moduleEl.dataset.writingEntries ?? "[]");
    } catch {
      entries = [];
    }

    const tabsShell  = moduleEl.querySelector(".writing-tabs-shell");
    const stageShell = moduleEl.querySelector(".writing-stage-shell");
    if (!tabsShell || !stageShell) return;

const renderEntry = (index, subIndex = 0) => {
  const parentEntry = entries[index];
  if (!parentEntry) return;

  const activeEntry = parentEntry.entries
    ? parentEntry.entries[subIndex]
    : parentEntry;

  tabsShell.innerHTML = `
    ${renderWritingTabs(entries, index)}
    ${parentEntry.entries
      ? renderWritingSubTabs(parentEntry, subIndex)
      : ""}
  `;

  stageShell.innerHTML = renderWritingStage(activeEntry, parentEntry.label);

  bindPresentationArrows(stageShell);
  bindCompanionBar(stageShell);
  attachTabListeners();

  const scrollEl = stageShell.querySelector(".writing-body-scroll");
  if (scrollEl) bindScrollDepth(scrollEl, "writing_scroll_depth", {
    entry: activeEntry.title ?? parentEntry.title ?? index
  });
};
    
const attachTabListeners = () => {
  tabsShell.querySelectorAll(".writing-tab").forEach(tab => {
    tab.addEventListener("click", event => {
      event.preventDefault();
      const idx = Number(tab.dataset.writingIndex);
      renderEntry(idx, 0);
      track("writing_tab_switch", { index: idx });
    });
  });

  tabsShell.querySelectorAll(".writing-subtab").forEach(tab => {
    tab.addEventListener("click", event => {
      event.preventDefault();

      const parentIndex =
        Number(
          tabsShell.querySelector(".writing-tab.is-active")
            ?.dataset.writingIndex ?? 0
        );

      renderEntry(
        parentIndex,
        Number(tab.dataset.writingSubindex)
      );
    });
  });
};

    renderEntry(0);
    moduleEl.dataset.writingTabsBound = "true";
  });
}

// ── Export ────────────────────────────────────────────────────────────────────

export function renderWritingFeatureModule(module) {
  const entries = Array.isArray(module.entries) && module.entries.length
    ? module.entries
    : [];

  queueMicrotask(() => bindWritingTabs(document));

  return `
    <section
      class="module writing-feature-module"
      data-writing-entries='${escapeHTML(JSON.stringify(entries))}'
    >
      <div class="writing-tabs-shell"></div>
      <div class="writing-stage-shell"></div>
    </section>
  `;
}
