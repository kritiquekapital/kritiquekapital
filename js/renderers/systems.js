import { escapeHTML } from "../utils.js";
import { track }      from "../analytics.js";
import { renderThumbArt } from "./systems-thumbs.js";

// ── Titles ────────────────────────────────────────────────────────────────────
// A title that starts with ".o" (the .o series) gets its prefix styled on its own.

function renderTitle(title = "") {
  const text = String(title);
  if (text.startsWith(".o")) {
    const rest = text.slice(2);
    return `<span class="systems-o-mark">.o</span>${rest ? `<span class="systems-o-name">${escapeHTML(rest)}</span>` : ""}`;
  }
  return escapeHTML(text);
}

function renderStatus(status, extraClass = "") {
  if (!status?.label) return "";
  const tone = status.tone === "wip" ? "wip" : "live";
  return `<span class="systems-status systems-status--${tone} ${extraClass}">${escapeHTML(status.label)}</span>`;
}

// ── Card ──────────────────────────────────────────────────────────────────────

function renderSeriesNo(seriesPos) {
  if (!seriesPos) return "";
  const pad = n => String(n).padStart(2, "0");
  return `<span class="systems-card-series-no" aria-hidden="true">${pad(seriesPos.n)}<span>/${pad(seriesPos.of)}</span></span>`;
}

function renderSystemsThumb(entry, seriesPos = null) {
  const art = entry.thumbArt ? renderThumbArt(entry.thumbArt) : "";
  if (art) {
    return `<div class="systems-card-thumb systems-card-thumb--art" aria-hidden="true">
         ${art}
       </div>`;
  }
  if (entry.image) {
    return `<div class="systems-card-thumb">
         <img src="${escapeHTML(entry.image)}" alt="" loading="lazy" />
         ${renderSeriesNo(seriesPos)}
       </div>`;
  }
  if (entry.glyph || seriesPos) {
    return `<div class="systems-card-thumb systems-card-thumb--placeholder systems-card-thumb--glyph" aria-hidden="true">
         ${entry.glyph ? `<span class="systems-card-glyph">${escapeHTML(entry.glyph)}</span>` : ""}
         ${renderSeriesNo(seriesPos)}
       </div>`;
  }
  return `<div class="systems-card-thumb systems-card-thumb--placeholder"></div>`;
}

function renderSystemsCard(entry, index, seriesPos = null) {
  const isFeatured = entry.variant === "featured";
  const isSeries   = seriesPos !== null;

  return `
    <article
      class="systems-card systems-card--${escapeHTML(entry.variant)}${isSeries ? " systems-card--series" : ""}"
      data-systems-index="${index}"
      data-systems-variant="${escapeHTML(entry.variant)}"
      tabindex="0"
      role="button"
      aria-expanded="false"
    >
      <div class="systems-card-content">
        <div class="systems-card-text">
          ${entry.cardEyebrow ?? entry.eyebrow
            ? `<div class="systems-card-eyebrow-row">
                 <p class="systems-card-eyebrow">${escapeHTML(entry.cardEyebrow ?? entry.eyebrow)}</p>
                 ${entry.thumbArt ? renderSeriesNo(seriesPos) : ""}
               </div>`
            : ""}
          <h3 class="systems-card-title">${renderTitle(entry.title ?? "")}</h3>
          ${entry.tagline
            ? `<p class="systems-card-tagline">${escapeHTML(entry.tagline)}</p>`
            : ""}
          <p class="systems-card-hook">${escapeHTML(entry.cardHook ?? entry.hook ?? "")}</p>
          <div class="systems-card-foot">
            ${isFeatured
              ? `<span class="systems-card-cta">view project →</span>`
              : `<span class="systems-card-cta systems-card-cta--mini">details ▾</span>`}
            ${renderStatus(entry.status)}
          </div>
        </div>
        ${renderSystemsThumb(entry, seriesPos)}
      </div>

      ${!isFeatured
        ? `
          <div class="systems-card-expand">
            <ul class="systems-card-expand-list">
              ${(entry.expandBullets ?? [])
                .map(b => `<li>${escapeHTML(b)}</li>`)
                .join("")}
            </ul>
          </div>
        `
        : ""}
    </article>
  `;
}

