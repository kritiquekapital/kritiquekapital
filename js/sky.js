// ── Sky: a trail drawn as a constellation ───────────────────────────────────
// Every piece on the site has a fixed place on a ring, the same place as its
// tick on the wheel's edge. Here the wheel itself is gone: the ring of ticks
// becomes a ring of faint stars in a night sky, the pieces a visitor opened
// burn bright, and lines join them in the order they were opened.
//
// This file never touches the page (no document, no window), so the same code
// draws the sky on the site (js/trails.js, #constellation) and in a script
// that runs on its own, like one that turns every recorded path into a
// picture automatically. Feed skySVG() a path and it hands back an SVG.
//
// Paths are short codes, one per stop, joined by dots (k3f9a.0qz1m). Each code
// comes from the piece's own coordinate, so adding, removing or reordering
// pieces never changes an old path. Renaming a piece's id breaks its code, the
// same way it breaks a share link.
//
// A new section needs one line in listPieces() and its slot in SLOTS.

import { writingSection }  from "./sections/writing-section.js";
import { filmSection }     from "./sections/film-section.js";
import { systemsSection }  from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";

// where each section sits on the wheel (index.html, data-slot), clockwise from
// the top right; music and resume have no pieces yet
export const SLOTS = { systems: 1, creative: 2, music: 3, resume: 4, film: 5, writing: 6 };

// ── every piece, in its section's order ─────────────────────────────────────

export const pieces = { writing: [], film: [], systems: [], creative: [] };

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

export const known = new Set(Object.values(pieces).flat());

// just the size of each list, sent along with each path for reference
export const VERSION = Object.keys(pieces).map(s => `${s[0]}${pieces[s].length}`).join(".");

export function codeOf(coord) {
  // FNV-1a, 32 bits, written in base 36 and kept to 5 characters
  let h = 0x811c9dc5;
  for (let i = 0; i < coord.length; i++) {
    h ^= coord.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).padStart(7, "0").slice(-5);
}

const byCode = new Map([...known].map(coord => [codeOf(coord), coord]));
export const coordOf = code => byCode.get(String(code).trim().toLowerCase()) ?? null;

// "k3f9a.0qz1m" (or spaces, commas, arrows) -> coordinates, and how many didn't match
export function readPath(text) {
  const codes = String(text ?? "").split(/[.\s,>/]+/).filter(Boolean);
  const path = codes.map(coordOf).filter(Boolean);
  return { path, missing: codes.length - path.length };
}

// ── where each piece sits ───────────────────────────────────────────────────
// Each slice spreads its pieces evenly across its 60 degrees: n pieces get n
// equal steps, with half a step at each end. The wheel's ticks use the same
// angles (js/trails.js), on a 0–100 square with the center at 50, 50.

export function angleOf(coord) {
  const section = String(coord).split("/")[0];
  const list = pieces[section];
  const i = list ? list.indexOf(coord) : -1;
  if (i < 0 || !SLOTS[section]) return null;
  return (-90 + 60 * (SLOTS[section] - 1) + 60 * (i + 0.5) / list.length) * Math.PI / 180;
}

export function pointOf(coord, r = 45.6) {
  const a = angleOf(coord);
  return a === null ? null : { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
}

// ── the sky ─────────────────────────────────────────────────────────────────

// a small seeded random, so the same path always gets the same sky
function seeded(text) {
  let s = 0x9e3779b9;
  for (let i = 0; i < text.length; i++) s = Math.imul(s ^ text.charCodeAt(i), 0x85ebca6b) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f = n => n.toFixed(2);

// skySVG(path, options)
//   path     a list of coordinates (readPath(text).path), in the order opened
//   accent   the season color as "r, g, b" (defaults to winter ice blue)
//   mode     "picture" (square, with a caption, for saving) or "page" (fills
//            the screen behind the viewer's own buttons; field stars twinkle)
//   date     the caption's date (defaults to today)
export function skySVG(path, { accent = "143, 214, 255", mode = "picture", date = new Date() } = {}) {
  const page = mode === "page";
  const list = (path ?? []).filter(c => known.has(c));
  const rand = seeded(list.map(codeOf).join(".") || "kk");

  // the page's sky reaches well past the ring, so it fills a wide or tall screen
  const [vx, vy, vw, vh] = page ? [-60, -60, 220, 220] : [-12, -12, 124, 132];
  const parts = [];

  // far-off stars, scattered at random but the same for the same path
  const fieldCount = page ? 420 : 170;
  for (let i = 0; i < fieldCount; i++) {
    const x = vx + rand() * vw, y = vy + rand() * vh;
    const big = rand();
    const r = 0.05 + big * big * big * 0.32;
    const o = 0.12 + rand() * 0.55;
    const twinkle = page && rand() < 0.18;
    parts.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r.toFixed(3)}" fill="#fff" opacity="${o.toFixed(2)}"${twinkle
      ? ` class="kk-sky-twinkle" style="animation-delay:-${(rand() * 6).toFixed(1)}s;animation-duration:${(3 + rand() * 4).toFixed(1)}s"`
      : ""}/>`);
  }

  // the ring: every piece on the site as a dim star, where its notch would be
  known.forEach(coord => {
    if (list.includes(coord)) return;
    const p = pointOf(coord);
    if (p) parts.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="0.2" fill="#dfe8ff" opacity="0.32"/>`);
  });

  // the constellation: lines first, in the order opened, then the bright stars
  const points = list.map(c => pointOf(c)).filter(Boolean);
  if (points.length > 1) {
    parts.push(`<polyline points="${points.map(p => `${f(p.x)},${f(p.y)}`).join(" ")}" fill="none" stroke="rgba(${accent},0.55)" stroke-width="0.2" stroke-linejoin="round" stroke-linecap="round"/>`);
  }
  points.forEach((p, i) => {
    const r = i === 0 ? 0.75 : 0.6;   // where the trail began burns a little bigger
    parts.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${r * 4}" fill="url(#kkGlow)"/>`);
    parts.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${r}" fill="#fff"/>`);
  });

  let caption = "";
  if (!page) {
    const day = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toLowerCase();
    const count = `${list.length} ${list.length === 1 ? "star" : "stars"}`;
    const font = `font-family="Archivo, Helvetica, Arial, sans-serif" font-size="2.5" letter-spacing="0.25" fill="rgba(245,247,251,0.5)"`;
    caption = `
  <text x="-6" y="114" ${font}>kritiquekapital.com</text>
  <text x="106" y="114" text-anchor="end" ${font}>${esc(count)} · ${esc(day)}</text>`;
  }

  const size = page ? "" : ` width="1240" height="1320"`;
  const fit = page ? ` preserveAspectRatio="xMidYMid slice"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}"${size}${fit} role="img" aria-label="${esc(`a constellation of ${list.length} stars`)}">
  <defs>
    <radialGradient id="kkNight" cx="50%" cy="45%" r="75%">
      <stop offset="0" stop-color="#0d1730"/>
      <stop offset="0.55" stop-color="#070b17"/>
      <stop offset="1" stop-color="#030409"/>
    </radialGradient>
    <radialGradient id="kkGlow">
      <stop offset="0" stop-color="rgb(${accent})" stop-opacity="0.75"/>
      <stop offset="0.35" stop-color="rgb(${accent})" stop-opacity="0.22"/>
      <stop offset="1" stop-color="rgb(${accent})" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#kkNight)"/>
  ${parts.join("\n  ")}${caption}
</svg>`;
}
