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
// winter sky, autumn web, spring grow and summer pulse. In all four, which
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
  winter: { look: "sky",   hex: "#8fd6ff", rgb: "143, 214, 255" },
  autumn: { look: "web",   hex: "#efc488", rgb: "239, 196, 136" },
  spring: { look: "grow",  hex: "#8edfc0", rgb: "142, 223, 192" },
  summer: { look: "pulse", hex: "#fcb3cf", rgb: "252, 179, 207" },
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

// Autumn, web: a spoke for each piece, and a strand from the last piece's
// spoke to this one, a little further out each time. A connection catches dew.
function autumn(S, P, con, touch, opts, rand) {
  const c = SEASONS.autumn.hex;
  const n = P.length;
  const R = i => 44 + 210 * when(i, n);
  const used = new Set(P.map(p => p.a));
  const spokes = [...new Set([...used, ...opts.order.filter((_, k) => k % 4 === 0).map(opts.angleOf)])].sort((a, b) => a - b);
  const out = [];
  spokes.forEach(a => out.push(line([S.pt(a, 0), S.pt(a, 274)], c, used.has(a) ? 0.4 : 0.13, S.u)));
  for (let i = 1; i < n; i++) {
    const a = P[i - 1].a, d = turn(a, P[i].a);
    if (d === 0) continue;
    // the spokes the strand crosses on its way, so it sags a little between them
    const lo = Math.min(a, a + d) + 0.1, hi = Math.max(a, a + d) - 0.1;
    const between = [];
    spokes.forEach(s => [-360, 0, 360].forEach(k => { if (s + k > lo && s + k < hi) between.push(s + k); }));
    between.sort((x, y) => d < 0 ? y - x : x - y);
    const stops = [a, ...between, a + d];
    const pts = [];
    for (let j = 0; j + 1 < stops.length; j++) {
      const s0 = stops[j], s1 = stops[j + 1];
      for (let m = 0; m <= 8; m++) {
        if (j && !m) continue;
        const t = m / 8, x = s0 + (s1 - s0) * t, frac = (x - a) / d;
        const r = R(i - 1) + (R(i) - R(i - 1)) * frac;
        pts.push(S.pt(x, r * (1 - Math.min(0.12, Math.abs(s1 - s0) / 190) * Math.sin(Math.PI * t))));
      }
    }
    const hit = con.has(i);
    out.push(line(pts, c, hit ? 1 : 0.6, (hit ? 2 : 1.4) * S.u));
    if (hit) {   // dew along the strand
      let run = 0;
      for (let j = 1; j < pts.length; j++) {
        run += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]) / S.u;
        if (run > 9) { out.push(dot(pts[j], [1.9, 2.5, 3.2][Math.floor(rand() * 3)] * S.u, c, false)); run = 0; }
      }
    }
  }
  P.forEach((p, i) => {
    const xy = S.pt(p.a, R(i));
    if (opts.stars) opts.stars[i] = xy;
    out.push(dot(xy, (touch(i) ? 5.4 : 3.2) * S.u, c));
  });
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

// Summer, pulse: a sun around the wheel. Every piece is a short tick; opening
// one sends out a ray, longer the later it was opened, some straight and some
// wavering like heat. A connection arcs from the tip of one ray to the other.
function summer(S, P, con, touch, opts) {
  const c = SEASONS.summer.hex;
  const n = P.length;
  const out = [];
  const base = S.inner ? 16 : 62;
  const high = i => (S.inner ? 72 : 58) + (S.inner ? 166 : 134) * when(i, n);
  const wide = px => px * S.u / S.rad(base) * 180 / Math.PI;   // a width at the rim, as an angle
  const used = new Set(P.map(p => p.coord));
  opts.order.forEach(coord => {
    if (used.has(coord)) return;
    const a = opts.angleOf(coord);
    out.push(line([S.pt(a, base), S.pt(a, base + 9)], c, 0.24, 1.3 * S.u));
  });
  P.forEach((p, i) => {
    const own = seeded(`${p.coord}|sun`);
    const h = high(i), hit = touch(i);
    const half = wide(hit ? 4.6 : 3.5);
    const waver = own() < 0.5 ? 0 : (own() < 0.5 ? -1 : 1) * wide(4.4);
    const steps = waver ? 26 : 1;
    const left = [], right = [];
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, r = base + h * t;
      const mid = p.a + waver * Math.sin(Math.PI * 2 * t * (h > 150 ? 1.5 : 1)) * (1 - t * 0.45);
      const w = half * (1 - t) * S.rad(base) / S.rad(r);
      left.push(S.pt(mid - w, r));
      right.unshift(S.pt(mid + w, r));
    }
    const d = [...left, ...right].map(([x, y]) => `${g(x)} ${g(y)}`).join("L");
    out.push(`<path d="M${d}Z" fill="${c}" fill-opacity="${hit ? 1 : 0.78}" stroke="${c}" stroke-opacity="${hit ? 1 : 0.78}" stroke-width="${g(0.8 * S.u)}" stroke-linejoin="round"/>`);
    const end = S.pt(p.a, base + h);
    if (opts.stars) opts.stars[i] = end;
    if (hit) out.push(dot(end, 4.4 * S.u, c));
  });
  con.forEach(i => {
    const a = P[i - 1].a, d = turn(a, P[i].a);
    const r1 = base + high(i - 1), r2 = base + high(i);
    const lift = 10 + Math.min(22, Math.abs(d) * 0.4);
    const steps = Math.max(18, Math.ceil(Math.abs(d) / 3));
    const bow = off => Array.from({ length: steps + 1 }, (_, j) => {
      const t = j / steps, up = Math.sin(Math.PI * t);
      return S.pt(a + d * t, r1 + (r2 - r1) * t + (lift + off) * up);
    });
    out.push(`<g${opts.motion ? ` class="kk-trail-glint"` : ""}>${line(bow(0), c, 1, 2 * S.u)}${line(bow(opts.double === "ripple" ? 16 : 8), c, 0.6, 1.3 * S.u)}</g>`);
  });
  if (S.inner === 0) {
    const [x, y] = [S.cx, S.cy];
    out.push(`<circle cx="${g(x)}" cy="${g(y)}" r="${g(46 * S.u)}" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="${g(1.4 * S.u)}"/>`);
  }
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
//   double   summer's connection, two arcs: "parallel" (default) or "ripple"
//            (the second swings wider)
//   motion   true to let connections glint (never with reduced motion)
//   ring     false to leave out winter's faint star for every piece
//   fan      gather the pieces into two fans, above and below, each this many
//            degrees either side of straight up and down
//   sideways with fan: the fans sit left and right instead (the home page
//            on wide screens, so every piece fits)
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
  const rand = seeded(`${options.seed ?? list.map(codeOf).join(".")}|${season}`);
  const body = DRAW[season](stage(options), P, con, touch, { ...options, angleOf, fold, order, index }, rand);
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
//   seed, flare, double: passed on to trailSVG
export function skySVG(path, { season, accent = "143, 214, 255", mode = "picture", date = new Date(), seed, flare, double, order, joins } = {}) {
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

  parts.push(trailSVG(list, { season: which, cx: 50, cy: 50, inner: 0, outer: 46, seed, flare, double, order, joins, motion: page }));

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
