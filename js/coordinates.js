// ── Coordinates: every piece has a place, and a link can travel to it ───────
// A coordinate is "section/piece", like "writing/turk-in-the-machine-essay",
// "film/ukraine/ukrainian-trilogy" or "systems/chandler-simpson-parlay".
// A section alone ("music") just opens that section.
// Creative goes down to one piece: "creative/failure-to-hold/quandry-11" opens
// that series on that piece. A series alone ("creative/failure-to-hold") still
// opens on its first piece, as before.
//
// kritiquekapital.com/#writing/turk-in-the-machine-essay loads the wheel first,
// then the camera travels to the piece. The address bar goes back to plain
// right away, so browsing never changes it. A coordinate that doesn't exist
// opens the wheel (or just its section), never an error.
//
// Anything on the site can travel: travelTo("writing/...") or dispatch
// "kk:travel" with { to: "writing/..." } on document.
//
// Ids are the ones already in js/sections/*.js. Keep them stable once a link
// has been shared, or the link will only reach the section.

import { track }          from "./analytics.js";
import { threads }        from "./data/threads.js";
import { writingSection } from "./sections/writing-section.js";
import { filmSection }    from "./sections/film-section.js";
import { systemsSection } from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";
import { getSlideshowState, getSeriesForState, updateSlideshowUI, switchSlideshowSeries }
  from "./renderers/slideshow.js";

const SITE = "https://kritiquekapital.com/";
const SECTIONS = ["writing", "film", "systems", "music", "creative", "resume"];
const WAIT_FOR_WHEEL = 1100;   // the wheel and greeting settle first
const WAIT_FOR_PANEL = 550;    // then the section opens before the piece does

