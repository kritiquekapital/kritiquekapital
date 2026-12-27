// ── Trails: where a visitor has been ────────────────────────────────────────
// Each piece has a small tick on the wheel's outer edge, in its section's
// slice. Once a visitor opens a piece, its tick lights up in the season color,
// and a faint line joins the lit ticks in the order they were visited.
//
// The trail is kept in the visitor's own browser (localStorage, like the
// season choice), and "clear trail" by the season dots wipes it. Each trail
// has its own random id, kept beside it in the browser and wiped with it, so
// the collector can tell one visitor's walk from another's even when they
// match. From the first stop on, the site records the trail for Cam, with its
// id and the season it was walked in, through the same Umami analytics as the
// rest of the site (event "constellation"), so it follows the site's
// analytics rules: kritiquekapital.com only, nothing for visitors with Do Not
// Track on or with Cam's quiet switch set.
//
// Cam's hidden sky page, kritiquekapital.com/#constellation, draws any
// recorded path as a constellation in a night sky and saves it as a picture
// (#constellation/<path> opens straight on one). The drawing itself lives in
// js/sky.js, which never touches the page, so a script can draw the same sky.
//
// Pieces: writing pieces, film write-ups (not the small cards, so the film
// slice stays readable), systems projects and creative series. Music sits
// behind construction tape and resume has no pieces, so they get no ticks.
//
// Adding pieces to a section needs nothing here: the lists come from the
// section data (js/sky.js), and each slice re-spaces its ticks. A new section
// (or music, once it opens) needs a line in listPieces() in js/sky.js and a
// case in shownPiece() below that says which piece is showing. Its ticks then
// appear in its slice on the wheel, and its stars in the sky.

import { creativeSection } from "./sections/creative-section.js";
import { track, analyticsAllowed } from "./analytics.js";
import { pieces, known, VERSION, codeOf, angleOf, readPath, skySVG } from "./sky.js";

// The .oConstellations collector (a Cloudflare Worker, see the .oConstellations
// repo's collector/worker.js). Each trail also goes there, so the weekly run can
// draw it. Leave it empty to send trails to Umami only.
const COLLECTOR = "https://floral-haze-1e6d.kritiquekapital.workers.dev/trail";

const KEY = "kkTrail";
const ID_KEY = "kkTrailId";
const LAST_KEY = "kkTrailLast";
const MAX = 200;
const SVG = "http://www.w3.org/2000/svg";

// creative series by the label on their tab
const seriesByLabel = new Map();
(creativeSection.modules ?? []).forEach(module => (module.series ?? []).forEach(series => {
  if (series.id && series.label) seriesByLabel.set(String(series.label).trim().toLowerCase(), series.id);
}));

// ── the trail itself ────────────────────────────────────────────────────────

function load() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list.filter(c => known.has(c)) : [];
  } catch { return []; }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(trail.slice(-MAX))); } catch { /* private mode: the trail lasts this visit */ }
}

let trail = load();

// The last piece picked, even one already on the trail (opening it again
// doesn't add it twice, but it is where the visitor was last). The phone home
// page offers "back to" it (js/home-trail.js).
let last = (() => {
  try { const saved = localStorage.getItem(LAST_KEY); return known.has(saved) ? saved : null; } catch { return null; }
})();
if (last && !trail.includes(last)) last = null;
if (!last) last = trail[trail.length - 1] ?? null;

// The trail's own id: random, tied to no one, kept with the trail and wiped by
// "clear trail". A walk is only ever replaced by a longer one with the same id.
const ID = /^[a-z0-9]{12}$/;
let trailId = null;

function newId() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
}

function idOf() {
  if (trailId) return trailId;
  try { const saved = localStorage.getItem(ID_KEY); if (saved && ID.test(saved)) trailId = saved; } catch { /* private mode */ }
  if (!trailId) {
    trailId = newId();
    try { localStorage.setItem(ID_KEY, trailId); } catch { /* private mode: the id lasts this visit */ }
  }
  return trailId;
}

