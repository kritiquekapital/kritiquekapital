// ── Trails: where a visitor has been ────────────────────────────────────────
// Each piece has a small tick on the wheel's outer edge, in its section's
// slice. Once a visitor opens a piece, its tick lights up in the season color,
// and a faint line joins the lit ticks in the order they were visited.
//
// The trail is kept in the visitor's own browser (localStorage, like the
// season choice), and "clear trail" by the season dots wipes it. Once a trail
// has at least two stops, the site records it for Cam through the same Umami
// analytics as the rest of the site (event "constellation"), so it follows
// the site's analytics rules: kritiquekapital.com only, nothing for visitors
// with Do Not Track on or with Cam's quiet switch set.
//
// Cam's hidden viewer, kritiquekapital.com/#constellation, redraws any
// recorded path as the wheel looks on a desktop and saves it as a picture.
//
// Pieces: writing pieces, film write-ups (not the small cards, so the film
// slice stays readable), systems projects and creative series. Music sits
// behind construction tape and resume has no pieces, so they get no ticks.
//
// Adding pieces to a section needs nothing here: the lists below come from the
// section data, and each slice re-spaces its ticks. A new section (or music,
// once it opens) needs two small things below: a line in listPieces() that
// lists its pieces as coordinates, and a case in shownPiece() that says which
// piece is showing. Its ticks then appear in its slice on the wheel.

import { writingSection }  from "./sections/writing-section.js";
import { filmSection }     from "./sections/film-section.js";
import { systemsSection }  from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";
import { track }           from "./analytics.js";

const KEY = "kkTrail";
const MAX = 200;
const SVG = "http://www.w3.org/2000/svg";

// ── every piece, in its section's order ─────────────────────────────────────

const pieces = { writing: [], film: [], systems: [], creative: [] };

(function listPieces() {
  const walk = list => (list ?? []).forEach(entry => {
    if (!entry) return;
    if (entry.id) pieces.writing.push(`writing/${entry.id}`);
    walk(entry.entries);
  });
  (writingSection.modules ?? []).forEach(module => walk(module.entries));

  (filmSection.modules ?? []).forEach(module => (module.groups ?? []).forEach(group =>
    (group.pieces ?? []).forEach(piece => pieces.film.push(`film/${group.id}/${piece.id}`))));

  (systemsSection.modules ?? []).forEach(module => (module.entries ?? []).forEach(entry => {
    if (entry.id) pieces.systems.push(`systems/${entry.id}`);
  }));

  (creativeSection.modules ?? []).forEach(module => (module.series ?? []).forEach(series => {
    if (series.id) pieces.creative.push(`creative/${series.id}`);
  }));
})();

const known = new Set(Object.values(pieces).flat());

// A recorded path is a short code per stop, like "k3f9a.0qz1m". Each code is
// worked out from the piece's own coordinate (writing/<id>, film/<group>/<id>
// ...), not from its place in a list, so adding, removing or reordering pieces
// never changes an old path. Only renaming a piece's id breaks its code, the
// same way it breaks a share link. VERSION is just the size of each list, for
// reference.
const VERSION = Object.keys(pieces).map(s => `${s[0]}${pieces[s].length}`).join(".");

function codeOf(coord) {
  // FNV-1a, 32 bits, written in base 36 and kept to 5 characters
  let h = 0x811c9dc5;
  for (let i = 0; i < coord.length; i++) {
    h ^= coord.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).padStart(7, "0").slice(-5);
}

const byCode = new Map([...known].map(coord => [codeOf(coord), coord]));
const coordOf = code => byCode.get(String(code).trim().toLowerCase()) ?? null;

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

const visit = Math.random().toString(36).slice(2, 10);   // groups one visit's updates
let reportTimer = 0;

function report() {
  clearTimeout(reportTimer);
  if (trail.length < 2) return;
  // wait a moment, so a quick run of opens sends one update, not several
  reportTimer = setTimeout(() => {
    track("constellation", {
      visit,
      stops: trail.length,
      path: trail.map(codeOf).filter(Boolean).join("."),
      v: VERSION
    });
  }, 1500);
}

