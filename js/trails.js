// ── Trails: where a visitor has been ────────────────────────────────────────
// Each piece has a small tick on the wheel's outer edge, in its section's
// slice. Once a visitor opens a piece, its tick lights up in the season color,
// and a faint line joins the lit ticks in the order they were visited.
//
// The trail is kept only in the visitor's own browser (localStorage, like the
// season choice). Nothing is sent anywhere. "clear trail" by the season dots
// wipes it.
//
// Pieces: writing pieces, film write-ups (not the small cards, so the film
// slice stays readable), systems projects and creative series. Music sits
// behind construction tape and resume has no pieces, so they get no ticks.

import { writingSection }  from "./sections/writing-section.js";
import { filmSection }     from "./sections/film-section.js";
import { systemsSection }  from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";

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

function record(coord) {
  if (!coord || !known.has(coord) || trail.includes(coord)) return;
  trail.push(coord);
  save();
  draw();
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

  clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "trail-clear";
  clearButton.textContent = "clear trail";
  clearButton.setAttribute("aria-label", "clear the pieces you've opened from the wheel");
  clearButton.addEventListener("click", clear);
  document.body.append(clearButton);
}

function draw() {
  marks.forEach(({ tick }, coord) => tick.classList.toggle("is-lit", trail.includes(coord)));
  const points = trail.map(coord => marks.get(coord)).filter(Boolean);
  line?.setAttribute("points", points.length > 1 ? points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ") : "");
  if (clearButton) clearButton.hidden = trail.length === 0;
}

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
