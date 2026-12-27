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
// The same walk can be drawn four ways, one per season (trailSVG, below):
// winter sky, autumn leaves, spring grow and summer fireflies. In all four, which
// piece it is sets the angle, and when it was opened in the walk sets how far
// from the center it sits, so no two walks draw alike. Two pieces opened back
// to back that are a pair in js/data/threads.js are a connection, and each
// season lights it up in its own way.
//
// A new section needs one line in listPieces() and its slot in SLOTS.

import { writingSection }  from "./sections/writing-section.js";
import { filmSection }     from "./sections/film-section.js";
import { systemsSection }  from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";
import { threads }         from "./data/threads.js";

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

// ── the four seasons ────────────────────────────────────────────────────────
// The season drawings spread every piece evenly around the whole circle, in
// the wheel's order (systems, creative, film, writing), instead of bunching
// them into their slices the way the wheel's ticks do. Angles here are in
// degrees, 0 at the top, going clockwise.

export const SEASON_ORDER = ["winter", "autumn", "spring", "summer"];

export const SEASONS = {
  winter: { look: "sky",       hex: "#8fd6ff", rgb: "143, 214, 255" },
  autumn: { look: "leaves",    hex: "#efc488", rgb: "239, 196, 136" },
  spring: { look: "grow",      hex: "#8edfc0", rgb: "142, 223, 192" },
  summer: { look: "fireflies", hex: "#fcb3cf", rgb: "252, 179, 207" },
};

const RING = Object.keys(SLOTS).sort((a, b) => SLOTS[a] - SLOTS[b]).flatMap(s => pieces[s] ?? []);
const ringIndex = new Map(RING.map((coord, i) => [coord, i]));

export function spreadAngleOf(coord) {
  const i = ringIndex.get(coord);
  return i === undefined ? null : 360 * (i + 0.5) / RING.length;
}

// a season from its name, or from its color ("143, 214, 255"); winter otherwise
export function seasonFrom(value) {
  if (SEASONS[value]) return value;
  const rgb = String(value ?? "").replace(/\s+/g, "");
  return Object.keys(SEASONS).find(s => SEASONS[s].rgb.replace(/\s+/g, "") === rgb) ?? "winter";
}

// The whole circle folded into two fans, one above and one below, each `half`
// degrees either side of straight up or down. Pieces keep their order.
export function fanned(a, half) {
  if (a < 90) return a * half / 90;
  if (a < 270) return 180 + (a - 180) * half / 90;
  return 360 - (360 - a) * half / 90;
}

// ── connections ─────────────────────────────────────────────────────────────
// A thread can name a single creative piece while the trail keeps its set
// (creative/<set>), so a coordinate also matches anything inside it.

const within = (coord, other) => coord === other || other.startsWith(coord + "/") || coord.startsWith(other + "/");

export function isPair(a, b) {
  if (!a || !b || a === b) return false;
  return threads.some(t => (within(a, t.a) && within(b, t.b)) || (within(a, t.b) && within(b, t.a)));
}

// the stops (1 to n-1) where the piece before and this one are a pair
export function connectionsIn(path) {
  const found = [];
  for (let i = 1; i < (path ?? []).length; i++) if (isPair(path[i - 1], path[i])) found.push(i);
  return found;
}

// ── a small seeded random, so the same walk always gets the same picture ────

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
const g = n => String(Math.round(n * 100) / 100);   // short numbers for long paths

// ── drawing one walk in one season ──────────────────────────────────────────
// Every size below is in "sketch units": the drawing is laid out on a circle
// 262 units across from the center to the outer edge (Cam's season sketch),
// then fitted between `inner` and `outer`. With inner at 0 it fills a disc;
// with inner at the wheel's edge it grows around the wheel instead.

function stage({ cx = 50, cy = 50, inner = 0, outer = 46, unit } = {}) {
  const span = outer - inner;
  const u = unit ?? outer / 262;                 // how big a line or dot is
  const rad = R => inner + (R / 262) * span;     // sketch distance -> real distance
  const pt = (a, R) => {
    const t = (a - 90) * Math.PI / 180, r = rad(R);
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  };
  return { cx, cy, inner, outer, u, rad, pt };
}

