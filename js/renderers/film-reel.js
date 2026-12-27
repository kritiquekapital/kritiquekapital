import { escapeHTML } from "../utils.js";
import { track }      from "../analytics.js";
// Circular with module.js, like film-browser.js: only called at render time.
import { renderModule } from "./module.js";
import { filmInfo }     from "../data/film-info.js";

// TMDB details per film (director, country, TMDB number), keyed by slug
const infoOf = slug => (slug && filmInfo[slug]) || null;
const letterboxdOf = slug => (infoOf(slug)?.tmdb ? `https://letterboxd.com/tmdb/${infoOf(slug).tmdb}/` : null);
const creditOf = slug => {
  const info = infoOf(slug);
  if (!info) return "";
  const names = (info.director ?? []).slice(0, 4);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")} & ${names.at(-1)}` : (names[0] ?? "");
  return [who, (info.country ?? []).slice(0, 2).join(", ")]
    .filter(Boolean).join(" · ");
};

// which slug each written piece belongs to, filled in as the module renders
let slugOfPiece = new Map();

// ── Film reel ─────────────────────────────────────────────────────────────────
// One film per screen: the still, who made it and when, then the writing.
// Groups (three nations, world cinema) switch with chips; world cinema adds a
// year line that jumps between films. Clicks are handled once, on the document,
// so nothing has to be bound after the panel is built.

function metaLine(piece) {
  return [piece.director, piece.country, piece.year].filter(Boolean).map(v => escapeHTML(v)).join(" · ");
}