// The season the walk was made in, by the time of year (the same rule as
// js/season.js). Sent with every update, so a walk ends up with the season it
// ended in.
function seasonNow(d = new Date()) {
  const m = d.getMonth();   // 0 = January
  if (m === 11 || m <= 1) return "winter";
  if (m <= 4) return "spring";
  if (m <= 7) return "summer";
  return "autumn";
}

const visit = Math.random().toString(36).slice(2, 10);   // groups one visit's updates
let reportTimer = 0;
let added = [];

function report() {
  clearTimeout(reportTimer);
  if (trail.length < 1) return;
  // wait a moment, so a quick run of opens sends one update, not several
  reportTimer = setTimeout(() => {
    const path = trail.map(codeOf).filter(Boolean).join(".");
    if (!path) return;
    const id = idOf(), season = seasonNow();
    track("constellation", { id, visit, stops: trail.length, path, season, v: VERSION, added: added.join(" ").slice(0, 450) });
    added = [];
    // same rules as the analytics (kritiquekapital.com only, Cam's quiet
    // switch), and nothing at all for visitors with Do Not Track on
    const dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1";
    if (COLLECTOR && analyticsAllowed() && !dnt) {
      fetch(COLLECTOR, {
        method: "POST",
        body: JSON.stringify({ id, visit, season, path: path.split(".").slice(-200).join(".") }),
        headers: { "Content-Type": "text/plain" },
        keepalive: true,
        credentials: "omit"
      }).catch(() => {});
    }
  }, 1500);
}

function record(coord) {
  if (!coord || !known.has(coord)) return;
  if (coord !== last) {
    last = coord;
    try { localStorage.setItem(LAST_KEY, coord); } catch { /* private mode */ }
  }
  if (trail.includes(coord)) { draw(); return; }
  trail.push(coord);
  added.push(coord);
  save();
  draw();
  report();
}

function clear() {
  clearTimeout(reportTimer);
  trail = [];
  added = [];
  last = null;
  trailId = null;   // the next walk gets a new id
  try { localStorage.removeItem(KEY); localStorage.removeItem(ID_KEY); localStorage.removeItem(LAST_KEY); } catch { /* nothing to remove */ }
  draw();
}

// ── drawing on the wheel ────────────────────────────────────────────────────

const svg = document.querySelector(".radial-svg");
const layer = svg ? document.createElementNS(SVG, "g") : null;
const marks = new Map();   // coord -> { tick, x, y }
let line = null;
let clearButton = null;
let tools = null;

const sliceOf = section => document.querySelector(`.slice-group[data-section="${section}"]`);

function build() {
  if (!svg || !layer) return;
  layer.setAttribute("class", "trail-layer");
  layer.setAttribute("aria-hidden", "true");

  line = document.createElementNS(SVG, "polyline");
  line.setAttribute("class", "trail-line");
  layer.append(line);

  // Each slice spreads its ticks evenly across its whole arc: n pieces get n
  // equal steps, with half a step at each end. Add or remove a piece in the
  // section data and the ticks re-space themselves.
  Object.entries(pieces).forEach(([section, list]) => {
    const slice = sliceOf(section);
    const slot = Number(slice?.dataset.slot ?? 0);
    if (!slot || !list.length) return;
    // the ticks live inside the slice, so they move and light up with it on hover
    const group = document.createElementNS(SVG, "g");
    group.setAttribute("class", "trail-ticks");
    group.setAttribute("aria-hidden", "true");
    slice.append(group);
    list.forEach(coord => {
      const angle = angleOf(coord);   // the same place as its star in the sky
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const tick = document.createElementNS(SVG, "line");
      tick.setAttribute("class", "trail-tick");
      tick.setAttribute("x1", (50 + 47 * cos).toFixed(3));
      tick.setAttribute("y1", (50 + 47 * sin).toFixed(3));
      tick.setAttribute("x2", (50 + 48.3 * cos).toFixed(3));
      tick.setAttribute("y2", (50 + 48.3 * sin).toFixed(3));
      group.append(tick);
      marks.set(coord, { tick, x: 50 + 45.6 * cos, y: 50 + 45.6 * sin });
    });
  });

  svg.append(layer);

  tools = document.createElement("div");
  tools.className = "trail-tools";

  clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "trail-clear";
  clearButton.textContent = "clear trail";
  clearButton.setAttribute("aria-label", "clear the pieces you've opened from the wheel");
  clearButton.addEventListener("click", () => {
    track("trail_clear", { stops: trail.length });
    clear();
  });

  tools.append(clearButton);
  document.body.append(tools);
}