const slug = text => String(text ?? "").trim().toLowerCase()
  .replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function parse(coord) {
  const parts = String(coord ?? "").replace(/^#?\/?/, "").split("/")
    .map(p => { try { return decodeURIComponent(p).trim(); } catch { return ""; } })
    .filter(Boolean);
  const section = (parts.shift() ?? "").toLowerCase();
  return SECTIONS.includes(section) ? { section, rest: parts } : null;
}

const panelOf = section => document.querySelector(`.section-panel[data-section="${section}"]`);

// ── Creative: series and the pieces in them ─────────────────────────────────
// A series is named by the words on its tab ("failure-to-hold"); its id in
// js/sections/creative-section.js works too ("poems" or "poem-chompsky"), and
// so does the name of a set inside a tab ("emphasis", from a slide's
// seriesLabel), which opens that tab on the set's first piece.
// A piece is named by its title ("quandry-11", "sig-decay-01"). A slide can
// carry its own `id` to keep its link the same if its title ever changes; two
// pieces with the same title get -2, -3. A piece's number ("3") works as well.

const creativeSets = [];
(creativeSection.modules ?? []).forEach(module => (module.series ?? []).forEach(series => {
  if (!series || typeof series !== "object") return;
  const used = new Map();
  const ids = (series.slides ?? []).map((slide, i) => {
    let id = slug(slide?.id ?? slide?.pieceTitle) || String(i + 1);
    const n = (used.get(id) ?? 0) + 1;
    used.set(id, n);
    if (n > 1) id = `${id}-${n}`;
    return id;
  });
  creativeSets.push({ series, key: slug(series.label) || slug(series.id), ids });
}));

const setOfSeries = series => creativeSets.find(set => set.series === series || (series?.id && set.series.id === series.id));

// creative/<set>[/<piece>] -> { set, index, coord } (index is null for a series
// alone); null when the series isn't on the site
function findCreative([setName, pieceName] = []) {
  const name = slug(setName);
  if (!name) return null;
  let start = null;
  let set = creativeSets.find(s => s.key === name) ?? creativeSets.find(s => slug(s.series.id) === name);
  if (!set) {
    // a set inside a tab, named by its slides' seriesLabel
    for (const s of creativeSets) {
      const i = (s.series.slides ?? []).findIndex(slide => slug(slide?.seriesLabel) === name);
      if (i >= 0) { set = s; start = i; break; }
    }
  }
  if (!set) return null;
  let index = start;
  if (pieceName != null && pieceName !== "") {
    const piece = slug(pieceName);
    let i = set.ids.indexOf(piece);
    if (i < 0 && /^\d+$/.test(piece) && Number(piece) >= 1 && Number(piece) <= set.ids.length) i = Number(piece) - 1;
    if (i < 0) return { set, index, coord: creativeCoord(set, index), missing: true };
    index = i;
  }
  return { set, index, coord: creativeCoord(set, index) };
}

// the link for a series, or for one piece in it (a series of one piece is
// just the series)
function creativeCoord(set, index = null) {
  if (index == null || set.ids.length < 2) return `creative/${set.key}`;
  return `creative/${set.key}/${set.ids[index]}`;
}

// every creative series with the link to each of its pieces (drift lands on
// single pieces through this, so its links match the copy links). A series of
// one piece has no piece links, only its series.
export function creativePieces() {
  return creativeSets.map(set => ({
    series: set.series.id,
    pieces: set.ids.length > 1 ? set.ids.map((_, i) => creativeCoord(set, i)) : []
  }));
}

// each section knows how to open one of its pieces; unknown ids do nothing,
// so the reader is left in the section
const openPiece = {
  writing([id]) {
    if (!id) return;
    panelOf("writing")?.querySelector(".writing-feature-module")
      ?.dispatchEvent(new CustomEvent("writing:open", { detail: { id } }));
  },

  film([group, id]) {
    if (!group) return;
    const reel = panelOf("film")?.querySelector(".film-reel");
    const groupEl = reel?.querySelector(`[data-reel-group="${CSS.escape(group)}"]`);
    if (!groupEl) return;
    const detail = { group };
    if (id && groupEl.querySelector(`[data-reel-piece="${CSS.escape(id)}"]`)) detail.piece = id;
    else if (id && groupEl.querySelector(`[data-reel-card="${CSS.escape(id)}"]`)) detail.card = id;
    document.dispatchEvent(new CustomEvent("film:goto", { detail }));
  },

  systems([id]) {
    if (!id) return;
    panelOf("systems")?.querySelector(".systems-project-grid-module")
      ?.dispatchEvent(new CustomEvent("systems:open", { detail: { id } }));
  },

  creative(rest) {
    const found = findCreative(rest);
    if (!found) return;
    const panel = panelOf("creative");
    for (const moduleEl of panel?.querySelectorAll(".slideshow-module") ?? []) {
      const state = getSlideshowState(moduleEl.dataset.slideshowKey);
      const at = state?.series?.findIndex(s => s === found.set.series || (s?.id && s.id === found.set.series.id)) ?? -1;
      if (at < 0) continue;
      // pressing the tab for them, as before (the trail counts it as a pick)
      const tab = moduleEl.querySelector(`.slideshow-series-tab[data-series-index="${at}"]`);
      if (tab) tab.click();
      else switchSlideshowSeries(moduleEl, at);
      if (found.index != null) showCreativePiece(moduleEl, state, found.index);
      return;
    }
  }
};

// one piece of the open series: the slideshow turns to it, or in a series laid
// out as pages (the poems) the section glides down to that page
function showCreativePiece(moduleEl, state, index) {
  const series = getSeriesForState(state);
  if (!series?.slides?.[index]) return;
  if (series.layout !== "pages") {
    if (state.activeSlideIndex !== index) {
      state.activeSlideIndex = index;
      updateSlideshowUI(moduleEl);
    }
    return;
  }
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  // wait for the section to finish arriving, then travel down to the page
  setTimeout(() => {
    const page = moduleEl.querySelector(`.slideshow-page img[data-index="${index}"]`)?.closest(".slideshow-page");
    if (!page) return;
    if (index > 0) page.scrollIntoView({ block: "start", behavior: smooth });
    page.classList.remove("is-found");
    void page.offsetWidth;
    page.classList.add("is-found");
  }, 220);
}

export function travelTo(coord, via = "link") {
  // a guided route (#route/<name>), the hidden route builder (#route-builder)
  // or the hidden constellation viewer (#constellation)
  const raw = String(coord ?? "").replace(/^#?\/?/, "");
  // (#constellation, or #constellation/<path> to open straight on one sky)
  if (/^constellation(\/|$)/i.test(raw)) {
    const path = raw.replace(/^constellation\/?/i, "");
    document.dispatchEvent(new CustomEvent("kk:constellation", { detail: { path } }));
    return true;
  }
  if (/^route-builder\/?$/i.test(raw)) {
    document.dispatchEvent(new CustomEvent("kk:route-builder"));
    return true;
  }
  if (/^route\//i.test(raw)) {
    document.dispatchEvent(new CustomEvent("kk:route", { detail: { name: raw.split("/")[1] ?? "" } }));
    return true;
  }

  const place = parse(coord);
  if (!place) return false;   // not a place on the map: stay on the wheel
  document.dispatchEvent(new CustomEvent("kk:open-section", { detail: { section: place.section, via } }));
  const open = openPiece[place.section];
  if (open && place.rest.length) setTimeout(() => open(place.rest), WAIT_FOR_PANEL);
  return true;
}

// read a coordinate from the address, then put the address back to plain
function takeFromAddress() {
  const hash = location.hash;
  if (!hash || hash.length < 2) return null;
  history.replaceState(history.state, "", location.pathname + location.search);
  return hash.slice(1);
}

// ── Copy link ───────────────────────────────────────────────────────────────
// A small "copy link" sits on each writing piece, take, creative piece and
// systems project (at the right end of the title's line), and on each film
// write-up, film card and poem page. It copies
// kritiquekapital.com/#<coordinate>.

const linkFor = coord => SITE + "#" + coord.split("/").map(encodeURIComponent).join("/");

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const area = Object.assign(document.createElement("textarea"), { value: text });
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.append(area);
    area.select();
    const ok = document.execCommand?.("copy");
    area.remove();
    ok ? resolve() : reject(new Error("copy failed"));
  });
}