const line = (pts, color, op, w) =>
  `<polyline fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="${color}" stroke-opacity="${op}" stroke-width="${g(w)}" points="${pts.map(([x, y]) => `${g(x)},${g(y)}`).join(" ")}"/>`;

const dot = ([x, y], r, color, halo = true, extra = "") =>
  (halo ? `<circle cx="${g(x)}" cy="${g(y)}" r="${g(r * 2.5)}" fill="${color}" fill-opacity="0.14"/>` : "")
  + `<circle cx="${g(x)}" cy="${g(y)}" r="${g(r)}" fill="${color}"${extra}/>`;

// the shorter way round from angle a to angle b, as a signed step
const turn = (a, b) => ((b - a + 540) % 360) - 180;

// when a piece was opened, as 0 (first) to 1 (last); a walk of one sits halfway
const when = (i, n) => n === 1 ? 0.5 : i / (n - 1);

// a line that travels round the circle from (a, R1) to (a + d, R2), so it
// curves around the middle instead of cutting across it
function arc(S, a, R1, d, R2) {
  const steps = Math.max(2, Math.ceil(Math.abs(d) / 3));
  const pts = [];
  for (let j = 0; j <= steps; j++) { const t = j / steps; pts.push(S.pt(a + d * t, R1 + (R2 - R1) * t)); }
  return pts;
}

// a straight line between two stars, unless it would cut across the middle;
// then it curves round instead
function link(S, a1, R1, a2, R2, straight = false) {
  const d = turn(a1, a2);
  const [x1, y1] = S.pt(a1, R1), [x2, y2] = S.pt(a2, R2);
  const dx = x2 - x1, dy = y2 - y1, len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((S.cx - x1) * dx + (S.cy - y1) * dy) / len2));
  const gap = Math.hypot(x1 + dx * t - S.cx, y1 + dy * t - S.cy);
  return straight || gap >= S.rad(118) ? [[x1, y1], [x2, y2]] : arc(S, a1, R1, d, R2);
}

// Winter, sky: every piece is a faint star on the ring; the walk's stars sit
// inside it, further out the later they were opened, joined in order.
function winter(S, P, con, touch, opts) {
  const c = SEASONS.winter.hex;
  const R = i => 150 + 96 * when(i, P.length);
  const out = [];
  if (opts.ring !== false) {
    const used = new Set(P.map(p => p.coord));
    opts.order.forEach((coord, k) => { if (!used.has(coord)) out.push(dot(S.pt(opts.angleOf(coord), 246), 1.4 * S.u, "#6d7f90", false)); });
  }
  for (let i = 1; i < P.length; i++) {
    const hit = con.has(i);
    const pts = link(S, P[i - 1].a, R(i - 1), P[i].a, R(i), opts.straight);
    // short lines stand out and long ones fade back, so a long walk still
    // reads as constellations and not as a tangle
    const [p, q] = [pts[0], pts[pts.length - 1]];
    const far = Math.min(1, Math.hypot(q[0] - p[0], q[1] - p[1]) / (2 * S.rad(246)));
    const fade = Math.max(0, Math.min(1, (P.length - 6) / 10));
    const op = 0.5 + fade * (0.2 - 0.52 * Math.sqrt(far));
    out.push(line(pts, c, hit ? 0.95 : g(op), (hit ? 2.4 : 1.2) * S.u));
  }
  P.forEach((p, i) => {
    const xy = S.pt(p.a, R(i));
    if (opts.stars) opts.stars[i] = xy;
    out.push(dot(xy, (i === 0 ? 5 : 2.9 + seeded(p.coord)() * 1.7) * S.u, c));
    if (touch(i)) out.push(flare(xy, S.u, c, opts));
  });
  return out.join("");
}