function draw() {
  marks.forEach(({ tick }, coord) => tick.classList.toggle("is-lit", trail.includes(coord)));
  const points = trail.map(coord => marks.get(coord)).filter(Boolean);
  line?.setAttribute("points", points.length > 1 ? points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ") : "");
  if (tools) tools.hidden = trail.length === 0;
  // anything else that shows the trail (the phone home page) redraws from this
  document.dispatchEvent(new CustomEvent("kk:trail", { detail: { trail: trail.slice(), last } }));
}

// for anything that loads after this file and wants the trail as it is now
window.kkTrail = { now: () => ({ trail: trail.slice(), last }) };

// ── Cam's hidden sky page: kritiquekapital.com/#constellation ───────────────
// A full screen of night sky, not a box over the site. Paste a path from the
// "constellation" events in Umami (like k3f9a.0qz1m) and it's drawn as stars:
// the ring of every piece faint, the opened ones bright, joined in order.
// #constellation/k3f9a.0qz1m opens straight on that path.

const accentNow = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "143, 214, 255";

function download(href, name) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
}

function savePicture(path, stamp = new Date().toISOString().slice(0, 10)) {
  if (!path.length) return;
  const svgText = skySVG(path, { accent: accentNow() });
  const svgURL = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml" }));
  const img = new Image();
  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1240;
      canvas.height = 1320;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(blob => {
        if (!blob) { download(svgURL, `kk-constellation-${stamp}.svg`); return; }
        const pngURL = URL.createObjectURL(blob);
        download(pngURL, `kk-constellation-${stamp}.png`);
        setTimeout(() => { URL.revokeObjectURL(pngURL); URL.revokeObjectURL(svgURL); }, 4000);
      }, "image/png");
    } catch {
      download(svgURL, `kk-constellation-${stamp}.svg`);   // a picture as a vector instead
    }
  };
  img.onerror = () => download(svgURL, `kk-constellation-${stamp}.svg`);
  img.src = svgURL;
}

let sky = null;

function closeSky() {
  sky?.remove();
  sky = null;
  document.documentElement.classList.remove("is-sky-open");
}

function openSky(startPath = "") {
  if (sky) {
    if (startPath) { sky.querySelector(".kk-sky-input").value = startPath; sky.dispatchEvent(new Event("kk:redraw")); }
    return;
  }
  sky = document.createElement("section");
  sky.className = "kk-sky";
  sky.setAttribute("aria-label", "constellation");
  sky.innerHTML = `
    <div class="kk-sky-stage"></div>
    <p class="kk-sky-count" aria-live="polite"></p>
    <div class="kk-sky-bar">
      <input class="kk-sky-input" placeholder="paste a path" spellcheck="false" autocomplete="off" aria-label="constellation path">
      <button type="button" class="kk-sky-mine">my trail</button>
      <button type="button" class="kk-sky-save">save picture</button>
      <button type="button" class="kk-sky-close">close</button>
    </div>
    <p class="kk-sky-note" hidden></p>`;
  document.body.append(sky);
  document.documentElement.classList.add("is-sky-open");

  const input = sky.querySelector(".kk-sky-input");
  const note = sky.querySelector(".kk-sky-note");
  const stage = sky.querySelector(".kk-sky-stage");
  const count = sky.querySelector(".kk-sky-count");
  let path = [];

  const show = () => {
    const read = readPath(input.value);
    path = read.path;
    note.hidden = !read.missing;
    note.textContent = read.missing ? `${read.missing} of these stops don't match a piece on the site now, most likely a piece that was renamed or taken down.` : "";
    stage.innerHTML = skySVG(path, { accent: accentNow(), mode: "page" });
    count.textContent = path.length ? `${path.length} ${path.length === 1 ? "star" : "stars"}` : "";
  };

  input.value = startPath;
  input.addEventListener("input", show);
  sky.addEventListener("kk:redraw", show);
  sky.querySelector(".kk-sky-mine").addEventListener("click", () => {
    input.value = trail.map(codeOf).filter(Boolean).join(".");
    show();
  });
  sky.querySelector(".kk-sky-save").addEventListener("click", () => savePicture(path));
  sky.querySelector(".kk-sky-close").addEventListener("click", closeSky);
  show();
}