function copyButton(coord) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "kk-copy-link";
  button.dataset.kkCopy = coord;
  button.setAttribute("aria-label", "copy a link to this piece");
  button.textContent = "copy link";
  return button;
}

function place(container, coord, where = "append") {
  if (!container || !coord) return;
  const old = container.querySelector(":scope > .kk-copy-link");
  if (old?.dataset.kkCopy === coord) return;
  old?.remove();
  const button = copyButton(coord);
  where === "after" ? container.after(button) : container.append(button);
}

// the link at the right end of a title's own line, so it takes no space of its own
function onTitleLine(title, coord) {
  if (!title || !coord) return;
  let line = title.parentElement;
  if (!line.classList.contains("kk-title-line")) {
    line = document.createElement("div");
    line.className = "kk-title-line";
    title.replaceWith(line);
    line.append(title);
  }
  place(line, coord);
}

function decorate() {
  // writing: the open piece (its id is set on the stage when it renders)
  const stage = panelOf("writing")?.querySelector(".writing-stage-shell");
  const writingId = stage?.dataset.writingOpen;
  const inner = stage?.querySelector(".writing-meta-inner");
  const scroll = stage?.querySelector(".writing-body-scroll");
  const bodyTitle = scroll?.querySelector(".writing-body-title");
  if (writingId && inner && inner.dataset.kkFor !== writingId) {
    inner.dataset.kkFor = writingId;
    inner.querySelectorAll(".kk-copy-link, .kk-threads").forEach(old => old.remove());
    const fields = inner.querySelector(".writing-meta-fields");
    const put = node => (fields ? fields.after(node) : inner.append(node));
    const block = threadBlock(`writing/${writingId}`);
    if (block) put(block);
    if (!bodyTitle) put(copyButton(`writing/${writingId}`));
  }
  if (writingId) onTitleLine(bodyTitle, `writing/${writingId}`);
  // takes (marginalia, journals) each have their own place
  stage?.querySelectorAll(".take[id]").forEach(take => {
    if (take.dataset.kkFor === take.id) return;
    take.dataset.kkFor = take.id;
    const coord = `writing/${take.id}`;
    const title = take.querySelector(":scope > .take-title") ?? take.querySelector(":scope > .take-era");
    if (title) onTitleLine(title, coord);
    const block = threadBlock(coord);
    if (title && !block) return;
    const tools = document.createElement("div");
    tools.className = "kk-take-tools";
    if (!title) tools.append(copyButton(coord));
    if (block) tools.append(block);
    take.append(tools);
  });

  // film: each full write-up
  panelOf("film")?.querySelectorAll("[data-reel-group] [data-reel-piece]").forEach(piece => {
    const group = piece.closest("[data-reel-group]")?.dataset.reelGroup;
    const meta = piece.querySelector(".reel-meta");
    if (group && meta) place(meta, `film/${group}/${piece.dataset.reelPiece}`);
    if (group && !piece.querySelector(":scope > .kk-threads")) {
      const block = threadBlock(`film/${group}/${piece.dataset.reelPiece}`);
      if (block) piece.append(block);
    }
  });

  // film: small cards with a thread get a link in their foot
  panelOf("film")?.querySelectorAll("[data-reel-group] [data-reel-card]").forEach(card => {
    if (card.querySelector(".kk-thread")) return;
    const group = card.closest("[data-reel-group]")?.dataset.reelGroup;
    const links = threadsFrom(`film/${group}/${card.dataset.reelCard}`);
    if (!group || !links.length) return;
    let foot = card.querySelector(".reel-card-foot");
    if (!foot) {
      foot = document.createElement("div");
      foot.className = "reel-card-foot";
      card.append(foot);
    }
    card.classList.add("has-writing");
    // a card is small, so it uses the card's own wording
    links.forEach(link => foot.prepend(threadButton(
      { ...link, why: null, name: link.to.startsWith("writing/") ? "read my essay" : link.name },
      "reel-card-go"
    )));
  });

  // film: every small card gets its own link too, at the end of its text
  panelOf("film")?.querySelectorAll("[data-reel-group] [data-reel-card]").forEach(card => {
    const group = card.closest("[data-reel-group]")?.dataset.reelGroup;
    const body = card.querySelector(".reel-card-body");
    if (!group || !card.dataset.reelCard || !body) return;
    const coord = `film/${group}/${card.dataset.reelCard}`;
    if (body.querySelector(":scope > .kk-copy-link")?.dataset.kkCopy === coord) return;
    place(body, coord);
    body.querySelector(":scope > .kk-copy-link")?.classList.add("kk-copy-link--card");
  });

  // creative: the piece that's showing, on the direction box's title line,
  // with any threads under it. A series laid out as pages (the poems) hides
  // that box, so there each page carries its own link in its caption, and the
  // series' link sits at the end of the pages.
  const creative = panelOf("creative");
  creative?.querySelectorAll(".slideshow-module").forEach(moduleEl => {
    const key = moduleEl.dataset.slideshowKey;
    const state = getSlideshowState(key);
    const set = setOfSeries(getSeriesForState(state));
    if (!set) return;
    const pages = moduleEl.querySelector(".slideshow-pages");
    const direction = creative.querySelector(`.slide-description-module[data-linked-slideshow-key="${CSS.escape(key)}"] .module-inner`);

    if (pages) {
      direction?.querySelectorAll(".kk-copy-link, :scope > .kk-threads").forEach(old => old.remove());
      // the series, at the end of the pages
      const coord = creativeCoord(set);
      if (pages.querySelector(":scope > .kk-copy-link")?.dataset.kkCopy !== coord) {
        pages.querySelectorAll(":scope > .kk-copy-link").forEach(old => old.remove());
        const button = copyButton(coord);
        button.classList.add("kk-copy-link--creative");
        button.setAttribute("aria-label", "copy a link to this series");
        pages.append(button);
      }
      // and each page
      pages.querySelectorAll(".slideshow-page").forEach(page => {
        const index = Number(page.querySelector("img[data-index]")?.dataset.index);
        const caption = page.querySelector(".slideshow-page-caption");
        if (!caption || !Number.isInteger(index)) return;
        const pageCoord = creativeCoord(set, index);
        if (caption.querySelector(":scope > .kk-copy-link")?.dataset.kkCopy === pageCoord) return;
        caption.querySelectorAll(":scope > .kk-copy-link, :scope > .kk-threads").forEach(old => old.remove());
        const button = copyButton(pageCoord);
        button.classList.add("kk-copy-link--page");
        caption.append(button);
        const block = creativeThreads(set, index);
        if (block) caption.append(block);
      });
      return;
    }

    if (!direction) return;
    const index = state.activeSlideIndex ?? 0;
    const coord = creativeCoord(set, index);
    if (direction.querySelector(".kk-copy-link")?.dataset.kkCopy === coord) return;
    direction.querySelectorAll(".kk-copy-link, :scope > .kk-threads").forEach(old => old.remove());
    const heading = direction.querySelector(".module-title");
    if (heading) onTitleLine(heading, coord);
    else {
      const button = copyButton(coord);
      button.classList.add("kk-copy-link--creative");
      direction.append(button);
    }
    const block = creativeThreads(set, index);
    if (block) direction.append(block);
  });

  // systems: the open project page
  const detail = panelOf("systems")?.querySelector(".systems-detail-shell.is-active");
  const systemsId = detail?.dataset.systemsOpen;
  const title = detail?.querySelector(".systems-detail-title");
  if (title && systemsId) onTitleLine(title, `systems/${systemsId}`);
}