// winter's connection: the two stars flare
function flare([x, y], u, c, opts) {
  const glint = opts.motion ? ` class="kk-trail-glint"` : "";
  if (opts.flare === "burst") {
    const ray = (len, deg, w, op) => {
      const t = deg * Math.PI / 180, dx = Math.cos(t) * len * u, dy = Math.sin(t) * len * u;
      return `<line x1="${g(x - dx)}" y1="${g(y - dy)}" x2="${g(x + dx)}" y2="${g(y + dy)}" stroke="${c}" stroke-opacity="${op}" stroke-width="${g(w * u)}" stroke-linecap="round"/>`;
    };
    return `<g${glint}><circle cx="${g(x)}" cy="${g(y)}" r="${g(14 * u)}" fill="${c}" fill-opacity="0.2"/>`
      + ray(36, 0, 1.4, 0.95) + ray(36, 90, 1.4, 0.95) + ray(15, 45, 1.1, 0.75) + ray(15, 135, 1.1, 0.75)
      + `<circle cx="${g(x)}" cy="${g(y)}" r="${g(3.6 * u)}" fill="#fff"/></g>`;
  }
  // the sketch's four-point sparkle
  const q = 17 * u, k = 1.6 * u;
  return `<g${glint}><path d="M${g(x)} ${g(y - q)}Q${g(x + k)} ${g(y - k)} ${g(x + q)} ${g(y)}Q${g(x + k)} ${g(y + k)} ${g(x)} ${g(y + q)}Q${g(x - k)} ${g(y + k)} ${g(x - q)} ${g(y)}Q${g(x - k)} ${g(y - k)} ${g(x)} ${g(y - q)}Z" fill="${c}"/>`
    + `<circle cx="${g(x)}" cy="${g(y)}" r="${g(3.4 * u)}" fill="#fff"/></g>`;
}

// the way from one piece's end to the next one's, bowed outward around the
// middle: points along it, each with the direction pointing outward there.
// `reach` keeps it from running off the top or bottom of the screen.
function bow(S, A, B, lift, steps, reach) {
  const d = turn(A.a, B.a);
  const pts = Array.from({ length: steps + 1 }, (_, j) => {
    const t = j / steps;
    return S.pt(A.a + d * t, A.r + (B.r - A.r) * t + lift * Math.sin(Math.PI * t));
  });
  if (reach) {
    const free = Math.max(reach * 0.6, Math.abs(pts[0][1] - S.cy), Math.abs(pts[steps][1] - S.cy));
    const room = Math.max(4, reach - free);
    pts.forEach(p => {
      const y = p[1] - S.cy, over = Math.abs(y) - free;
      if (over > 0) p[1] = S.cy + Math.sign(y) * (free + room * Math.tanh(over / room));
    });
  }
  let len = 0;
  const path = pts.map(([x, y], j) => {
    const [x0, y0] = pts[Math.max(0, j - 1)], [x1, y1] = pts[Math.min(steps, j + 1)];
    if (j) len += Math.hypot(x - x0, y - y0);
    const w = (Math.hypot(x1 - x0, y1 - y0) || 1) * (d < 0 ? -1 : 1);
    return { t: j / steps, x, y, ox: (y1 - y0) / w, oy: (x0 - x1) / w };
  });
  return { path, len, way: d < 0 ? -1 : 1 };
}

