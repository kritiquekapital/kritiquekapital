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

function renderFigure(piece, poster) {
  const shots = piece.still ? [piece.still, ...(piece.more ?? [])] : [];

  if (piece.clip) {
    // a clip from the film, with any stills as small frames under it
    return `
      <figure class="reel-figure">
        <div class="reel-still reel-clip">
          <video class="reel-clip-video" controls playsinline preload="none"
            ${piece.clip.poster ? `poster="${escapeHTML(piece.clip.poster)}"` : ""}
            aria-label="${escapeHTML(piece.clip.alt ?? `clip from ${piece.title}`)}">
            <source src="${escapeHTML(piece.clip.src)}" type="video/mp4">
          </video>
        </div>
        ${piece.clip.caption ? `<figcaption class="reel-clip-caption">${escapeHTML(piece.clip.caption)}</figcaption>` : ""}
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

function renderPiece(piece, group, number) {
  const key = `${group.id}-${piece.id}`;
  const lb = letterboxdOf(slugOfPiece.get(piece.id));
  const body = piece.body ?? [];
  const [lead, ...rest] = body;
  const words = body.flatMap(part => part.text ?? []).join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 230));

  return `
    <article class="reel-piece" id="reel-${escapeHTML(key)}" data-reel-piece="${escapeHTML(piece.id)}" data-year="${escapeHTML(piece.year ?? "")}">
      ${renderFigure(piece, group.posters && !piece.noPoster && slugOfPiece.get(piece.id) ? `${group.posters}/${slugOfPiece.get(piece.id)}.jpg` : null)}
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

// a small card in a list: scroll to it and light it up for a moment
function jumpToCard(reel, slug) {
  const scroller = reel.querySelector(".reel-scroll");
  const group = reel.querySelector("[data-reel-group]:not([hidden])");
  const card = group?.querySelector(`[data-reel-card="${CSS.escape(slug)}"]`);
  if (!scroller || !card) return;
  const top = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  scroller.scrollTo({ top: Math.max(0, top - scroller.clientHeight / 3), behavior: "smooth" });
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

function renderCard(entry, number, posters) {
  const goto = entry.see
    ? `<button type="button" class="reel-card-go" data-reel-goto="${escapeHTML(entry.see.group)}" data-reel-goto-piece="${escapeHTML(entry.see.piece ?? "")}">${escapeHTML(GOTO_LABEL[entry.see.group] ?? "read it")}</button>`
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
    <li class="reel-card${entry.see ? " has-writing" : ""}${poster ? " has-poster" : ""}" data-reel-card="${escapeHTML(entry.slug ?? "")}">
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
        ${goto}
      </div>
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
  if (scroller) scroller.scrollTop = 0;
  updateCurrent(reel);
}

function jumpTo(reel, pieceId) {
  const scroller = reel.querySelector(".reel-scroll");
  const group = reel.querySelector("[data-reel-group]:not([hidden])");
  const piece = group?.querySelector(`[data-reel-piece="${CSS.escape(pieceId)}"]`);
  if (!scroller || !piece) return;
  const top = piece.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  scroller.scrollTo({ top: Math.max(0, top - 8), behavior: "smooth" });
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
      document.dispatchEvent(new CustomEvent("kk:open-section", { detail: { section } }));
      track("film_essay_open", { essay: essay.dataset.reelEssay });
      return;
    }

    const tick = target.closest("[data-reel-jump]");
    if (tick) {
      jumpTo(reel, tick.dataset.reelJump);
      track("film_timeline_jump", { film: tick.dataset.reelJump });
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