// ── Threads ─────────────────────────────────────────────────────────────────
// The pairs live in js/data/threads.js. Each end gets a link to the other.

function normalize(coord) {
  const place = parse(coord);
  if (!place) return "";
  if (place.section === "creative" && place.rest.length) {
    const found = findCreative(place.rest);
    if (found && !found.missing) return found.coord;
  }
  return [place.section, ...place.rest].join("/");
}

// two ways of writing the same place ("creative/poems" and
// "creative/poem-chompsky", say) count as one
export const samePlace = (a, b) => Boolean(normalize(a)) && normalize(a) === normalize(b);

// a readable name for any place, from the section data
const names = new Map();
(function indexNames() {
  const walkWriting = (list = []) => list.forEach(entry => {
    if (!entry || typeof entry !== "object") return;
    if (entry.id) names.set(`writing/${entry.id}`, entry.fullLabel ?? entry.title ?? entry.label ?? entry.works?.[0]?.work);
    walkWriting(entry.entries);
    (entry.groups ?? []).forEach(group => walkWriting(group.takes));
    walkWriting(entry.books);   // books on the shelf
  });
  (writingSection.modules ?? []).forEach(module => walkWriting(module.entries));

  (filmSection.modules ?? []).forEach(module => (module.groups ?? []).forEach(group => {
    (group.pieces ?? []).forEach(piece => names.set(`film/${group.id}/${piece.id}`, piece.title));
    (group.list ?? []).forEach(card => {
      const piece = card.piece ? (group.pieces ?? []).find(p => p.id === card.piece) : null;
      const title = card.title ?? piece?.title;
      if (card.slug && title) names.set(`film/${group.id}/${card.slug}`, title);
    });
  }));

  (systemsSection.modules ?? []).forEach(module => (module.entries ?? []).forEach(entry => {
    if (entry.id) names.set(`systems/${entry.id}`, entry.title);
  }));

  // creative: each series by its tab's words, and each piece by its title
  creativeSets.forEach(set => {
    names.set(creativeCoord(set), set.series.label ?? set.key);
    if (set.ids.length > 1) (set.series.slides ?? []).forEach((slide, i) =>
      names.set(creativeCoord(set, i), slide?.pieceTitle ?? set.ids[i].replace(/-/g, " ")));
  });
})();