const LEAVES = [
  // beech, ginkgo, maple, oak: [outline, veins]
  ["M0 11C-8 6-8-4 0-13C8-4 8 6 0 11Z", "M0 17V-8M0 6L-4.4 1.6M0 6L4.4 1.6M0 0L-3.8-4M0 0L3.8-4"],
  ["M0 6C-4 2-10 1.5-13-3C-11-9.5-5.5-12.5-1-11L0-6L1-11C5.5-12.5 11-9.5 13-3C10 1.5 4 2 0 6Z", "M0 17V6M0 5L-7.5-5M0 5L7.5-5M0 5L-3.2-7.5M0 5L3.2-7.5"],
  ["M0-14L2.6-8.6L6.2-10.2L5.4-4.6L12-5.6L9.8-1.6L12.4 1L6 3.2L6.6 6.4L0 5.4L-6.6 6.4L-6 3.2L-12.4 1L-9.8-1.6L-12-5.6L-5.4-4.6L-6.2-10.2L-2.6-8.6Z", "M0 16V-9M0 4L-8-1.6M0 4L8-1.6"],
  ["M0 10C-3.4 9.6-5.4 7-3.4 5C-8.4 5.4-8.6 0.6-4.4 0.4C-9-0.6-7.6-6-3.8-5C-6-10-2.4-14 0-14C2.4-14 6-10 3.8-5C7.6-6 9-0.6 4.4 0.4C8.6 0.6 8.4 5.4 3.4 5C5.4 7 3.4 9.6 0 10Z", "M0 17V-9M0 6L-4 3M0 6L4 3M0 0L-4-3M0 0L4-3"]
];
function leafAt(S, [x, y], deg, size, c, op, kind, full = 0.24) {
  const [shape, veins] = LEAVES[kind % 4];
  return `<g transform="translate(${g(x)} ${g(y)}) rotate(${Math.round(deg)}) scale(${g(S.u * size)})" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="${shape}" fill="${c}" fill-opacity="${full}" stroke-opacity="${op}" stroke-width="1.2"/><path d="${veins}" fill="none" stroke-opacity="${g(op * 0.75)}" stroke-width="0.9"/></g>`;
}
// autumn's connection: one gust carries both leaves. It curls once on the way
// and sweeps small leaves along
function gust(S, A, B, c, opts, own) {
  const { path, len, way } = bow(S, A, B, 26, 480, opts.reach);
  const curl = Math.min(16 * S.u, len / 12);
  const open = Math.min(0.3, 2.6 * curl / (len || 1));   // how much of the way the loop takes
  const blown = off => path.map(({ t, x, y, ox, oy }) => {
    const k = curl - off;
    const q = 2 * Math.PI * Math.max(0, Math.min(1, (t - 0.5 + open / 2) / open));
    const along = way * Math.sin(q) * k, up = (1 - Math.cos(q)) * k + off * Math.sin(Math.PI * t);
    return [x - oy * along + ox * up, y + ox * along + oy * up];
  }).filter((_, j) => j % 4 === 0 || Math.abs(j / 480 - 0.5) < open / 2 + 0.01);
  const main = blown(0), side = blown(5 * S.u);
  const cut = Math.round(side.length * 0.1);
  let out = line(main, c, 0.95, 1.9 * S.u) + line(side.slice(cut, -cut), c, 0.4, 1.1 * S.u);
  const n = Math.max(2, Math.min(9, Math.round(len / (46 * S.u))));
  for (let k = 0; k < n; k++) {
    const t = 0.08 + 0.84 * (k + 0.5) / n;
    if (Math.abs(t - 0.5) < open / 2 + 0.03) continue;
    const { x, y, ox, oy } = path[Math.round(480 * t)];
    const off = (own() < 0.5 ? -1 : 1) * (9 + own() * 6) * S.u;
    out += leafAt(S, [x + ox * off, y + oy * off], own() * 360, 0.42 + own() * 0.22, c, 0.95, Math.floor(own() * 4), 0.55);
  }
  return `<g${opts.motion ? ` class="kk-trail-glint"` : ""}>${out}</g>`;
}

// a branch: a limb that thins as it goes, with forked twigs and a few leaves
// still holding on. Gives back the drawing and where the limb ends.
function limb(S, p, R, own, c) {
  const N = 24;
  const bend = (own() - 0.5) * 9, kink = 1.2 + own() * 1.6, phase = own() * 6;
  const at = t => p.a + bend * t * t + kink * Math.sin(phase + t * 7) * t * (1 - 0.4 * t);
  const pts = Array.from({ length: N + 1 }, (_, j) => S.pt(at(j / N), 4 + R * j / N));
  const out = [[0, 9, 2.6], [9, 17, 1.9], [17, N, 1.2]].map(([a, b, w]) => line(pts.slice(a, b + 1), c, 0.6, w * S.u));
  const twigs = Math.max(2, Math.round(R / 42));
  let side = own() < 0.5 ? 1 : -1;
  for (let k = 0; k < twigs; k++) {
    const t = 0.26 + 0.6 * (k + own() * 0.7) / twigs;
    const len = R * (0.34 - 0.2 * t) * (0.8 + own() * 0.5), from = 4 + R * t;
    const spread = side * (len * 0.55) * (S.outer - S.inner) / 262 / S.rad(from) * 57;
    const twig = Array.from({ length: 9 }, (_, j) => S.pt(at(t) + spread * Math.pow(j / 8, 0.8), from + len * Math.pow(j / 8, 1.25)));
    out.push(line(twig, c, 0.5, 1.05 * S.u));
    if (len > 18) out.push(line([twig[4], S.pt(at(t) + spread * 0.35, from + len * 0.95)], c, 0.45, 0.9 * S.u));
    if (own() < 0.22) out.push(leafAt(S, twig[8], p.a + side * (40 + own() * 60), 0.38 + own() * 0.16, c, 0.8, Math.floor(own() * 4), 0.4));
    side = -side;
  }
  return { out: out.join(""), a: at(1), r: 4 + R };
}