document.addEventListener("kk:constellation", event => openSky(event.detail?.path ?? ""));

// Escape closes the sky first, before the site's own Escape (go home) runs
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !sky) return;
  event.stopImmediatePropagation();
  closeSky();
}, true);

// ── noticing what's opened ──────────────────────────────────────────────────
// Only what a visitor chose goes on the trail.
//   - A piece they picked counts right away: a tab, a project card, a film's
//     year or poster, or anything that travels there (a link, a thread, drift,
//     a route, the bookshelf).
//   - The piece a section happens to open on (the first essay, the first
//     creative series, the first film) counts only once they scroll in it or
//     press something in it.
//   - A film write-up reached by scrolling counts after about 3 seconds on
//     screen. Films the reel scrolls past on its own, on the way to a picked
//     one, never count.
//   - Nothing counts while the site is traveling (the camera moving to a
//     section, or the reel scrolling to a film).

const panelOf = section => document.querySelector(`.section-panel[data-section="${section}"]`);
const isOpen = section => panelOf(section)?.classList.contains("is-active");

function shownPiece(section) {
  const panel = panelOf(section);
  if (!panel) return null;
  if (section === "writing") {
    const id = panel.querySelector(".writing-stage-shell")?.dataset.writingOpen;
    return id ? `writing/${id}` : null;
  }
  if (section === "systems") {
    const detail = panel.querySelector(".systems-detail-shell.is-active");
    return detail?.dataset.systemsOpen ? `systems/${detail.dataset.systemsOpen}` : null;
  }
  if (section === "creative") {
    const label = panel.querySelector(".slideshow-series-tab.is-active")?.textContent?.trim().toLowerCase();
    const id = label ? seriesByLabel.get(label) : null;
    return id ? `creative/${id}` : null;
  }
  return null;
}

// traveling: the camera takes 760ms to reach a section; the reel's own
// scroll to a film runs until it settles
const CAMERA = 900;
const FILM_DWELL = 3000;
const PICK_WINDOW = 4000;   // a pick waits this long for its piece to show
const INPUT_WINDOW = 1500;  // a change this soon after a press in the section was the press's doing
let travelUntil = 0;
const traveling = () => Date.now() < travelUntil;
const travelFor = ms => { travelUntil = Math.max(travelUntil, Date.now() + ms); };

// the part of each section that is the piece itself (not its tabs)
function inPiece(section, target) {
  if (section === "writing") return Boolean(target.closest(".writing-stage-shell"));
  if (section === "creative") return Boolean(target.closest(".panel-content")) && !target.closest(".slideshow-heading");
  return false;
}

const picks = {};       // section -> { matches(piece), at }
const lastPress = {};   // section -> time of the visitor's last press inside it
const lastShown = {};   // section -> the piece showing at the last look

function pick(section, matches) {
  picks[section] = { matches, at: Date.now() };
  // the piece may already be showing, so nothing changes to say so
  [60, 450, 1100].forEach(ms => setTimeout(() => check(section), ms));
}