// is this a real place? A section alone always is; a piece has to exist
export function placeExists(coord) {
  const place = parse(coord);
  if (!place) return false;
  if (!place.rest.length) return true;
  if (place.section === "creative") {
    const found = findCreative(place.rest);
    return Boolean(found && !found.missing);
  }
  if (place.section === "film" && place.rest.length === 1) {
    return (filmSection.modules ?? []).some(m => (m.groups ?? []).some(g => g.id === place.rest[0]));
  }
  return names.has(normalize(coord));
}

export { nameOfPlace as nameOf };
function nameOfPlace(coord) {
  const place = parse(coord);
  if (!place) return "";
  if (!place.rest.length) return place.section;
  return names.get(normalize(coord)) ?? place.rest[place.rest.length - 1].replace(/-/g, " ");
}

const nameOf = (coord, given) => given ?? names.get(normalize(coord)) ?? coord.split("/").pop().replace(/-/g, " ");

const SECTION_WORD = { writing: "in writing", film: "in film", systems: "in systems", creative: "in creative", music: "in music" };

// every link that should show at this place
function threadsFrom(coord) {
  const here = normalize(coord);
  const out = [];
  threads.forEach(t => {
    if (!t || t.inline) return;
    const a = normalize(t.a), b = normalize(t.b);
    if (a === here) out.push({ to: b, name: nameOf(b, t.bName), why: t.why });
    else if (b === here && !t.oneWay) out.push({ to: a, name: nameOf(a, t.aName), why: t.why });
  });
  return out;
}

function threadButton(link, extraClass = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `kk-thread ${extraClass}`.trim();
  button.dataset.kkTravel = link.to;
  const section = link.to.split("/")[0];
  button.innerHTML = `<span class="kk-thread-name"></span><span class="kk-thread-where"></span>`;
  button.querySelector(".kk-thread-name").textContent = link.name;
  button.querySelector(".kk-thread-where").textContent =
    [link.why, SECTION_WORD[section]].filter(Boolean).join(" · ");
  return button;
}