function record(coord) {
  if (!coord || !known.has(coord) || trail.includes(coord)) return;
  trail.push(coord);
  save();
  draw();
  report();
}

function clear() {
  trail = [];
  try { localStorage.removeItem(KEY); } catch { /* nothing to remove */ }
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
    const start = -90 + 60 * (slot - 1);
    // the ticks live inside the slice, so they move and light up with it on hover
    const group = document.createElementNS(SVG, "g");
    group.setAttribute("class", "trail-ticks");
    group.setAttribute("aria-hidden", "true");
    slice.append(group);
    list.forEach((coord, i) => {
      const angle = (start + 60 * (i + 0.5) / list.length) * Math.PI / 180;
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
  clearButton.addEventListener("click", clear);

  tools.append(clearButton);
  document.body.append(tools);
}

function draw() {
  marks.forEach(({ tick }, coord) => tick.classList.toggle("is-lit", trail.includes(coord)));
  const points = trail.map(coord => marks.get(coord)).filter(Boolean);
  line?.setAttribute("points", points.length > 1 ? points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ") : "");
  if (tools) tools.hidden = trail.length === 0;
}

// ── saving the constellation ────────────────────────────────────────────────
// A picture of the wheel as it looks on a desktop, whatever screen it's saved
// from: the six slices and their names, every tick, the lit ones in the season
// color, and the line in the order of the visit. It's drawn fresh from the
// wheel's own shapes, so it comes out the same on a phone.

const LABEL_R = 37;

function constellationSVG(trail) {
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "143, 214, 255";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const parts = [];

  document.querySelectorAll(".radial-svg .slice-group").forEach(slice => {
    const d = slice.querySelector(".slice-path")?.getAttribute("d");
    if (d) parts.push(`<path d="${esc(d)}" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" stroke-width="0.2"/>`);
    const slot = Number(slice.dataset.slot ?? 0);
    const section = slice.dataset.section ?? "";
    if (slot && section) {
      const a = (-60 + 60 * (slot - 1)) * Math.PI / 180;   // the middle of the slice
      const x = 50 + LABEL_R * Math.cos(a), y = 50 + LABEL_R * Math.sin(a);
      parts.push(`<text x="${x.toFixed(2)}" y="${(y + 1.1).toFixed(2)}" text-anchor="middle" font-size="3.1" letter-spacing="0.15" fill="rgba(245,247,251,0.72)" font-family="Archivo, Helvetica, Arial, sans-serif">${esc(section)}</text>`);
    }
  });

  marks.forEach(({ tick }, coord) => {
    const lit = trail.includes(coord);
    const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map(k => tick.getAttribute(k));
    parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-linecap="round" ${lit
      ? `stroke="rgb(${accent})" stroke-width="0.45"`
      : `stroke="rgba(245,247,251,0.18)" stroke-width="0.28"`}/>`);
  });

  const points = trail.map(coord => marks.get(coord)).filter(Boolean);
  if (points.length > 1) {
    parts.push(`<polyline points="${points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ")}" fill="none" stroke="rgba(${accent},0.55)" stroke-width="0.25" stroke-linejoin="round" stroke-linecap="round"/>`);
  }
  points.forEach(p => parts.push(`<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="0.45" fill="rgb(${accent})"/>`));

  const date = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toLowerCase();
  const count = `${trail.length} ${trail.length === 1 ? "piece" : "pieces"}`;

  return `<svg xmlns="${SVG}" viewBox="-8 -8 116 124" width="1160" height="1240">
  <rect x="-8" y="-8" width="116" height="124" fill="#0c0d11"/>
  <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.2"/>
  ${parts.join("\n  ")}
  <circle cx="50" cy="50" r="24.5" fill="#0c0d11" stroke="rgba(${accent},0.25)" stroke-width="0.2"/>
  <text x="50" y="51.4" text-anchor="middle" font-size="4" font-weight="600" fill="rgb(${accent})" font-family="Archivo, Helvetica, Arial, sans-serif">[kk]_</text>
  <text x="-2" y="110.5" font-size="2.6" letter-spacing="0.2" fill="rgba(245,247,251,0.6)" font-family="Archivo, Helvetica, Arial, sans-serif">kritiquekapital.com</text>
  <text x="102" y="110.5" text-anchor="end" font-size="2.6" letter-spacing="0.2" fill="rgba(245,247,251,0.6)" font-family="Archivo, Helvetica, Arial, sans-serif">${esc(count)} · ${esc(date)}</text>
</svg>`;
}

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
  const svgText = constellationSVG(path);
  const svgURL = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml" }));
  const img = new Image();
  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1160;
      canvas.height = 1240;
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

// ── Cam's hidden viewer: kritiquekapital.com/#constellation ─────────────────
// Paste a path from the "constellation" events in Umami (like k3f9a.0qz1m) to
// see it as the wheel looks on a desktop, then save it as a picture.

let viewer = null;

function openViewer() {
  if (viewer) return;
  viewer = document.createElement("aside");
  viewer.className = "kk-constellation-viewer";
  viewer.setAttribute("aria-label", "constellation viewer");
  viewer.innerHTML = `
    <div class="kk-cv-top">
      <p class="kk-cv-heading">constellation viewer</p>
      <button type="button" class="kk-cv-close">close</button>
    </div>
    <p class="kk-cv-help">Paste a path from a "constellation" event, like k3f9a.0qz1m.</p>
    <input class="kk-cv-input" placeholder="path" spellcheck="false">
    <p class="kk-cv-note" hidden></p>
    <div class="kk-cv-preview"></div>
    <div class="kk-cv-actions">
      <button type="button" class="kk-cv-mine">show my own trail</button>
      <button type="button" class="kk-cv-save">save picture</button>
    </div>`;
  document.body.append(viewer);

  const input = viewer.querySelector(".kk-cv-input");
  const note = viewer.querySelector(".kk-cv-note");
  const preview = viewer.querySelector(".kk-cv-preview");
  let path = [];

  const show = () => {
    const codes = input.value.split(/[.\s,>]+/).filter(Boolean);
    path = codes.map(coordOf).filter(Boolean);
    const missing = codes.length - path.length;
    note.hidden = !missing;
    note.textContent = missing ? `${missing} of these stops don't match a piece on the site now, most likely a piece that was renamed or taken down.` : "";
    preview.innerHTML = path.length ? constellationSVG(path) : "";
  };

  input.addEventListener("input", show);
  viewer.querySelector(".kk-cv-mine").addEventListener("click", () => {
    input.value = trail.map(codeOf).filter(Boolean).join(".");
    show();
  });
  viewer.querySelector(".kk-cv-save").addEventListener("click", () => savePicture(path));
  viewer.querySelector(".kk-cv-close").addEventListener("click", () => { viewer.remove(); viewer = null; });
}

document.addEventListener("kk:constellation", openViewer);

// ── noticing what's opened ──────────────────────────────────────────────────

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

function watch() {
  ["writing", "systems", "creative"].forEach(section => {
    const panel = panelOf(section);
    if (!panel) return;
    const check = () => { if (isOpen(section)) record(shownPiece(section)); };
    new MutationObserver(check).observe(panel, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "data-writing-open", "data-systems-open"]
    });
  });

  // film: a write-up counts once it has filled at least half the screen (or
  // most of it has been seen, for a short one). The viewport is the root, so
  // this works whether the reel or the page is the thing that scrolls.
  const filmPanel = panelOf("film");
  if (filmPanel && "IntersectionObserver" in window) {
    const seen = new IntersectionObserver(entries => {
      if (!isOpen("film")) return;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const enough = entry.intersectionRatio >= 0.6 || entry.intersectionRect.height >= window.innerHeight * 0.5;
        if (!enough) return;
        const piece = entry.target;
        const group = piece.closest("[data-reel-group]")?.dataset.reelGroup;
        if (group) record(`film/${group}/${piece.dataset.reelPiece}`);
      });
    }, { threshold: [0.2, 0.4, 0.6, 0.8] });
    filmPanel.querySelectorAll("[data-reel-group] [data-reel-piece]").forEach(piece => seen.observe(piece));
  }
}

build();
draw();
watch();