// ── Groups (the .o series shelf, then everything else) ───────────────────────

function groupEntries(module, entries) {
  const groups = Array.isArray(module.groups) ? module.groups : [];
  if (!groups.length) return [{ group: null, items: entries.map((entry, index) => ({ entry, index })) }];

  const out = groups.map(group => ({ group, items: [] }));
  const leftovers = [];
  entries.forEach((entry, index) => {
    const slot = out.find(g => g.group.key === entry.group);
    (slot ? slot.items : leftovers).push({ entry, index });
  });
  if (leftovers.length) out.push({ group: null, items: leftovers });
  return out.filter(g => g.items.length);
}

function renderGroup({ group, items }) {
  const isSeries = Boolean(group?.series);
  const cards = items
    .map(({ entry, index }, i) =>
      renderSystemsCard(entry, index, isSeries ? { n: i + 1, of: items.length } : null))
    .join("");

  if (!group) return `<div class="systems-grid">${cards}</div>`;

  return `
    <div class="systems-group${isSeries ? " systems-group--series" : ""}">
      <header class="systems-group-head">
        <h3 class="systems-group-label">${renderTitle(group.label ?? "")}</h3>
        ${group.note ? `<p class="systems-group-note">${escapeHTML(group.note)}</p>` : ""}
      </header>
      <div class="systems-grid${isSeries ? " systems-grid--series" : ""}">${cards}</div>
    </div>
  `;
}

// ── Featured detail stage ────────────────────────────────────────────────────

function renderLink(link, extraClass = "") {
  if (!link?.href) return "";
  return `<a class="systems-detail-inline-link ${extraClass}" href="${escapeHTML(link.href)}" target="_blank" rel="noopener">
       ${escapeHTML(link.label ?? "read more")} ↗
     </a>`;
}

function renderSeriesNav(nav, entries) {
  if (!nav) return "";
  const prev = nav.prev !== null ? entries[nav.prev] : null;
  const next = nav.next !== null ? entries[nav.next] : null;
  return `
    <nav class="systems-series-nav" aria-label="more in the .o series">
      ${prev
        ? `<button class="systems-series-step" type="button" data-systems-goto="${nav.prev}">
             <span class="systems-series-step-dir">‹ previous</span>
             <span class="systems-series-step-title">${renderTitle(prev.title)}</span>
           </button>`
        : `<span></span>`}
      ${next
        ? `<button class="systems-series-step systems-series-step--next" type="button" data-systems-goto="${nav.next}">
             <span class="systems-series-step-dir">next ›</span>
             <span class="systems-series-step-title">${renderTitle(next.title)}</span>
           </button>`
        : `<span></span>`}
    </nav>
  `;
}

// ── Views: tabs inside a project (an entry with `views`) ─────────────────────
// A view is one of: "deck" (a slideshow of slides, each a chart with a line of
// text, or a statement slide with no picture), "overview" (the entry's stats and
// takeaways), "text" (headed paragraphs with optional pictures) and "method"
// (bullets, the entry's code snippet and its links).

function renderDeckFigure(slide, i) {
  const media = slide.statement
    ? `<div class="systems-deck-statement"><p>${escapeHTML(slide.statement)}</p></div>`
    : `<img class="systems-deck-image" src="${escapeHTML(slide.src ?? "")}" alt="${escapeHTML(slide.alt ?? "")}"
            loading="${i === 0 ? "eager" : "lazy"}" decoding="async">`;
  const chart = slide.interactive ? ` data-chart="${escapeHTML(slide.interactive)}"` : "";
  return `
    <figure class="systems-deck-slide${i === 0 ? " is-active" : ""}" data-deck-slide="${i}"
            aria-roledescription="slide"${i === 0 ? "" : " hidden"}>
      <div class="systems-deck-media${slide.statement ? " systems-deck-media--statement" : ""}${slide.interactive ? " systems-deck-media--chart" : ""}"${chart}>${media}</div>
    </figure>
  `;
}