// Autumn, leaves: a branch for each piece, further out the later it was opened,
// and the leaf it just let go, all blown the same way. A connection is one gust
// carrying both leaves.
function autumn(S, P, con, touch, opts) {
  const c = SEASONS.autumn.hex;
  const n = P.length;
  const out = [], ends = [];
  P.forEach((p, i) => {
    const own = seeded(`${p.coord}|fall`), hit = touch(i);
    const far = Math.max(hit ? 130 : 84, Math.min(238, 108 + 104 * when(i, n) + (own() - 0.5) * 84));
    const R = far * (0.5 + own() * 0.14);
    const branch = limb(S, p, R, own, c);
    out.push(branch.out);
    // the way the leaf blew, with a little more wind beside it
    const sweep = 5 + own() * 6;
    const wind = (off, from, to) => Array.from({ length: to - from + 1 }, (_, j) => {
      const t = (j + from) / 20;
      return S.pt(branch.a + sweep * Math.pow(t, 1.6) - 1.2 * Math.sin(Math.PI * 2 * t) + off, branch.r + (far - R) * t);
    });
    out.push(line(wind(0, 3, 16), c, 0.45, 1.1 * S.u), line(wind(1.5, 7, 13), c, 0.24, S.u));
    const end = { a: branch.a + sweep, r: branch.r + far - R };
    const xy = S.pt(end.a, end.r);
    ends.push(end);
    if (opts.stars) opts.stars[i] = xy;
    out.push(leafAt(S, xy, end.a + (own() - 0.5) * 130, (0.72 + own() * 0.45) * (hit ? 1.25 : 1), c, 0.95, Math.floor(own() * 4), hit ? 0.8 : 0.24));
  });
  con.forEach(i => out.push(gust(S, ends[i - 1], ends[i], c, opts, seeded(`${P[i].coord}|gust`))));
  return out.join("");
}