function check(section) {
  if (!isOpen(section)) { lastShown[section] = null; return; }
  const piece = shownPiece(section);
  if (!piece) return;
  const now = Date.now();
  const picked = picks[section];
  const fresh = picked && now - picked.at < PICK_WINDOW && picked.matches(piece);
  const changed = piece !== lastShown[section];
  lastShown[section] = piece;
  if (fresh) {
    picks[section] = null;
    record(piece);
    return;
  }
  if (!changed) return;
  // systems only shows a project once one is picked
  if (section === "systems" || now - (lastPress[section] ?? 0) < INPUT_WINDOW) record(piece);
  // otherwise it's the piece the section opened on: it waits to be looked at
}

// the visitor themselves pressing, scrolling or typing
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

function visitorInput(event) {
  if (!event.isTrusted) return;
  const target = event.target instanceof Element ? event.target : null;
  const panel = target?.closest(".section-panel.is-active");
  let section = panel?.dataset.section;
  // keys with nothing focused scroll whatever section is open
  if (!section && event.type === "keydown" && SCROLL_KEYS.has(event.key)) {
    section = ["film", "writing", "creative"].find(isOpen);
  }
  if (!section) return;
  const press = event.type === "pointerdown" || event.type === "keydown";
  if (press) lastPress[section] = Date.now();
  if (traveling()) return;

  if (section === "film") {
    // scrolling: a wheel, a swipe, a key, or grabbing the reel's scrollbar
    if (!press || event.type === "keydown" || target?.classList.contains("reel-scroll")) {
      filmScrolled = true;
      filmLook();
    }
    // pressing something in a write-up counts it
    const piece = event.type === "pointerdown" ? target.closest("[data-reel-group] [data-reel-piece]") : null;
    const group = piece?.closest("[data-reel-group]")?.dataset.reelGroup;
    if (group) record(`film/${group}/${piece.dataset.reelPiece}`);
    return;
  }
  if ((section === "writing" || section === "creative") && target && inPiece(section, target)) {
    record(shownPiece(section));
  }
}

// a scroll inside the open piece (an essay's own scroller, say) counts too;
// scrolls the site makes itself happen while it's traveling or right after a pick
function pieceScrolled(event) {
  const target = event.target instanceof Element ? event.target : null;
  const section = target?.closest(".section-panel.is-active")?.dataset.section;
  if (!section || traveling()) return;
  if (section === "writing" && target.closest(".writing-stage-shell")) record(shownPiece("writing"));
}

// ── film: picks, and write-ups reached by scrolling ─────────────────────────

let filmScrolled = false;           // has the visitor scrolled since the last travel?
const filmSeen = new Map();         // piece element -> on screen enough?
const filmTimers = new Map();       // piece element -> dwell timer

function filmCoord(piece) {
  const group = piece.closest("[data-reel-group]")?.dataset.reelGroup;
  return group ? `film/${group}/${piece.dataset.reelPiece}` : null;
}

function filmTravel(ms = CAMERA) {
  travelFor(ms);
  filmScrolled = false;
  filmTimers.forEach(clearTimeout);
  filmTimers.clear();
}

// start (or stop) the 3-second clock on each write-up
function filmLook() {
  filmSeen.forEach((enough, piece) => {
    const ok = enough && filmScrolled && !traveling() && isOpen("film");
    if (ok && !filmTimers.has(piece)) {
      filmTimers.set(piece, setTimeout(() => {
        filmTimers.delete(piece);
        if (filmSeen.get(piece) && filmScrolled && !traveling() && isOpen("film")) record(filmCoord(piece));
      }, FILM_DWELL));
    } else if (!ok && filmTimers.has(piece)) {
      clearTimeout(filmTimers.get(piece));
      filmTimers.delete(piece);
    }
  });
}