// The words for each slide live apart from the picture, so a wide screen can show
// them beside the intro and a phone can show them under the picture.
function renderDeckCaption(slide, i, total) {
  const counter = `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const paras = Array.isArray(slide.text) ? slide.text : slide.text ? [slide.text] : [];
  return `
    <div class="systems-deck-caption${i === 0 ? " is-active" : ""}" data-deck-caption="${i}"${i === 0 ? "" : " hidden"}
         aria-live="polite">
      <p class="systems-deck-kicker"><span>${escapeHTML(slide.kicker ?? "")}</span><span class="systems-deck-count">${counter}</span></p>
      ${slide.title ? `<p class="systems-deck-title">${escapeHTML(slide.title)}</p>` : ""}
      ${paras.map(t => `<p class="systems-deck-text">${escapeHTML(t)}</p>`).join("")}
    </div>
  `;
}

function renderDeckView(view, vi) {
  const slides = Array.isArray(view.slides) ? view.slides : [];
  return `
    <div class="systems-deck" tabindex="0" data-deck="${vi}" aria-roledescription="carousel"
         aria-label="${escapeHTML(view.label ?? "slides")}">
      <div class="systems-deck-stage">
        ${slides.map((s, i) => renderDeckFigure(s, i)).join("")}
        <div class="systems-deck-arrows">
          <button class="systems-deck-arrow systems-deck-arrow--prev" type="button" aria-label="previous slide">‹</button>
          <button class="systems-deck-arrow systems-deck-arrow--next" type="button" aria-label="next slide">›</button>
        </div>
      </div>
      <div class="systems-deck-bar">
        <div class="systems-deck-tools"></div>
        <div class="systems-deck-dots">
          ${slides.map((s, i) => `<button class="systems-deck-dot${i === 0 ? " is-active" : ""}" type="button"
              data-deck-goto="${i}" aria-label="slide ${i + 1}${s.kicker ? `: ${escapeHTML(s.kicker)}` : ""}"></button>`).join("")}
        </div>
        <button class="systems-deck-expand" type="button" aria-label="open full screen">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"/></svg>
          <span>full screen</span>
        </button>
      </div>
    </div>
  `;
}

function renderOverviewView(entry, view) {
  const stats = Array.isArray(view.stats ?? entry.stats) ? (view.stats ?? entry.stats) : [];
  const takeaways = Array.isArray(view.takeaways ?? entry.takeaways) ? (view.takeaways ?? entry.takeaways) : [];
  return `
    ${stats.length
      ? `<div class="systems-detail-stats">
           ${stats.map(s => `
             <div class="systems-detail-stat">
               <p class="systems-detail-stat-value">${escapeHTML(s.value ?? "")}</p>
               <p class="systems-detail-stat-label">${escapeHTML(s.label ?? "")}</p>
             </div>`).join("")}
         </div>`
      : ""}
    ${takeaways.length
      ? `<div class="systems-detail-takeaways">
           <p class="systems-detail-section-label">${escapeHTML(view.takeawaysLabel ?? "key takeaways")}</p>
           <ul class="systems-detail-takeaways-list">
             ${takeaways.map(t => `<li>${escapeHTML(t)}</li>`).join("")}
           </ul>
         </div>`
      : ""}
    ${Array.isArray(view.blocks) && view.blocks.length
      ? `<div class="systems-view-after">${renderTextView(view)}</div>`
      : ""}
  `;
}

function renderTextView(view) {
  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  return blocks.map(b => `
    <div class="systems-view-block">
      ${b.heading ? `<p class="systems-detail-section-label">${escapeHTML(b.heading)}</p>` : ""}
      ${(b.paragraphs ?? []).map(p => `<p class="systems-view-text">${escapeHTML(p)}</p>`).join("")}
      ${Array.isArray(b.bullets) && b.bullets.length
        ? `<ul class="systems-detail-takeaways-list">${b.bullets.map(t => `<li>${escapeHTML(t)}</li>`).join("")}</ul>`
        : ""}
      ${b.image
        ? `<img class="systems-view-image" src="${escapeHTML(b.image.src ?? "")}" alt="${escapeHTML(b.image.alt ?? "")}" loading="lazy" decoding="async">`
        : ""}
    </div>
  `).join("");
}

function renderMethodView(entry, view) {
  const links = Array.isArray(view.links) ? view.links : [];
  return `
    ${renderTextView(view)}
    ${entry.codeSnippet
      ? `<div class="systems-detail-code">
           <p class="systems-detail-section-label">${escapeHTML(entry.codeSnippet.label ?? "")}</p>
           <pre class="systems-detail-code-block"><code>${escapeHTML(entry.codeSnippet.code ?? "")}</code></pre>
           ${entry.codeSnippet.caption ? `<p class="systems-detail-code-caption">${escapeHTML(entry.codeSnippet.caption)}</p>` : ""}
         </div>`
      : ""}
    ${links.length
      ? `<div class="systems-detail-links">${links.map(l => renderLink(l, "systems-detail-inline-link--quiet")).join("")}</div>`
      : ""}
  `;
}

function renderView(entry, view, vi = 0) {
  switch (view.type) {
    case "deck":     return renderDeckView(view, vi);
    case "overview": return renderOverviewView(entry, view);
    case "method":   return renderMethodView(entry, view);
    default:         return renderTextView(view);
  }
}

function renderViewTabs(entry) {
  const id = escapeHTML(entry.id ?? "project");
  return `
    <div class="systems-view-tabs" role="tablist" aria-label="${escapeHTML(entry.title ?? "project")} sections">
      ${entry.views.map((v, i) => `
        <button class="systems-view-tab${i === 0 ? " is-active" : ""}" type="button" role="tab"
                id="${id}-tab-${i}" aria-controls="${id}-view-${i}" aria-selected="${i === 0}"
                tabindex="${i === 0 ? 0 : -1}" data-view-index="${i}">${escapeHTML(v.label ?? `part ${i + 1}`)}</button>`).join("")}
    </div>
  `;
}

function renderViewNotes(entry) {
  return entry.views.map((v, i) => {
    if (v.type !== "deck") return "";
    const slides = Array.isArray(v.slides) ? v.slides : [];
    return `
      <div class="systems-view-notes${i === 0 ? " is-active" : ""}" data-view-notes="${i}" data-deck-notes="${i}"${i === 0 ? "" : " hidden"}>
        ${slides.map((s, k) => renderDeckCaption(s, k, slides.length)).join("")}
      </div>`;
  }).join("");
}

function renderViewPanels(entry) {
  const id = escapeHTML(entry.id ?? "project");
  return entry.views.map((v, i) => `
      <div class="systems-view systems-view--${escapeHTML(v.type ?? "text")}${i === 0 ? " is-active" : ""}" role="tabpanel"
           id="${id}-view-${i}" aria-labelledby="${id}-tab-${i}"${i === 0 ? "" : " hidden"}>
        ${renderView(entry, v, i)}
      </div>`).join("");
}

function bindDeck(deckEl, entryId, scope = deckEl) {
  // one set of zoom buttons under the slide, outside the picture; it drives whatever
  // on the current slide can zoom (a live chart, or a picture in theatre mode)
  let zoomBar = null;
  const activeMedia = () => deckEl.querySelector(".systems-deck-slide.is-active .systems-deck-media");
  const zoomFor = () => activeMedia()?.kkZoom ?? null;
  const ensureZoomBar = async () => {
    if (zoomBar) { zoomBar.update(); return; }
    const { addZoomButtons } = await import("../viewer.js");
    if (zoomBar) { zoomBar.update(); return; }
    zoomBar = addZoomButtons(deckEl.querySelector(".systems-deck-tools"), zoomFor);
  };
  const chartHosts = deckEl.querySelectorAll("[data-chart]");
  if (chartHosts.length) {
    import("./systems-charts.js")
      .then(m => { chartHosts.forEach(h => m.mountChart(h)); return ensureZoomBar(); })
      .catch(() => {});   // the pictures stay if the charts can't load
  }
  scope.classList.remove("is-past-first-slide");   // a reopened page starts on slide 1
  const slides = [...deckEl.querySelectorAll(".systems-deck-slide")];
  const captions = [...scope.querySelectorAll(`[data-deck-notes="${deckEl.dataset.deck}"] [data-deck-caption]`)];
  const dots = [...deckEl.querySelectorAll(".systems-deck-dot")];
  if (!slides.length) return;
  let at = 0;
  const go = (n, via) => {
    at = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle("is-active", i === at); s.hidden = i !== at; });
    dots.forEach((d, i) => d.classList.toggle("is-active", i === at));
    captions.forEach((c, i) => { c.classList.toggle("is-active", i === at); c.hidden = i !== at; });
    if (theatre) { theatre.ctrl.setCaption(captions[at]?.innerHTML ?? ""); theatre.zooms.forEach(z => z.reset()); }
    deckEl.classList.toggle("is-chart-slide", !!slides[at]?.querySelector("[data-chart]"));
    zoomBar?.update();
    scope.classList.toggle("is-past-first-slide", at > 0);   // wide screens hide the intro to give the words room
    track("systems_deck_slide", { project: entryId, slide: at + 1, via });
  };
  deckEl.querySelector(".systems-deck-arrow--prev")?.addEventListener("click", () => go(at - 1, "arrow"));
  deckEl.querySelector(".systems-deck-arrow--next")?.addEventListener("click", () => go(at + 1, "arrow"));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i, "dot")));
  deckEl.addEventListener("keydown", e => {
    if (e.target.closest("input, select, textarea")) return;
    if (e.key === "ArrowLeft")  { e.preventDefault(); go(at - 1, "key"); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1, "key"); }
  });
  let x0 = null;
  deckEl.addEventListener("touchstart", e => {
    const busy = e.touches.length > 1 ||
      e.target.closest(".systems-chart-controls, .systems-chart-find, .kk-zoom-buttons, .is-zoomed");
    x0 = busy ? null : e.touches[0].clientX;
  }, { passive: true });

  // theatre mode: the whole deck moves onto a dimmed, centered stage (js/viewer.js),
  // with the slide's words beside it; pictures can be zoomed there
  let theatre = null;
  const expand = deckEl.querySelector(".systems-deck-expand");
  const setExpand = open => {
    if (!expand) return;
    expand.setAttribute("aria-label", open ? "close full screen" : "open full screen");
    expand.querySelector("span").textContent = open ? "close" : "full screen";
  };
  const toggleTheatre = async () => {
    if (theatre) { theatre.ctrl.close(); return; }
    const { openTheatre, enableImageZoom } = await import("../viewer.js");
    const zooms = [];
    const ctrl = openTheatre(deckEl, {
      label: "slide viewer",
      scopeClass: "panel-systems systems-theatre",
      ratio: 1.6,
      caption: captions[at]?.innerHTML ?? "",
      onClose: () => {
        zooms.forEach(z => z.destroy());
        deckEl.querySelectorAll(".systems-deck-media:not(.systems-deck-media--chart)").forEach(m => { delete m.kkZoom; });
        zoomBar?.update();
        theatre = null;
        setExpand(false);
        deckEl.classList.remove("is-in-theatre");
        track("systems_theatre_close", { project: entryId, slide: at + 1 });
      }
    });
    deckEl.querySelectorAll(".systems-deck-media:not(.systems-deck-media--chart):not(.systems-deck-media--statement)")
      .forEach(m => {
        const img = m.querySelector("img");
        if (!img) return;
        const z = enableImageZoom(m, img);
        m.kkZoom = z;
        zooms.push(z);
      });
    theatre = { ctrl, zooms };
    await ensureZoomBar();
    setExpand(true);
    deckEl.classList.add("is-in-theatre");
    deckEl.focus({ preventScroll: true });
    track("systems_theatre_open", { project: entryId, slide: at + 1 });
  };
  expand?.addEventListener("click", toggleTheatre);
  // a click on a picture slide opens it full screen too (charts keep their clicks)
  deckEl.querySelector(".systems-deck-stage")?.addEventListener("click", e => {
    if (theatre || !e.target.closest(".systems-deck-image")) return;
    toggleTheatre();
  });
  deckEl.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1), "swipe");
    x0 = null;
  }, { passive: true });
}

function bindViews(detailEl, entry) {
  const tabs = [...detailEl.querySelectorAll(".systems-view-tab")];
  const panels = [...detailEl.querySelectorAll(".systems-view")];
  if (!tabs.length) return;
  const show = (i, focus = false) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach((p, k) => { p.classList.toggle("is-active", k === i); p.hidden = k !== i; });
    detailEl.classList.toggle("is-on-deck", entry.views?.[i]?.type === "deck");
    detailEl.querySelectorAll("[data-view-notes]").forEach(n => {
      const on = Number(n.dataset.viewNotes) === i;
      n.classList.toggle("is-active", on);
      n.hidden = !on;
    });
    track("systems_view_open", { project: entry.id, view: entry.views?.[i]?.id ?? i });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i));
    t.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        show((i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length, true);
      }
    });
  });
  detailEl.classList.toggle("is-on-deck", entry.views?.[0]?.type === "deck");
  detailEl.querySelectorAll(".systems-deck").forEach(d => bindDeck(d, entry.id, detailEl));
}

function renderSystemsDetail(entry, entries = [], nav = null) {
  const stats = Array.isArray(entry.stats) ? entry.stats : [];
  const takeaways = Array.isArray(entry.takeaways) ? entry.takeaways : [];
  const links = Array.isArray(entry.links) ? entry.links : [];
  const split = Array.isArray(entry.views) && entry.views.length > 0;

  return `
    <div class="systems-detail${nav ? " systems-detail--series" : ""}">
      <button class="systems-detail-back" type="button" aria-label="back to systems">
        <span>‹</span> systems
      </button>

      <div class="systems-detail-body${split ? " systems-detail-body--split" : ""}">
        ${split ? `<div class="systems-split-side">` : ""}
        ${nav
          ? `<p class="systems-detail-series">${renderTitle(".o")}<span> series · ${String(nav.n).padStart(2, "0")} of ${String(nav.of).padStart(2, "0")}</span></p>`
          : ""}
        ${entry.eyebrow
          ? `<p class="systems-detail-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        <h2 class="systems-detail-title">${renderTitle(entry.title ?? "")}</h2>
        ${entry.tagline
          ? `<p class="systems-detail-tagline">${escapeHTML(entry.tagline)}</p>`
          : ""}

        ${entry.writeupLink || links.length || entry.status
          ? `<div class="systems-detail-links">
               ${renderLink(entry.writeupLink)}
               ${links.map(l => renderLink(l, "systems-detail-inline-link--quiet")).join("")}
               ${renderStatus(entry.status, "systems-status--detail")}
             </div>`
          : ""}

        <p class="systems-detail-hook">${escapeHTML(entry.hook ?? "")}</p>

        ${split ? `
          ${renderViewTabs(entry)}
          ${renderViewNotes(entry)}
        </div>
        <div class="systems-split-main">
          ${renderViewPanels(entry)}
        </div>` : `
        ${stats.length
          ? `
            <div class="systems-detail-stats">
              ${stats
                .map(s => `
                  <div class="systems-detail-stat">
                    <p class="systems-detail-stat-value">${escapeHTML(s.value ?? "")}</p>
                    <p class="systems-detail-stat-label">${escapeHTML(s.label ?? "")}</p>
                  </div>
                `)
                .join("")}
            </div>
          `
          : ""}

        ${entry.codeSnippet
          ? `
            <div class="systems-detail-code">
              <p class="systems-detail-section-label">${escapeHTML(entry.codeSnippet.label ?? "")}</p>
              <pre class="systems-detail-code-block"><code>${escapeHTML(entry.codeSnippet.code ?? "")}</code></pre>
              ${entry.codeSnippet.caption
                ? `<p class="systems-detail-code-caption">${escapeHTML(entry.codeSnippet.caption)}</p>`
                : ""}
            </div>
          `
          : ""}

        ${takeaways.length
          ? `
            <div class="systems-detail-takeaways">
              <p class="systems-detail-section-label">key takeaways</p>
              <ul class="systems-detail-takeaways-list">
                ${takeaways.map(t => `<li>${escapeHTML(t)}</li>`).join("")}
              </ul>
            </div>
          `
          : ""}
        `}

        ${renderSeriesNav(nav, entries)}
      </div>
    </div>
  `;
}

// ── Bind ──────────────────────────────────────────────────────────────────────

function bindSystemsGrid(scope = document) {
  scope.querySelectorAll(".systems-project-grid-module").forEach(moduleEl => {
    if (moduleEl.dataset.systemsBound === "true") return;

    let entries = [];
    let seriesKeys = [];
    try {
      entries = JSON.parse(moduleEl.dataset.systemsEntries ?? "[]");
      seriesKeys = JSON.parse(moduleEl.dataset.systemsSeries ?? "[]");
    } catch {
      entries = [];
      seriesKeys = [];
    }

    const gridShell   = moduleEl.querySelector(".systems-grid-shell");
    const detailShell = moduleEl.querySelector(".systems-detail-shell");
    if (!gridShell || !detailShell) return;

    // Where an entry sits in its series, for the "01 of 03" line and prev / next.
    const seriesNav = index => {
      const key = entries[index]?.group;
      if (!key || !seriesKeys.includes(key)) return null;
      const members = entries
        .map((e, i) => (e.group === key && e.variant === "featured" ? i : null))
        .filter(i => i !== null);
      const pos = members.indexOf(index);
      if (pos < 0) return null;
      return {
        n: pos + 1,
        of: members.length,
        prev: pos > 0 ? members[pos - 1] : null,
        next: pos < members.length - 1 ? members[pos + 1] : null
      };
    };

    const showGrid = () => {
      delete detailShell.dataset.systemsOpen;
      detailShell.classList.remove("is-active");
      gridShell.classList.remove("is-hidden");
    };

    const showDetail = (index, via = "grid") => {
      const entry = entries[index];
      if (!entry) return;

      detailShell.dataset.systemsOpen = entry.id ?? "";   // the copy link reads this
      detailShell.innerHTML = renderSystemsDetail(entry, entries, seriesNav(index));
      gridShell.classList.add("is-hidden");
      detailShell.classList.add("is-active");
      detailShell.scrollTop = 0; // keeps the top visible regardless of prior grid scroll

      detailShell.querySelector(".systems-detail-back")
        ?.addEventListener("click", () => {
          track("systems_back", { project: entry.id ?? index });
          showGrid();
        });

      bindViews(detailShell, entry);

      detailShell.querySelectorAll("[data-systems-goto]").forEach(btn => {
        btn.addEventListener("click", () => showDetail(Number(btn.dataset.systemsGoto), "series-nav"));
      });

      track("systems_project_open", { project: entry.id ?? index, via });
    };

    gridShell.querySelectorAll(".systems-card").forEach(card => {
      const index   = Number(card.dataset.systemsIndex);
      const variant = card.dataset.systemsVariant;

      const activate = () => {
        if (variant === "featured") {
          showDetail(index);
        } else {
          const wasExpanded = card.classList.toggle("is-expanded");
          card.setAttribute("aria-expanded", wasExpanded ? "true" : "false");
          track("systems_project_expand", {
            project: entries[index]?.id ?? index,
            expanded: wasExpanded
          });
        }
      };

      card.addEventListener("click", activate);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    // a link can open a project: dispatch "systems:open" with { id }
    moduleEl.addEventListener("systems:open", event => {
      const index = entries.findIndex(entry => entry.id === event.detail?.id);
      if (index < 0) return;
      const card = gridShell.querySelector(`.systems-card[data-systems-index="${index}"]`);
      if (card?.dataset.systemsVariant === "featured" || !card) showDetail(index, "link");
      else if (!card.classList.contains("is-expanded")) {
        card.click();
        card.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    moduleEl.dataset.systemsBound = "true";
  });
}

// ── Export ────────────────────────────────────────────────────────────────────

export function renderSystemsProjectGridModule(module) {
  const entries = Array.isArray(module.entries) ? module.entries : [];
  const seriesKeys = (Array.isArray(module.groups) ? module.groups : [])
    .filter(g => g.series)
    .map(g => g.key);

  queueMicrotask(() => bindSystemsGrid(document));

  return `
    <section
      class="module systems-project-grid-module"
      data-systems-entries='${escapeHTML(JSON.stringify(entries))}'
      data-systems-series='${escapeHTML(JSON.stringify(seriesKeys))}'
    >
      <div class="systems-grid-shell">
        ${groupEntries(module, entries).map(renderGroup).join("")}
      </div>
      <div class="systems-detail-shell"></div>
    </section>
  `;
}