// Spring, grow: a stem for each piece, taller the later it was opened, though
// no two grow alike: each has its own height, lean, and leaves, big and small,
// wherever they came in. A
// connection's two stems reach out, meet and bloom.
function spring(S, P, con, touch, opts) {
  const c = SEASONS.spring.hex;
  const n = P.length;
  const out = [], tips = [];
  const leaf = (xy, deg, size) => `<path d="M0 0Q7-6 14 0Q7 6 0 0Z" fill="${c}" fill-opacity="0.5" transform="translate(${g(xy[0])} ${g(xy[1])}) rotate(${Math.round(deg)}) scale(${g(S.u * size)})"/>`;
  P.forEach((p, i) => {
    const own = seeded(`${p.coord}|${P[0].coord}|grow`);
    const R = Math.max(touch(i) ? 150 : 46, Math.min(238, 78 + 118 * when(i, n) + (own() - 0.5) * 104));
    const crowded = P.some(q => q !== p && Math.abs(turn(q.a, p.a)) < 7);
    const lean = own() < 0.5 ? -1 : 1;
    const sway = lean * (2.5 + own() * 7.5) * Math.min(1, R / 130) * (crowded ? 0.6 : 1);
    const bends = 1.1 + own() * 0.8;
    const steps = 30;
    const s = [];
    for (let j = 0; j <= steps; j++) s.push(S.pt(p.a + sway * Math.sin(Math.PI * bends * j / steps) * (j / steps), 6 + R * j / steps));
    const tip = s[steps];
    tips.push({ tip, dir: [tip[0] - s[steps - 3][0], tip[1] - s[steps - 3][1]] });
    if (opts.stars) opts.stars[i] = tip;
    out.push(line(s, c, 0.6, (1.3 + 0.6 * R / 238) * S.u));
    // more leaves on a taller stem, never at the same heights twice
    const leaves = Math.max(1, Math.round(R / 62 + own() * 1.2 - 0.4));
    let side = own() < 0.5 ? 1 : -1;
    for (let m = 0; m < leaves; m++) {
      const t = 0.2 + 0.66 * (m + 0.15 + own() * 0.7) / leaves;
      const j = Math.min(steps - 2, Math.max(2, Math.round(t * steps)));
      const [x, y] = s[j], [u2, z] = s[j + 1];
      const size = (1.35 - 0.6 * t) * (0.75 + own() * 0.5);   // bigger low down, smaller near the tip
      out.push(leaf(s[j], Math.atan2(z - y, u2 - x) * 180 / Math.PI + side * (34 + own() * 30), size));
      side = -side;
    }
    if (!touch(i)) out.push(dot(tip, (3.2 + own() * 1.7) * S.u, c));
  });
  con.forEach(i => {
    const a = P[i - 1].a, d = turn(a, P[i].a);
    // where the stems meet: halfway between the two pieces (in fans, halfway
    // round the full circle, then folded, so the bloom stays in a fan)
    const a0 = P[i - 1].a0, half = (a0 + turn(a0, P[i].a0) / 2 + 360) % 360;
    const m = S.pt(opts.fan ? opts.fold(half) : a + d / 2, 262);
    const w = Math.hypot(m[0] - S.cx, m[1] - S.cy) || 1;
    const ux = (m[0] - S.cx) / w, uy = (m[1] - S.cy) / w;
    [tips[i - 1], tips[i]].forEach(({ tip: [x, y], dir: [dx, dy] }) => {
      const q = Math.hypot(dx, dy) || 1, z = Math.hypot(x - m[0], y - m[1]) * 0.42;
      out.push(`<path d="M${g(x)} ${g(y)}C${g(x + dx / q * z)} ${g(y + dy / q * z)} ${g(m[0] - ux * z * 0.3)} ${g(m[1] - uy * z * 0.3)} ${g(m[0])} ${g(m[1])}" fill="none" stroke="${c}" stroke-opacity="0.85" stroke-width="${g(1.8 * S.u)}" stroke-linecap="round"/>`);
    });
    const petals = [0, 60, 120, 180, 240, 300].map(t => `<ellipse cy="-12" rx="6.4" ry="11" fill="${c}" fill-opacity="0.95" transform="rotate(${t})"/>`).join("");
    out.push(`<g${opts.motion ? ` class="kk-trail-glint"` : ""} transform="translate(${g(m[0])} ${g(m[1])}) scale(${g(S.u)})">${petals}<circle r="5" fill="#070b17"/></g>`);
  });
  return out.join("");
}