function watchFilm() {
  const filmPanel = panelOf("film");
  if (!filmPanel) return;

  // a write-up is on screen enough once it fills at least half the screen (or
  // most of it shows, for a short one). The viewport is the root, so this
  // works whether the reel or the page is the thing that scrolls.
  if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const enough = entry.isIntersecting &&
          (entry.intersectionRatio >= 0.6 || entry.intersectionRect.height >= window.innerHeight * 0.5);
        filmSeen.set(entry.target, enough);
      });
      filmLook();
    }, { threshold: [0, 0.2, 0.4, 0.6, 0.8] });
    filmPanel.querySelectorAll("[data-reel-group] [data-reel-piece]").forEach(piece => seen.observe(piece));
  }

  // picks inside the reel: a year on the timeline, or a link to a film
  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target?.closest(".film-reel")) return;
    const tick = target.closest("[data-reel-jump]");
    const go = target.closest("[data-reel-goto]");
    const chip = target.closest("[data-reel-chip]");
    if (!tick && !go && !chip) return;
    filmTravel(1200);
    if (tick) {
      const piece = filmPanel.querySelector(`[data-reel-group]:not([hidden]) [data-reel-piece="${CSS.escape(tick.dataset.reelJump)}"]`);
      if (piece) record(filmCoord(piece));
    } else if (go?.dataset.reelGotoPiece) {
      record(`film/${go.dataset.reelGoto}/${go.dataset.reelGotoPiece}`);
    }
  }, true);

  // a link, thread or drift sending someone to a film
  document.addEventListener("film:goto", event => {
    const { group = "world-cinema", piece } = event.detail ?? {};
    filmTravel(1200);
    if (piece) record(`film/${group}/${piece}`);
  }, true);

  // the reel's own smooth scroll: still traveling until it settles
  document.addEventListener("scroll", event => {
    const scroller = event.target instanceof Element ? event.target : null;
    if (!scroller?.classList?.contains("reel-scroll")) return;
    if (traveling()) travelFor(250);
    else filmLook();
  }, true);
}

function watch() {
  ["writing", "systems", "creative"].forEach(section => {
    const panel = panelOf(section);
    if (!panel) return;
    new MutationObserver(() => check(section)).observe(panel, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "data-writing-open", "data-systems-open"]
    });
  });

  // the camera moving to a section
  const wasOpen = new Map();
  document.querySelectorAll(".section-panel[data-section]").forEach(panel => {
    wasOpen.set(panel, panel.classList.contains("is-active"));
    new MutationObserver(() => {
      const open = panel.classList.contains("is-active");
      if (open && !wasOpen.get(panel)) {
        if (panel.dataset.section === "film") filmTravel(CAMERA); else travelFor(CAMERA);
        setTimeout(filmLook, CAMERA + 50);
      }
      wasOpen.set(panel, open);
    }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  });

  // picks that travel: links, threads, drift, routes, the bookshelf, and a
  // film's "read my essay". These events don't bubble, so listen on the way down.
  // A take or a book opens the essay that holds it, so that essay counts.
  document.addEventListener("writing:open", event => {
    const id = String(event.detail?.id ?? "");
    if (!id) return;
    pick("writing", piece => piece === `writing/${id}` ||
      Boolean(panelOf("writing")?.querySelector(`.writing-stage-shell [id="${CSS.escape(id)}"]`)));
  }, true);
  document.addEventListener("systems:open", event => {
    const id = String(event.detail?.id ?? "");
    if (id) pick("systems", piece => piece === `systems/${id}`);
  }, true);
  // a creative series tab, pressed or pressed for them by a link
  document.addEventListener("click", event => {
    const tab = event.target instanceof Element ? event.target.closest(".slideshow-series-tab") : null;
    if (!tab || !panelOf("creative")?.contains(tab)) return;
    const id = seriesByLabel.get(tab.textContent.trim().toLowerCase());
    if (id) pick("creative", piece => piece === `creative/${id}`);
  }, true);

  ["pointerdown", "keydown", "wheel", "touchmove"].forEach(type =>
    document.addEventListener(type, visitorInput, { capture: true, passive: true }));
  document.addEventListener("scroll", pieceScrolled, { capture: true, passive: true });

  watchFilm();
}

build();
draw();
watch();