function threadBlock(coord) {
  const links = threadsFrom(coord);
  if (!links.length) return null;
  const block = document.createElement("div");
  block.className = "kk-threads";
  const label = document.createElement("p");
  label.className = "kk-threads-label";
  label.textContent = "threads";
  const row = document.createElement("div");
  row.className = "kk-threads-row";
  links.forEach(link => row.append(threadButton(link)));
  block.append(label, row);
  return block;
}

// a creative piece shows its own threads and its series' threads
function creativeThreads(set, index) {
  const seen = new Set();
  const links = [...threadsFrom(creativeCoord(set, index)), ...threadsFrom(creativeCoord(set))]
    .filter(link => !seen.has(normalize(link.to)) && seen.add(normalize(link.to)));
  if (!links.length) return null;
  const block = document.createElement("div");
  block.className = "kk-threads";
  const label = document.createElement("p");
  label.className = "kk-threads-label";
  label.textContent = "threads";
  const row = document.createElement("div");
  row.className = "kk-threads-row";
  links.forEach(link => row.append(threadButton(link)));
  block.append(label, row);
  return block;
}

function pieceAround(node) {
  const panel = node.closest(".section-panel");
  for (let at = node.parentElement; at && at !== panel; at = at.parentElement) {
    const coord = at.querySelector("[data-kk-copy]")?.dataset.kkCopy;
    if (coord) return coord;
  }
  return panel?.dataset.section ?? "";
}

function trackArrival(raw) {
  let to = String(raw ?? "").replace(/^\/?/, "");
  try { to = decodeURIComponent(to); } catch {}
  if (/^(constellation|route-builder)(\/|$)/i.test(to)) return;
  const route = /^route\//i.test(to);
  track("link_arrival", { to: to.slice(0, 200), known: route || placeExists(to) });
}

function bindCopy() {
  document.addEventListener("click", event => {
    const thread = event.target instanceof Element ? event.target.closest("[data-kk-travel]") : null;
    if (thread) {
      event.preventDefault();
      event.stopPropagation();
      // leave a step behind, so the back button returns to this section,
      // still scrolled to the same spot
      const here = thread.closest(".section-panel")?.dataset.section;
      const there = parse(thread.dataset.kkTravel)?.section;
      if (here && there && here !== there) history.pushState({ section: here }, "");
      const to = thread.dataset.kkTravel;
      if (here === "resume") {
        track("resume_work_open", { to, label: thread.textContent.trim() });
        travelTo(to, "resume");
      } else {
        track("thread_follow", { from: pieceAround(thread), to });
        travelTo(to, "thread");
      }
      return;
    }
    const button = event.target instanceof Element ? event.target.closest("[data-kk-copy]") : null;
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    copyText(linkFor(button.dataset.kkCopy))
      .then(() => {
        button.textContent = "copied";
        button.classList.add("is-copied");
        track("copy_link", { piece: button.dataset.kkCopy });
      })
      .catch(() => { button.textContent = "couldn't copy"; })
      .finally(() => setTimeout(() => { button.textContent = "copy link"; button.classList.remove("is-copied"); }, 1600));
  });
}

// ── Start ───────────────────────────────────────────────────────────────────

function init() {
  bindCopy();

  let pending = 0;
  const observer = new MutationObserver(() => {
    if (pending) return;
    pending = requestAnimationFrame(() => { pending = 0; decorate(); });
  });
  ["writing", "film", "systems", "creative"].forEach(section => {
    const panel = panelOf(section);
    // creative switches series by moving a class between tabs, so watch that too
    if (panel) observer.observe(panel, section === "creative"
      ? { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }
      : { childList: true, subtree: true });
  });
  decorate();

  document.addEventListener("kk:travel", event => travelTo(event.detail?.to, event.detail?.via));

  const first = takeFromAddress();
  if (first) {
    trackArrival(first);
    setTimeout(() => travelTo(first, "shared-link"), WAIT_FOR_WHEEL);
  }

  window.addEventListener("hashchange", () => {
    const coord = takeFromAddress();
    if (!coord) return;
    trackArrival(coord);
    travelTo(coord, "shared-link");
  });
}

init();