// Summer, fireflies: each piece glows at the end of its own dotted flight out
// from the wheel, further the later it was opened. Pieces not opened yet are
// faint specks near the wheel. A connection braids two flights together.
function summer(S, P, con, touch, opts) {
  const c = SEASONS.summer.hex;
  const n = P.length;
  const N = 90;
  const out = [], ends = [];
  const trailOf = (pts, op, w, gap) => line(pts, c, op, w * S.u).replace("/>", ` stroke-dasharray="0.1 ${g(gap * S.u)}"/>`);
  const glow = (xy, r) => `<circle cx="${g(xy[0])}" cy="${g(xy[1])}" r="${g(r * 5)}" fill="${c}" fill-opacity="0.07"/>`
    + dot(xy, r, c) + `<circle cx="${g(xy[0])}" cy="${g(xy[1])}" r="${g(r * 0.45)}" fill="#fff"/>`;
  const used = new Set(P.map(p => p.coord));
  opts.order.forEach(coord => {
    if (!used.has(coord)) out.push(dot(S.pt(opts.angleOf(coord), 14 + seeded(`${coord}|asleep`)() * 26), 1.2 * S.u, c, false, ` fill-opacity="0.28"`));
  });
  P.forEach((p, i) => {
    const own = seeded(`${p.coord}|fly`), hit = touch(i);
    const R = Math.max(hit ? 110 : 54, Math.min(232, 84 + 116 * when(i, n) + (own() - 0.5) * 90));
    const lean = own() < 0.5 ? -1 : 1;
    const start = 0.35 + own() * 0.3;                             // where it loops,
    const size = own() < 0.6 ? (8 + own() * 6) * S.u : 0;         // if it does
    const swing = t => p.a + lean * 5 * Math.sin(Math.PI * 1.4 * t) * t;
    const pts = [];
    for (let j = 0; j <= N; j++) {
      const t = j / N, a = swing(t), [x, y] = S.pt(a, 4 + R * t);
      const q = 2 * Math.PI * Math.max(0, Math.min(1, (t - start) / 0.26)), th = (a - 90) * Math.PI / 180;
      const ox = Math.sin(q) * size * 1.1, oy = (1 - Math.cos(q)) * size * lean;
      pts.push([x + Math.cos(th) * ox - Math.sin(th) * oy, y + Math.sin(th) * ox + Math.cos(th) * oy]);
    }
    ends.push({ xy: pts[N], a: swing(1), r: 4 + R });
    if (opts.stars) opts.stars[i] = pts[N];
    out.push(trailOf(pts.slice(0, 46), 0.34, 1.4, 4.8), trailOf(pts.slice(45), 0.7, 1.6, 4.4));   // brighter near the glow
    if (!hit) out.push(glow(pts[N], (2.9 + own() * 1.7) * S.u));
  });
  con.forEach(i => {
    const A = ends[i - 1], B = ends[i], steps = 160;
    const { path, len } = bow(S, A, B, 24, steps, opts.reach);
    const turns = Math.max(2, Math.round(len / (58 * S.u)));
    const wide = Math.min(9.5 * S.u, len / turns / 5);
    const strand = side => path.map(({ t, x, y, ox, oy }) => {
      const off = side * wide * Math.sin(Math.PI * turns * t) * Math.min(1, 6 * t, 6 * (1 - t));
      return [x + ox * off, y + oy * off];
    });
    const lights = Array.from({ length: turns }, (_, k) => {
      const { x, y } = path[Math.round(steps * (k + 0.5) / turns)];
      return `<circle cx="${g(x)}" cy="${g(y)}" r="${g(13 * S.u)}" fill="${c}" fill-opacity="0.09"/><circle cx="${g(x)}" cy="${g(y)}" r="${g(1.7 * S.u)}" fill="#fff" fill-opacity="0.9"/>`;
    }).join("");
    out.push(`<g${opts.motion ? ` class="kk-trail-glint"` : ""}>${lights}${line(strand(1), c, 0.95, 1.6 * S.u)}${line(strand(-1), c, 0.95, 1.6 * S.u)}</g>`);
    out.push(glow(A.xy, 5.4 * S.u), glow(B.xy, 5.4 * S.u));
  });
  return out.join("");
}

const DRAW = { winter, autumn, spring, summer };

// a soft glint on connections, only for people who haven't asked for less motion
const MOTION_STYLE = `<style>@media (prefers-reduced-motion: no-preference){.kk-trail-glint{animation:kk-trail-glint 3.2s ease-in-out infinite}}@keyframes kk-trail-glint{0%,100%{opacity:1}50%{opacity:.62}}</style>`;