function renderFigure(piece, poster, cycle = false) {
  const shots = piece.still ? [piece.still, ...(piece.more ?? [])] : [];

  if (cycle && shots.length > 1 && !piece.clip) {
    return `
      <figure class="reel-figure">
        <div class="reel-still">${renderCycle(shots, piece.title)}</div>
      </figure>`;
  }

  if (piece.clip) {
    // a clip from the film, with any stills as small frames under it
    return `
      <figure class="reel-figure">
        <div class="reel-still reel-clip">
          <video class="reel-clip-video" controls playsinline preload="none" data-reel-clip="${Number(piece.clip.frame ?? 0.1)}"
            aria-label="${escapeHTML(piece.clip.alt ?? `clip from ${piece.title}`)}">
            <source src="${escapeHTML(`${piece.clip.src}#t=${Number(piece.clip.frame ?? 0.1)}`)}" type="video/mp4">
          </video>
        </div>
        ${piece.clip.caption ? `<figcaption class="reel-clip-caption">${escapeHTML(piece.clip.caption)}</figcaption>` : ""}
        ${shots.length ? `<div class="reel-still">${renderCycle(shots, piece.title)}</div>` : ""}
      </figure>`;
  }

  if (!shots.length) {
    // No still for this one: a silent-film style title card instead
    return `
      <figure class="reel-figure reel-figure--card" aria-hidden="true">
        <div class="reel-intertitle${poster ? " has-poster" : ""}">
          ${poster ? `<img class="reel-intertitle-poster" src="${escapeHTML(poster)}" alt="" loading="lazy" decoding="async" data-reel-poster>` : ""}
          <span class="reel-intertitle-rule"></span>
          <span class="reel-intertitle-title">${escapeHTML(piece.title)}</span>
          <span class="reel-intertitle-meta">${metaLine(piece)}</span>
          <span class="reel-intertitle-rule"></span>
        </div>
      </figure>`;
  }

  const first = shots[0];
  return `
    <figure class="reel-figure">
      <div class="reel-still">
        <img class="reel-still-img" src="${escapeHTML(first.src)}" alt="${escapeHTML(first.alt ?? piece.title)}" loading="lazy" decoding="async">
      </div>
      ${shots.length > 1 ? `
        <div class="reel-shots" role="group" aria-label="stills from ${escapeHTML(piece.title)}">
          ${shots.map((shot, i) => `
            <button type="button" class="reel-shot${i === 0 ? " is-active" : ""}" data-reel-shot="${i}"
              data-src="${escapeHTML(shot.src)}" data-alt="${escapeHTML(shot.alt ?? piece.title)}"
              aria-label="still ${i + 1}" aria-pressed="${i === 0}">
              <img src="${escapeHTML(shot.src)}" alt="" loading="lazy" decoding="async">
            </button>`).join("")}
        </div>` : ""}
    </figure>`;
}

function renderSection(part) {
  return `
    <section class="reel-part">
      ${part.label ? `<h4 class="reel-part-label">${escapeHTML(part.label)}</h4>` : ""}
      ${(part.text ?? []).map(p => `<p>${escapeHTML(p)}</p>`).join("")}
    </section>`;
}

// ── Slow slideshow ────────────────────────────────────────────────────────────
// Several stills in one frame: they move on by themselves every few seconds while
// in view, and a click (or a dot) moves them on sooner. Hovering holds the picture.

function renderCycle(shots, title) {
  if (!shots?.length) return "";
  if (shots.length === 1) {
    const s = shots[0];
    return `<img class="reel-cycle-single" src="${escapeHTML(s.src)}" alt="${escapeHTML(s.alt ?? title)}" loading="lazy" decoding="async">`;
  }
  return `
    <div class="reel-cycle" data-reel-cycle role="group" aria-roledescription="slideshow"
         aria-label="${escapeHTML(title)}, ${shots.length} stills">
      ${shots.map((s, i) => `
        <img class="reel-cycle-img${i === 0 ? " is-on" : ""}" src="${escapeHTML(s.src)}" alt="${escapeHTML(s.alt ?? title)}"
             loading="lazy" decoding="async"${i === 0 ? "" : ' aria-hidden="true"'}>`).join("")}
      <div class="reel-cycle-dots">
        ${shots.map((_, i) => `<button type="button" class="reel-cycle-dot${i === 0 ? " is-on" : ""}" data-reel-cycle-to="${i}" aria-label="still ${i + 1} of ${shots.length}"></button>`).join("")}
      </div>
    </div>`;
}

function stepCycle(cycle, to) {
  const imgs = [...cycle.querySelectorAll(".reel-cycle-img")];
  if (imgs.length < 2) return;
  const now = imgs.findIndex(img => img.classList.contains("is-on"));
  const next = to ?? (now + 1) % imgs.length;
  imgs.forEach((img, i) => {
    img.classList.toggle("is-on", i === next);
    if (i === next) img.removeAttribute("aria-hidden"); else img.setAttribute("aria-hidden", "true");
  });
  cycle.querySelectorAll(".reel-cycle-dot").forEach((d, i) => d.classList.toggle("is-on", i === next));
}

function startFromTop(event) {
  const video = event.target;
  if (!(video instanceof HTMLVideoElement) || !video.dataset.reelClip || video.readyState < 1) return;
  const frame = Number(video.dataset.reelClip);
  delete video.dataset.reelClip;
  if (Math.abs(video.currentTime - frame) < 0.6) video.currentTime = 0;
}

function loadNearbyClips() {
  document.querySelectorAll('.film-reel video[data-reel-clip][preload="none"]').forEach(video => {
    if (!video.offsetParent) return;
    const r = video.getBoundingClientRect();
    if (r.bottom < -innerHeight || r.top > innerHeight * 2) return;
    video.preload = "metadata";
    video.load();
  });
}

function startCycles() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll(".film-reel [data-reel-cycle]").forEach(cycle => {
      if (!cycle.offsetParent || cycle.matches(":hover, :focus-within")) return;
      const r = cycle.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      stepCycle(cycle);
    });
  }, 4800);
}

// ── Project layouts ───────────────────────────────────────────────────────────
// panels: a title, then three films side by side, each with its stills and points.
// split: one director's two films on either side, with the reading between them.

function renderPanel(panel) {
  return `
    <section class="reel-panel">
      <div class="reel-panel-media">${renderCycle(panel.shots, panel.title)}</div>
      <p class="reel-panel-meta">${[panel.year, panel.director].filter(Boolean).map(v => escapeHTML(v)).join(" · ")}</p>
      <h4 class="reel-panel-title">${escapeHTML(panel.title)}</h4>
      ${panel.points?.length ? `<ul class="reel-panel-points">${panel.points.map(pt => `<li>${escapeHTML(pt)}</li>`).join("")}</ul>` : ""}
      ${(panel.text ?? []).map(t => `<p class="reel-panel-text">${escapeHTML(t)}</p>`).join("")}
    </section>`;
}

function renderHead(piece, number, tag = "h3") {
  return `
    <p class="reel-meta">
      <span class="reel-count">${String(number).padStart(2, "0")}</span>
      <span>${metaLine(piece)}</span>
    </p>
    ${piece.movement ? `<p class="reel-movement">${escapeHTML(piece.movement)}${piece.line ? `<span class="reel-line">${escapeHTML(piece.line)}</span>` : ""}</p>` : ""}
    <${tag} class="reel-title">${escapeHTML(piece.title)}</${tag}>
    ${piece.thesis ? `<blockquote class="reel-thesis">${escapeHTML(piece.thesis)}</blockquote>` : ""}`;
}

function renderPanelsPiece(piece, group, number) {
  return `
    <article class="reel-piece reel-piece--panels" id="reel-${escapeHTML(`${group.id}-${piece.id}`)}" data-reel-piece="${escapeHTML(piece.id)}" data-year="${escapeHTML(piece.year ?? "")}">
      <header class="reel-panels-head">
        ${renderHead(piece, number)}
        ${(piece.intro ?? []).map(t => `<p class="reel-panels-intro">${escapeHTML(t)}</p>`).join("")}
      </header>
      <div class="reel-panels">${(piece.panels ?? []).map(renderPanel).join("")}</div>
      ${renderRelated(piece)}
    </article>`;
}

function renderSplitSide(side) {
  return `
    <section class="reel-split-side">
      <p class="reel-panel-meta">${[side.year, side.director].filter(Boolean).map(v => escapeHTML(v)).join(" · ")}</p>
      <h4 class="reel-panel-title">${escapeHTML(side.title)}</h4>
      ${(side.text ?? []).map(t => `<p class="reel-panel-text">${escapeHTML(t)}</p>`).join("")}
      <div class="reel-panel-media">${renderCycle(side.shots, side.title)}</div>
    </section>`;
}

function renderSplitPiece(piece, group, number) {
  return `
    <article class="reel-piece reel-piece--split" id="reel-${escapeHTML(`${group.id}-${piece.id}`)}" data-reel-piece="${escapeHTML(piece.id)}" data-year="${escapeHTML(piece.year ?? "")}">
      ${renderSplitSide(piece.left)}
      <section class="reel-split-center">
        ${renderHead(piece, number)}
        ${(piece.body ?? []).map(renderSection).join("")}
        ${piece.coda ? `<p class="reel-split-coda">${escapeHTML(piece.coda)}</p>` : ""}
      </section>
      ${renderSplitSide(piece.right)}
    </article>`;
}

function renderPiece(piece, group, number) {
  if (piece.layout === "panels") return renderPanelsPiece(piece, group, number);
  if (piece.layout === "split") return renderSplitPiece(piece, group, number);
  const key = `${group.id}-${piece.id}`;
  const lb = letterboxdOf(slugOfPiece.get(piece.id));
  const body = piece.body ?? [];
  const [lead, ...rest] = body;
  const words = body.flatMap(part => part.text ?? []).join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 230));

  return `
    <article class="reel-piece" id="reel-${escapeHTML(key)}" data-reel-piece="${escapeHTML(piece.id)}" data-year="${escapeHTML(piece.year ?? "")}">
      ${renderFigure(piece, group.posters && !piece.noPoster && slugOfPiece.get(piece.id) ? `${group.posters}/${slugOfPiece.get(piece.id)}.jpg` : null, group.project)}
      <div class="reel-text">
        <p class="reel-meta">
          <span class="reel-count">${String(number).padStart(2, "0")}</span>
          <span>${metaLine(piece)}</span>
          ${lb ? `<a class="reel-lb" href="${escapeHTML(lb)}" target="_blank" rel="noopener">Letterboxd<span aria-hidden="true"> ↗</span></a>` : ""}
        </p>
        ${piece.movement ? `<p class="reel-movement">${escapeHTML(piece.movement)}${piece.line ? `<span class="reel-line">${escapeHTML(piece.line)}</span>` : ""}</p>` : ""}
        <h3 class="reel-title">${escapeHTML(piece.title)}</h3>
        ${piece.thesis ? `<blockquote class="reel-thesis">${escapeHTML(piece.thesis)}</blockquote>` : ""}
        ${piece.essay ? `
            <button type="button" class="reel-essay" data-reel-essay="${escapeHTML(piece.essay.id)}" data-reel-essay-section="${escapeHTML(piece.essay.section ?? "writing")}">
              <span class="reel-essay-kicker">${escapeHTML(piece.essay.kicker ?? "full essay")}</span>
              <span class="reel-essay-title">${escapeHTML(piece.essay.title)}</span>
            </button>` : ""}
        <div class="reel-body">
          ${piece.open ? body.map(renderSection).join("") : lead ? renderSection(lead) : ""}
          ${renderRelated(piece)}

          ${rest.length && !piece.open ? `
            <div class="reel-more" hidden>
              ${rest.map(renderSection).join("")}
            </div>
            <button type="button" class="reel-more-toggle" data-reel-more aria-expanded="false">
              <span class="reel-more-open">keep reading · ${minutes} min</span>
              <span class="reel-more-close">show less</span>
            </button>` : ""}
        </div>
        ${renderReading(piece.reading, "reel-piece-reading")}
      </div>
    </article>`;
}

// films from the world cinema list that tie into a project chapter
function renderRelated(piece) {
  if (!piece.related?.length) return "";
  return `
    <div class="reel-related">
      <p class="reel-related-label">${escapeHTML(piece.relatedLabel ?? "in world cinema")}</p>
      <div class="reel-related-links">
        ${piece.related.map(r => `
          <button type="button" class="reel-related-link" data-reel-goto="${escapeHTML(r.group ?? "world-cinema")}"
            ${r.piece ? `data-reel-goto-piece="${escapeHTML(r.piece)}"` : `data-reel-goto-card="${escapeHTML(r.slug)}"`}>
            ${escapeHTML(r.title)}${r.year ? `<span class="reel-related-year">${escapeHTML(r.year)}</span>` : ""}
          </button>`).join("")}
      </div>
    </div>`;
}

// scroll to a film and stay with it: pictures above it load on the way and push
// it down, so aim again until it holds, unless the reader takes over
function landOn(scroller, target, gap) {
  scroller._reelLand?.();
  const aim = behavior => {
    const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - gap();
    const end = Math.min(Math.max(0, top), scroller.scrollHeight - scroller.clientHeight);
    if (behavior === "smooth" || Math.abs(end - scroller.scrollTop) > 2) scroller.scrollTo({ top: end, behavior });
  };
  const events = ["wheel", "touchmove", "keydown", "pointerdown"];
  let last = -1;
  const timer = setInterval(() => {
    if (!target.isConnected || !target.offsetParent) { stop(); return; }
    if (scroller.scrollTop === last) aim("auto");
    last = scroller.scrollTop;
  }, 150);
  const giveUp = setTimeout(() => stop(), 6000);
  function stop() {
    clearInterval(timer);
    clearTimeout(giveUp);
    events.forEach(type => document.removeEventListener(type, stop, true));
    scroller._reelLand = null;
  }
  events.forEach(type => document.addEventListener(type, stop, { capture: true, passive: true }));
  scroller._reelLand = stop;
  aim("smooth");
}

// a small card in a list: scroll to it and light it up for a moment
function jumpToCard(reel, slug) {
  const scroller = reel.querySelector(".reel-scroll");
  const group = reel.querySelector("[data-reel-group]:not([hidden])");
  const card = group?.querySelector(`[data-reel-card="${CSS.escape(slug)}"]`);
  if (!scroller || !card) return;
  landOn(scroller, card, () => scroller.clientHeight / 3);
  card.classList.remove("is-found");
  void card.offsetWidth;
  card.classList.add("is-found");
}

// the pieces in the order the group shows them
function orderedPieces(group) {
  if (!group.list) return group.pieces ?? [];
  const byId = new Map((group.pieces ?? []).map(piece => [piece.id, piece]));
  return group.list.filter(entry => entry.piece && byId.has(entry.piece)).map(entry => byId.get(entry.piece));
}

function renderTimeline(group) {
  if (!group.timeline) return "";
  return `
    <nav class="reel-timeline" aria-label="${escapeHTML(group.label)}, films I wrote on">
      ${orderedPieces(group).map((piece, i) => `
        <button type="button" class="reel-tick${i === 0 ? " is-current" : ""}" data-reel-jump="${escapeHTML(piece.id)}">
          <span class="reel-tick-year">${escapeHTML(piece.year)}</span>
          <span class="reel-tick-name">${escapeHTML(piece.short ?? piece.title.replace(/^The /, ""))}</span>
        </button>`).join("")}
    </nav>`;
}

const GOTO_LABEL = {
  "three-nations": "read it in three nations",
  "hairpin-circus": "open the scene analysis",
  "ukraine": "open the project"
};

// project tabs: an opening quote under the title, and the sources at the end
function renderEpigraph(group) {
  const e = group.epigraph;
  if (!e) return "";
  return `
    <blockquote class="reel-epigraph">
      <p>${escapeHTML(e.text)}</p>
      ${e.by ? `<cite>${escapeHTML(e.by)}</cite>` : ""}
    </blockquote>`;
}

function renderSources(group) {
  const s = group.sources;
  if (!s) return "";
  return `
    <section class="reel-sources">
      <h4 class="reel-part-label">${escapeHTML(s.label ?? "sources")}</h4>
      ${s.note ? `<p class="reel-sources-note">${escapeHTML(s.note)}</p>` : ""}
      ${(s.groups ?? []).map(g => `
        <div class="reel-sources-group">
          ${g.label ? `<p class="reel-sources-head">${escapeHTML(g.label)}</p>` : ""}
          <ul>
            ${(g.items ?? []).map(item => typeof item === "string"
              ? `<li>${escapeHTML(item)}</li>`
              : `<li>${item.href
                  ? `<a href="${escapeHTML(item.href)}" target="_blank" rel="noopener">${escapeHTML(item.text)}<span aria-hidden="true"> ↗</span></a>`
                  : escapeHTML(item.text)}</li>`).join("")}
          </ul>
        </div>`).join("")}
    </section>`;
}

// further reading, on a small card or under a full write-up. An item is
// { label, url }, or { placeholder } for a gap still to fill (shown, not counted)
function renderReading(reading = [], cls = "reel-card-reading") {
  if (!reading.length) return "";
  const count = reading.filter(item => item.url).length;
  return `
        <details class="${cls}">
          <summary class="reel-card-reading-toggle">reading <span class="reel-card-reading-count">${count}</span></summary>
          <div class="${cls}-list">
            ${reading.map(item => item.url
              ? `<a class="reel-card-read" href="${escapeHTML(item.url)}" target="_blank" rel="noopener">${escapeHTML(item.label)}<span aria-hidden="true">↗</span></a>`
              : `<span class="reel-read-gap">${escapeHTML(item.placeholder ?? "")}</span>`).join("")}
          </div>
        </details>`;
}

function renderCard(entry, number, posters) {
  const goto = entry.see
    ? `<button type="button" class="reel-card-go" data-reel-goto="${escapeHTML(entry.see.group)}" data-reel-goto-piece="${escapeHTML(entry.see.piece ?? "")}">${escapeHTML(GOTO_LABEL[entry.see.group] ?? "read it")}</button>`
    : entry.essay
    ? `<button type="button" class="reel-card-go" data-reel-essay="${escapeHTML(entry.essay.id)}" data-reel-essay-section="${escapeHTML(entry.essay.section ?? "writing")}">${escapeHTML(entry.essay.label ?? "read my essay")}</button>`
    : "";
  const lb = letterboxdOf(entry.slug);
  const credit = creditOf(entry.slug);
  const title = lb
    ? `<a class="reel-card-title" href="${escapeHTML(lb)}" target="_blank" rel="noopener">${escapeHTML(entry.title)}<span class="reel-card-out" aria-hidden="true">↗</span></a>`
    : `<span class="reel-card-title">${escapeHTML(entry.title)}</span>`;
  const poster = posters && entry.slug
    ? `<div class="reel-card-poster">
         <img src="${escapeHTML(`${posters}/${entry.slug}.jpg`)}" alt="" loading="lazy" decoding="async" data-reel-poster>
         <span class="reel-card-poster-blank" aria-hidden="true">${escapeHTML(entry.title)}</span>
       </div>`
    : "";
  return `
    <li class="reel-card${entry.see || entry.essay ? " has-writing" : ""}${poster ? " has-poster" : ""}" data-reel-card="${escapeHTML(entry.slug ?? "")}">
      ${poster}
      <div class="reel-card-body">
        <p class="reel-card-top">
          <span class="reel-card-num">${String(number).padStart(2, "0")}</span>
          <span class="reel-card-year">${escapeHTML(entry.year)}</span>
        </p>
        ${title}
        ${credit ? `<span class="reel-card-credit">${escapeHTML(credit)}</span>` : ""}
        <span class="reel-card-label">${escapeHTML(entry.label ?? "")}</span>
        ${entry.line ? `<span class="reel-card-line">${escapeHTML(entry.line)}</span>` : ""}
      </div>
      ${goto || entry.reading?.length ? `
      <div class="reel-card-foot">
        ${goto}
        ${renderReading(entry.reading, "reel-card-reading")}
      </div>` : ""}
    </li>`;
}

// A list group: films I wrote on get a full screen, the rest sit between them
// as small cards, in list order.
function renderList(group) {
  const byId = new Map((group.pieces ?? []).map(piece => [piece.id, piece]));
  const out = [];
  let shelf = [];
  const flush = () => {
    if (shelf.length) out.push(`<ol class="reel-shelf">${shelf.join("")}</ol>`);
    shelf = [];
  };
  group.list.forEach((entry, i) => {
    const piece = entry.piece ? byId.get(entry.piece) : null;
    if (piece) { flush(); out.push(renderPiece(piece, group, i + 1)); }
    else shelf.push(renderCard(entry, i + 1, group.posters));
  });
  flush();
  return out.join("");
}

function renderGroup(group, groupIndex) {
  let body;
  if (group.legacy) body = `<div class="reel-legacy">${renderModule(group.legacy, "film", 0, "film-projects-")}</div>`;
  else if (group.list) body = renderList(group);
  else body = group.pieces.map((piece, i) => renderPiece(piece, group, i + 1)).join("");
  return `
    <div class="reel-group" data-reel-group="${escapeHTML(group.id)}" ${groupIndex === 0 ? "" : "hidden"}>
      <header class="reel-group-head">
        ${group.eyebrow ? `<p class="reel-eyebrow">${escapeHTML(group.eyebrow)}</p>` : ""}
        <h3 class="reel-group-title">${escapeHTML(group.title)}</h3>
        ${group.dek ? `<p class="reel-dek">${escapeHTML(group.dek)}</p>` : ""}
      </header>
      ${renderEpigraph(group)}
      ${body}
      ${renderSources(group)}
    </div>`;
}

export function renderFilmReelModule(module) {
  const groups = module.groups ?? [];
  slugOfPiece = new Map();
  groups.forEach(group => (group.list ?? []).forEach(entry => {
    if (entry.piece) slugOfPiece.set(entry.piece, entry.slug);
    if (entry.see?.piece) slugOfPiece.set(entry.see.piece, entry.slug);
  }));
  return `
    <section class="module film-reel" data-film-reel>
      <div class="reel-nav">
        <div class="reel-chips" role="tablist" aria-label="film collections">
          ${groups.map((group, i) => `
            <button type="button" class="reel-chip${i === 0 ? " is-active" : ""}" role="tab"
              aria-selected="${i === 0}" data-reel-chip="${escapeHTML(group.id)}">
              ${escapeHTML(group.label)}${group.legacy || group.project ? "" : `<span class="reel-chip-count">${(group.list ?? group.pieces).length}</span>`}
            </button>`).join("")}
        </div>
        ${groups.map((group, i) => group.timeline
          ? `<div class="reel-timeline-wrap" data-reel-timeline="${escapeHTML(group.id)}" ${i === 0 ? "" : "hidden"}>${renderTimeline(group)}</div>`
          : "").join("")}
      </div>
      <div class="reel-scroll">
        ${groups.map(renderGroup).join("")}
      </div>
    </section>`;
}

// ── Behaviour ─────────────────────────────────────────────────────────────────

function scrollerOf(el) {
  return el.closest(".film-reel")?.querySelector(".reel-scroll");
}

function showGroup(reel, id) {
  reel.querySelectorAll("[data-reel-chip]").forEach(chip => {
    const on = chip.dataset.reelChip === id;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-selected", String(on));
  });
  reel.querySelectorAll("[data-reel-group]").forEach(g => { g.hidden = g.dataset.reelGroup !== id; });
  reel.querySelectorAll("[data-reel-timeline]").forEach(t => { t.hidden = t.dataset.reelTimeline !== id; });
  // on a phone the tabs slide sideways; bring the picked one into view
  const row = reel.querySelector(".reel-chips"), chip = reel.querySelector(".reel-chip.is-active");
  if (row && chip && row.scrollWidth > row.clientWidth + 1) {
    const r = row.getBoundingClientRect(), c = chip.getBoundingClientRect();
    row.scrollTo({ left: Math.max(0, row.scrollLeft + (c.left - r.left) - (r.width - c.width) / 2), behavior: "smooth" });
  }
  const scroller = reel.querySelector(".reel-scroll");
  if (scroller) { scroller._reelLand?.(); scroller.scrollTop = 0; }
  updateCurrent(reel);
}

function jumpTo(reel, pieceId) {
  const scroller = reel.querySelector(".reel-scroll");
  const group = reel.querySelector("[data-reel-group]:not([hidden])");
  const piece = group?.querySelector(`[data-reel-piece="${CSS.escape(pieceId)}"]`);
  if (!scroller || !piece) return;
  landOn(scroller, piece, () => 8);
}

// The year line follows along as you scroll
function updateCurrent(reel) {
  const scroller = reel.querySelector(".reel-scroll");
  const group = reel.querySelector("[data-reel-group]:not([hidden])");
  const line = reel.querySelector("[data-reel-timeline]:not([hidden])");
  if (!scroller || !group || !line) return;
  const edge = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.35;
  let current = null;
  group.querySelectorAll("[data-reel-piece]").forEach(piece => {
    if (piece.getBoundingClientRect().top <= edge) current = piece.dataset.reelPiece;
  });
  current ??= group.querySelector("[data-reel-piece]")?.dataset.reelPiece;
  line.querySelectorAll("[data-reel-jump]").forEach(tick => {
    const on = tick.dataset.reelJump === current;
    if (on && !tick.classList.contains("is-current")) {
      // keep the current year in view on narrow screens
      const nav = tick.parentElement;
      nav.scrollTo({ left: tick.offsetLeft - nav.clientWidth / 2 + tick.clientWidth / 2, behavior: "smooth" });
    }
    tick.classList.toggle("is-current", on);
  });
}

let bound = false;

export function initFilmReels() {
  if (bound || typeof document === "undefined") return;
  bound = true;
  startCycles();
  setInterval(() => { if (!document.hidden) loadNearbyClips(); }, 400);
  document.addEventListener("play", startFromTop, true);
  document.addEventListener("playing", startFromTop, true);

  // another section can send you to a film: dispatch "film:goto" with
  // { group, piece } for a full write-up or { group, card: slug } for a small card
  // a card's reading list floats over the shelf; a click anywhere else folds it away
  document.addEventListener("click", event => {
    const inside = event.target instanceof Element ? event.target.closest(".reel-card-reading") : null;
    document.querySelectorAll(".reel-card-reading[open]").forEach(d => { if (d !== inside) d.open = false; });
  });

  document.addEventListener("film:goto", event => {
    const { group = "world-cinema", piece, card } = event.detail ?? {};
    const reel = document.querySelector(".film-reel");
    if (!reel) return;
    showGroup(reel, group);
    requestAnimationFrame(() => (piece ? jumpTo(reel, piece) : card && jumpToCard(reel, card)));
  });

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const reel = target.closest(".film-reel");
    if (!reel) return;

    const chip = target.closest("[data-reel-chip]");
    if (chip) {
      showGroup(reel, chip.dataset.reelChip);
      track("film_group_open", { group: chip.dataset.reelChip });
      return;
    }

    const go = target.closest("[data-reel-goto]");
    if (go) {
      showGroup(reel, go.dataset.reelGoto);
      if (go.dataset.reelGotoPiece) requestAnimationFrame(() => jumpTo(reel, go.dataset.reelGotoPiece));
      else if (go.dataset.reelGotoCard) requestAnimationFrame(() => jumpToCard(reel, go.dataset.reelGotoCard));
      track("film_goto", { group: go.dataset.reelGoto, film: go.dataset.reelGotoPiece ?? go.dataset.reelGotoCard ?? "" });
      return;
    }

    const essay = target.closest("[data-reel-essay]");
    if (essay) {
      const section = essay.dataset.reelEssaySection;
      document.querySelector(`.panel-${section} .writing-feature-module`)
        ?.dispatchEvent(new CustomEvent("writing:open", { detail: { id: essay.dataset.reelEssay } }));
      document.dispatchEvent(new CustomEvent("kk:open-section", { detail: { section, via: "film-essay" } }));
      track("film_essay_open", { essay: essay.dataset.reelEssay });
      return;
    }

    const tick = target.closest("[data-reel-jump]");
    if (tick) {
      jumpTo(reel, tick.dataset.reelJump);
      track("film_timeline_jump", { film: tick.dataset.reelJump });
      return;
    }

    const cycleDot = target.closest("[data-reel-cycle-to]");
    if (cycleDot) {
      stepCycle(cycleDot.closest("[data-reel-cycle]"), Number(cycleDot.dataset.reelCycleTo));
      return;
    }
    const cycle = target.closest("[data-reel-cycle]");
    if (cycle) {
      stepCycle(cycle);
      return;
    }

    const shot = target.closest("[data-reel-shot]");
    if (shot) {
      const figure = shot.closest(".reel-figure");
      const img = figure?.querySelector(".reel-still-img");
      if (img) { img.src = shot.dataset.src; img.alt = shot.dataset.alt; }
      figure?.querySelectorAll("[data-reel-shot]").forEach(b => {
        const on = b === shot;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      return;
    }

    const more = target.closest("[data-reel-more]");
    if (more) {
      const box = more.previousElementSibling;
      const open = more.getAttribute("aria-expanded") !== "true";
      if (box) box.hidden = !open;
      more.setAttribute("aria-expanded", String(open));
      const piece = more.closest("[data-reel-piece]");
      if (open) {
        track("film_read_more", { film: piece?.dataset.reelPiece ?? "" });
      } else if (piece) {
        // closing from far down: bring the film's start back into view
        const scroller = scrollerOf(piece);
        const top = piece.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
        if (top < 0) jumpTo(reel, piece.dataset.reelPiece);
      }
    }
  });

  // a poster that isn't on r2 yet: show the title card underneath instead
  document.addEventListener("error", event => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.hasAttribute("data-reel-poster")) {
      img.closest(".reel-card-poster")?.classList.add("is-missing");
      img.closest(".reel-intertitle")?.classList.remove("has-poster");
    }
  }, true);

  document.addEventListener("scroll", event => {
    const scroller = event.target instanceof Element ? event.target : null;
    if (!scroller?.classList?.contains("reel-scroll")) return;
    const reel = scroller.closest(".film-reel");
    if (reel && !reel._reelTick) {
      reel._reelTick = requestAnimationFrame(() => { reel._reelTick = 0; updateCurrent(reel); });
    }
  }, true);
}

initFilmReels();