// trailSVG(path, options): one walk in one season, as an SVG group (<g>) to
// put inside an <svg> of your own. Nothing here touches the page.
//   path     a list of coordinates, in the order opened
//   season   "winter", "autumn", "spring" or "summer" (or a season's color)
//   cx, cy   the center (defaults 50, 50)
//   inner    where the drawing starts, out from the center (0 = the middle)
//   outer    how far out it reaches (the ring, in winter)
//   unit     how big lines and dots are, per sketch unit (default outer / 262)
//   seed     anything that tells walks apart (a trail's id); defaults to the path
//   flare    winter's connection: "sparkle" (default) or "burst"
//   motion   true to let connections glint (never with reduced motion)
//   ring     false to leave out winter's faint star for every piece
//   fan      gather the pieces into two fans, above and below, each this many
//            degrees either side of straight up and down
//   sideways with fan: the fans sit left and right instead (the home page
//            on wide screens, so every piece fits)
//   reach    how far above and below the center summer's and autumn's
//            connections may go, so they stay on screen
//   straight true to join winter's stars with straight lines only (on the
//            phone home page a line that crosses the middle passes behind the wheel)
//   stars    an empty list to fill with where each piece of the walk lands
//            ([x, y], in the walk's order), so a page can put a name on each
//            (sky.kk does); it changes nothing in the drawing
export function trailSVG(path, options = {}) {
  const season = seasonFrom(options.season);
  // fans above and below, or (sideways) left and right; each half of the
  // circle folds into the fan on its own side
  const fold = !options.fan ? a => a
    : options.sideways ? a => (fanned((a + 270) % 360, options.fan) + 90) % 360
    : a => fanned(a, options.fan);
  const order = options.order ?? RING;
  const index = options.order ? new Map(order.map((coord, i) => [coord, i])) : ringIndex;
  const spread = coord => index.has(coord) ? 360 * (index.get(coord) + 0.5) / order.length : null;
  const angleOf = coord => fold(spread(coord));
  const P = (path ?? []).filter(c => index.has(c)).map(coord => ({ coord, a: angleOf(coord), a0: spread(coord) }));
  const list = P.map(p => p.coord);
  const con = new Set(options.joins ?? connectionsIn(list));
  const touch = i => con.has(i) || con.has(i + 1);
  const body = DRAW[season](stage(options), P, con, touch, { ...options, angleOf, fold, order, index });
  return `<g class="kk-trail kk-trail-${season}" data-season="${season}">${options.motion ? MOTION_STYLE : ""}${body}</g>`;
}

// ── the sky: a whole picture ────────────────────────────────────────────────

// skySVG(path, options)
//   path     a list of coordinates (readPath(text).path), in the order opened
//   season   which drawing; if left out, the season whose color `accent` is
//   accent   the season color as "r, g, b" (defaults to winter ice blue)
//   mode     "picture" (square, with a caption, for saving) or "page" (fills
//            the screen behind the viewer's own buttons; field stars twinkle)
//   date     the caption's date (defaults to today)
//   seed     anything that tells walks apart (a trail's id); sets the far-off stars
//   flare    passed on to trailSVG
export function skySVG(path, { season, accent = "143, 214, 255", mode = "picture", date = new Date(), seed, flare, order, joins } = {}) {
  const page = mode === "page";
  const which = seasonFrom(season ?? accent);
  const list = (path ?? []).filter(c => order ? order.includes(c) : known.has(c));
  const rand = seeded(String(seed ?? (list.map(codeOf).join(".") || "kk")));

  // the page's sky reaches well past the ring, so it fills a wide or tall screen
  const [vx, vy, vw, vh] = page ? [-60, -60, 220, 220] : [-12, -12, 124, 132];
  const parts = [];

  // far-off stars, scattered at random but the same for the same walk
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

  parts.push(trailSVG(list, { season: which, cx: 50, cy: 50, inner: 0, outer: 46, flare, order, joins, motion: page }));

  let caption = "";
  if (!page) {
    const day = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toLowerCase();
    const word = which === "winter" ? "star" : "piece";
    const count = `${list.length} ${word}${list.length === 1 ? "" : "s"}`;
    const font = `font-family="Archivo, Helvetica, Arial, sans-serif" font-size="2.5" letter-spacing="0.25" fill="rgba(245,247,251,0.5)"`;
    caption = `
  <text x="-6" y="114" ${font}>kritiquekapital.com</text>
  <text x="106" y="114" text-anchor="end" ${font}>${esc(count)} · ${esc(day)}</text>`;
  }

  const size = page ? "" : ` width="1240" height="1320"`;
  const fit = page ? ` preserveAspectRatio="xMidYMid slice"` : "";
  const label = `${list.length} ${list.length === 1 ? "piece" : "pieces"} drawn as ${which}'s ${SEASONS[which].look}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}"${size}${fit} role="img" aria-label="${esc(label)}">
  <defs>
    <radialGradient id="kkNight" cx="50%" cy="45%" r="75%">
      <stop offset="0" stop-color="#0d1730"/>
      <stop offset="0.55" stop-color="#070b17"/>
      <stop offset="1" stop-color="#030409"/>
    </radialGradient>
  </defs>
  <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#kkNight)"/>
  ${parts.join("\n  ")}${caption}
</svg>`;
}
