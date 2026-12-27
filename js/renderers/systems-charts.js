// Interactive charts for project slides. A slide with `interactive: "<kind>"` keeps its
// picture as a fallback; once the deck is bound, mountChart swaps in a live SVG.
// Hover (or tap) a dot for its details. Zoom with the + / − buttons under the slide, a
// pinch, a double-click, or Ctrl/⌘ + scroll (plain scroll in theatre mode); drag to move.
// Zooming redraws the chart, so dots stay the same size and crowded spots spread out.
import { track } from "../analytics.js";
import { parlayData } from "../data/simpson-parlay.js";
import { bindZoomGestures, wasDrag } from "../viewer.js";

const NS = "http://www.w3.org/2000/svg";
const VW = 1000, VH = 625;
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function el(tag, attrs = {}, parent = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
}

function label(parent, x, y, s, cls, attrs = {}) {
  const t = el("text", { x, y, class: cls, ...attrs }, parent);
  t.textContent = s;
  return t;
}

const signed = (v, digits = 3) => {
  const s = Math.abs(v).toFixed(digits).replace(/^0(?=\.)/, "");
  return Math.abs(v) < 1e-9 ? "0" : `${v > 0 ? "+" : "−"}${s}`;
};

function rows(kind) {
  const f = parlayData.fields[kind];
  return parlayData[kind].map(r => Object.fromEntries(f.map((k, i) => [k, r[i]])));
}

// ── shared shell: svg + tooltip, nearest-point hover and tap, zoom ────────────
function shell(host, ariaLabel) {
  host.innerHTML = "";
  host.classList.add("is-live");
  const wrap = document.createElement("div");
  wrap.className = "systems-chart";
  const svg = el("svg", { viewBox: `0 0 ${VW} ${VH}`, role: "img", "aria-label": ariaLabel });
  const tip = document.createElement("div");
  tip.className = "systems-chart-tip";
  tip.hidden = true;
  wrap.append(svg, tip);
  host.appendChild(wrap);
  return { wrap, svg, tip };
}

// points() returns the current points, each with screen x, y (viewBox units), r and hidden
function bindHover({ wrap, svg, tip }, points, render, onPick = () => {}) {
  let pinned = null;
  const toView = e => {
    const b = svg.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width * VW, y: (e.clientY - b.top) / b.height * VH };
  };
  const nearest = (x, y, reach) => {
    let best = null, bd = Infinity;
    for (const p of points()) {
      if (p.hidden) continue;
      const d = Math.hypot(p.x - x, p.y - y) - p.r;
      if (d < bd) { bd = d; best = p; }
    }
    return bd <= reach ? best : null;
  };
  const show = p => {
    if (p && p.hidden) p = null;
    onPick(p);
    if (!p) { tip.hidden = true; return; }
    tip.innerHTML = render(p);
    tip.hidden = false;
    const left = p.x / VW * 100, top = p.y / VH * 100;
    tip.style.left = `${left}%`;
    tip.style.top = `${top}%`;
    tip.classList.toggle("is-left", left > 62);
    tip.classList.toggle("is-below", top < 30);
  };
  svg.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || pinned || e.buttons) return;
    const v = toView(e);
    show(nearest(v.x, v.y, 18));
  });
  svg.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && !pinned) show(null); });
  svg.addEventListener("click", e => {
    if (wasDrag(wrap)) return;
    const v = toView(e);
    const p = nearest(v.x, v.y, e.pointerType === "mouse" ? 18 : 34);
    pinned = p && p !== pinned ? p : null;
    show(pinned);
    if (pinned) track("systems_chart_dot", {
      chart: wrap.closest("[data-chart]")?.dataset.chart ?? "",
      dot: pinned.name ?? `${pinned.date} ${pinned.result}`
    });
  });
  return {
    show: p => { pinned = p; show(p); },
    refresh: () => show(pinned)        // after a zoom, keep a pinned tip on its dot
  };
}

function bindZoom(parts, api) {
  // px from the gestures -> viewBox units
  const k = () => VW / parts.svg.getBoundingClientRect().width || 1;
  const z = {
    zoomAt: (px, py, f) => api.zoomAt(px * k(), py * k(), f),
    pan: (dx, dy) => api.pan(dx * k(), dy * k()),
    reset: api.reset,
    isZoomed: api.isZoomed,
    el: parts.wrap
  };
  bindZoomGestures(parts.wrap, z);
  // the slideshow puts the + / − / reset buttons outside the chart and drives them
  // through this (see bindDeck in systems.js)
  parts.wrap.closest("[data-chart]").kkZoom = z;
}

// ── parlay leaders: sprint speed vs grounder gap ─────────────────────────────
function mountScatter(host) {
  const hitters = rows("hitters");
  const parts = shell(host, "Scatter of sprint speed against grounder gap for 239 hitters. Hover or tap a dot for details; zoom to spread out crowded spots.");
  const { svg } = parts;
  const uid = `sc${Math.random().toString(36).slice(2, 7)}`;
  const m = { l: 78, r: 26, t: 30, b: 62 };
  const P = { l: m.l, r: VW - m.r, t: m.t, b: VH - m.b };
  const FULL = { x0: 23.8, x1: 30.45, y0: -0.13, y1: 0.125 };
  let dom = { ...FULL };
  const X = v => P.l + (v - dom.x0) / (dom.x1 - dom.x0) * (P.r - P.l);
  const Y = v => P.b - (v - dom.y0) / (dom.y1 - dom.y0) * (P.b - P.t);
  const R = o => 3 + Math.sqrt(Math.max(o, 0.5)) * 1.9;
  const pts = hitters.map(h => ({ ...h, r: R(h.outsBeaten) })).sort((a, c) => c.r - a.r);
  const me = pts.find(p => p.isSimpson);
  const { k, b } = parlayData.fit;
  let ring = null, nameTag = null, picked = null;

  const step = (span, steps) => steps.find(s => span / s <= 8) ?? steps[steps.length - 1];
  const ticks = (a, c, s) => {
    const out = [];
    for (let v = Math.ceil(a / s - 1e-9) * s; v <= c + 1e-9; v += s) out.push(+v.toFixed(4));
    return out;
  };
  const zoomed = () => dom.x1 - dom.x0 < (FULL.x1 - FULL.x0) * 0.999 || dom.y1 - dom.y0 < (FULL.y1 - FULL.y0) * 0.999;

  function mark(p) {
    picked = p;
    if (!ring) return;
    if (!p || p.hidden) { ring.setAttribute("r", 0); nameTag.textContent = ""; return; }
    ring.setAttribute("cx", p.x); ring.setAttribute("cy", p.y); ring.setAttribute("r", p.r + 3);
    if (p.isSimpson) { nameTag.textContent = ""; return; }
    const right = p.x < VW - 170;
    nameTag.textContent = p.short;
    nameTag.setAttribute("x", right ? p.x + p.r + 7 : p.x - p.r - 7);
    nameTag.setAttribute("y", p.y + 5);
    nameTag.setAttribute("text-anchor", right ? "start" : "end");
  }

  function render() {
    svg.innerHTML = "";
    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: `${uid}-plot` }, defs);
    el("rect", { x: P.l, y: P.t - 6, width: P.r - P.l, height: P.b - P.t + 12 }, clip);

    const ys = step(dom.y1 - dom.y0, [0.005, 0.01, 0.02, 0.05]);
    for (const v of ticks(dom.y0, dom.y1, ys)) {
      el("line", { x1: P.l, x2: P.r, y1: Y(v), y2: Y(v), class: "sc-grid" }, svg);
      label(svg, P.l - 10, Y(v) + 5, signed(v, ys < 0.01 ? 3 : 2), "sc-tick", { "text-anchor": "end" });
    }
    const xs = step(dom.x1 - dom.x0, [0.1, 0.25, 0.5, 1]);
    for (const v of ticks(dom.x0, dom.x1, xs)) {
      label(svg, X(v), P.b + 26, xs < 1 ? v.toFixed(xs < 0.5 ? 2 : 1) : String(v), "sc-tick", { "text-anchor": "middle" });
    }
    label(svg, (P.l + P.r) / 2, VH - 10, "sprint speed (feet per second)", "sc-axis", { "text-anchor": "middle" });
    label(svg, 18, (P.t + P.b) / 2, "grounder gap: expected minus actual out rate", "sc-axis",
      { "text-anchor": "middle", transform: `rotate(-90 18 ${(P.t + P.b) / 2})` });

    const plot = el("g", { "clip-path": `url(#${uid}-plot)` }, svg);
    const fx0 = 24.05, fx1 = 30.15;
    el("line", { x1: X(fx0), y1: Y(k * fx0 + b), x2: X(fx1), y2: Y(k * fx1 + b), class: "sc-fit" }, plot);
    if (!zoomed()) {
      const ang = Math.atan2(Y(k * 25 + b) - Y(k * 24.2 + b), X(25) - X(24.2)) * 180 / Math.PI;
      label(plot, X(24.25), Y(k * 24.25 + b) - 9, "what speed alone predicts", "sc-fit-label",
        { transform: `rotate(${ang} ${X(24.25)} ${Y(k * 24.25 + b) - 9})` });
    }
    for (const p of pts) {
      p.x = X(p.speed); p.y = Y(p.gap);
      p.hidden = p.x < P.l - 2 || p.x > P.r + 2 || p.y < P.t - 2 || p.y > P.b + 2;
      if (p.hidden || p.isSimpson) continue;
      el("circle", { cx: p.x, cy: p.y, r: p.r, class: "sc-dot" }, plot);
    }
    // zoomed in far enough, the dots in view get their names
    if (zoomed()) {
      const shown = pts.filter(p => !p.hidden && !p.isSimpson);
      if (shown.length <= 40) {
        for (const p of shown) {
          const right = p.x < P.r - 120;
          label(plot, right ? p.x + p.r + 6 : p.x - p.r - 6, p.y + 5, p.short, "sc-name sc-name--soft",
            { "text-anchor": right ? "start" : "end" });
        }
      }
    }
    if (!me.hidden) {
      el("circle", { cx: me.x, cy: me.y, r: me.r, class: "sc-dot sc-dot--me" }, plot);
      const right = me.x < P.r - 110;
      label(plot, right ? me.x + me.r + 8 : me.x - me.r - 8, me.y + 5, "Simpson", "sc-me-label",
        { "text-anchor": right ? "start" : "end" });
    }
    ring = el("circle", { r: 0, class: "sc-ring" }, svg);
    nameTag = label(svg, 0, 0, "", "sc-name");
    label(svg, P.r - 50, P.t - 8, "hover or tap a dot", "sc-hint", { "text-anchor": "end" });
    mark(picked);
  }

  render();
  const hover = bindHover(parts, () => pts, p => `
      <p class="tip-name">${p.name}</p>
      <p><b>${signed(p.gap)}</b> grounder gap · ${p.speed.toFixed(1)} ft/s</p>
      <p><b>${p.outsBeaten.toFixed(1)}</b> outs beaten on ${p.grounders} grounders (#${p.rank} of ${pts.length})</p>
      <p>on sure outs: ${signed(p.gapOnSureOuts)} over ${p.sureOuts}</p>`, mark);

  // zoom: the data range shrinks around the pointer, so dots spread apart
  const spanX = () => dom.x1 - dom.x0, spanY = () => dom.y1 - dom.y0;
  const fit = () => {
    const sx = spanX(), sy = spanY();
    dom.x0 = clamp(dom.x0, FULL.x0, FULL.x1 - sx); dom.x1 = dom.x0 + sx;
    dom.y0 = clamp(dom.y0, FULL.y0, FULL.y1 - sy); dom.y1 = dom.y0 + sy;
  };
  bindZoom(parts, {
    zoomAt(vx, vy, f) {
      const fx = clamp((vx - P.l) / (P.r - P.l), 0, 1), fy = clamp((P.b - vy) / (P.b - P.t), 0, 1);
      const dx = dom.x0 + fx * spanX(), dy = dom.y0 + fy * spanY();
      const nsx = clamp(spanX() / f, (FULL.x1 - FULL.x0) / 10, FULL.x1 - FULL.x0);
      const nsy = clamp(spanY() / f, (FULL.y1 - FULL.y0) / 10, FULL.y1 - FULL.y0);
      dom = { x0: dx - fx * nsx, x1: dx - fx * nsx + nsx, y0: dy - fy * nsy, y1: dy - fy * nsy + nsy };
      fit(); render(); hover.refresh();
    },
    pan(dvx, dvy) {
      const ddx = -dvx / (P.r - P.l) * spanX(), ddy = dvy / (P.b - P.t) * spanY();
      dom = { x0: dom.x0 + ddx, x1: dom.x1 + ddx, y0: dom.y0 + ddy, y1: dom.y1 + ddy };
      fit(); render(); hover.refresh();
    },
    reset() { dom = { ...FULL }; render(); hover.refresh(); },
    isZoomed: zoomed
  });

  // find a hitter
  const find = document.createElement("div");
  find.className = "systems-chart-find";
  find.innerHTML = `<label class="sr-only" for="${uid}-find">find a hitter</label>
    <input id="${uid}-find" type="search" placeholder="find a hitter" list="${uid}-list" autocomplete="off">
    <datalist id="${uid}-list">${hitters.map(h => `<option value="${h.name}">`).join("")}</datalist>`;
  parts.wrap.appendChild(find);
  find.addEventListener("pointerdown", e => e.stopPropagation());
  const input = find.querySelector("input");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { hover.show(null); return; }
    const hit = pts.find(p => p.name.toLowerCase() === q) ||
      (q.length >= 3 ? pts.find(p => p.name.toLowerCase().includes(q)) : null);
    if (hit && hit.hidden) { dom = { ...FULL }; render(); parts.wrap.classList.remove("is-zoomed"); }
    hover.show(hit || null);
  });
}

// ── where the parlay pays: Simpson's grounders by direction and exit velocity ──
function mountSpray(host) {
  const all = rows("grounders").map(g => {
    const safe = g.result !== "out";
    return { ...g, cat: safe && g.xOut >= 0.7 ? "beat" : safe ? "safe" : "out" };
  });
  const parts = shell(host, "Fan chart of Simpson's bases-empty grounders by direction and exit velocity. Hover or tap a dot for details; zoom to spread them out.");
  const { svg } = parts;
  const hx = VW / 2, hy = 596, rmax = 448, rmin = 36;
  const R = ev => rmin + (Math.min(Math.max(ev, 40), 110) - 40) / 70 * (rmax - rmin);
  const pos = (r, deg) => [hx + r * Math.cos(deg * Math.PI / 180), hy - r * Math.sin(deg * Math.PI / 180)];
  // the view: base point (cx, cy) sits at the middle, scaled by z
  let view = { cx: VW / 2, cy: VH / 2, z: 1 };
  const T = (x, y) => [(x - view.cx) * view.z + VW / 2, (y - view.cy) * view.z + VH / 2];
  const order = { out: 0, safe: 1, beat: 2 };
  const pts = all.map(p => {
    const [bx, by] = pos(R(p.ev), 90 - Math.max(Math.min(p.spray, 44), -44));
    return { ...p, bx, by, r: p.cat === "beat" ? 7 : p.cat === "safe" ? 5.5 : 4 };
  }).sort((a, b) => order[a.cat] - order[b.cat]);
  const state = { season: "all", cats: new Set(["beat", "safe", "out"]) };
  const filtered = p => !state.cats.has(p.cat) || (state.season !== "all" && !p.date.startsWith(state.season));
  let ring = null, picked = null;

  function mark(p) {
    picked = p;
    if (!ring) return;
    if (!p || p.hidden) { ring.setAttribute("r", 0); return; }
    ring.setAttribute("cx", p.x); ring.setAttribute("cy", p.y); ring.setAttribute("r", p.r + 3);
  }

  function render() {
    svg.innerHTML = "";
    const z = view.z;
    for (const ev of [60, 80, 100]) {
      const r = R(ev);
      const [ax, ay] = T(...pos(r, 135)), [bx, by] = T(...pos(r, 45));
      el("path", { d: `M${ax},${ay} A${r * z},${r * z} 0 0 1 ${bx},${by}`, class: "sp-ring" }, svg);
      label(svg, bx + 10, by + 4, ev === 100 ? "100 mph off the bat" : `${ev} mph`, "sp-ring-label");
    }
    const [hX, hY] = T(hx, hy);
    for (const d of [45, 135]) {
      const [ex, ey] = T(...pos(rmax + 6, d));
      el("line", { x1: hX, y1: hY, x2: ex, y2: ey, class: "sp-line" }, svg);
    }
    for (const [d, name] of [[135, "3B"], [90, "2B"], [45, "1B"], [null, ""]]) {
      const [bx, by] = d === null ? [hX, hY] : T(...pos(rmax + 30, d));
      el("rect", { x: bx - 7, y: by - 7, width: 14, height: 14, transform: `rotate(45 ${bx} ${by})`, class: "sp-base" }, svg);
      if (name) label(svg, bx, by - 16, name, "sp-base-label", { "text-anchor": "middle" });
    }
    const g = el("g", {}, svg);
    for (const p of pts) {
      [p.x, p.y] = T(p.bx, p.by);
      p.hidden = filtered(p) || p.x < -10 || p.x > VW + 10 || p.y < -10 || p.y > VH + 10;
      if (!p.hidden) el("circle", { cx: p.x, cy: p.y, r: p.r, class: `sp-dot sp-dot--${p.cat}` }, g);
    }
    ring = el("circle", { r: 0, class: "sc-ring" }, svg);
    label(svg, VW - 70, 22, "hover or tap a dot", "sc-hint", { "text-anchor": "end" });
    mark(picked);
  }

  render();
  const fmtDate = s => new Date(`${s}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const outcome = { out: "Out", hit: "Safe: hit", roe: "Safe: reached on an error" };
  const hover = bindHover(parts, () => pts, p => `
      <p class="tip-name">${fmtDate(p.date)}</p>
      <p><b>${outcome[p.result] ?? "Safe"}</b>${p.cat === "beat" ? " on a likely out" : ""}</p>
      <p>${p.ev.toFixed(1)} mph off the bat · launch ${p.la}°</p>
      <p>league turns it into an out ${Math.round(p.xOut * 100)}% of the time</p>`, mark);

  const fit = () => {
    const hw = VW / 2 / view.z, hh = VH / 2 / view.z;
    view.cx = clamp(view.cx, hw, VW - hw);
    view.cy = clamp(view.cy, hh, VH - hh);
  };
  bindZoom(parts, {
    zoomAt(vx, vy, f) {
      const bx = (vx - VW / 2) / view.z + view.cx, by = (vy - VH / 2) / view.z + view.cy;
      const nz = clamp(view.z * f, 1, 6);
      view = { z: nz, cx: bx - (vx - VW / 2) / nz, cy: by - (vy - VH / 2) / nz };
      fit(); render(); hover.refresh();
    },
    pan(dvx, dvy) { view.cx -= dvx / view.z; view.cy -= dvy / view.z; fit(); render(); hover.refresh(); },
    reset() { view = { cx: VW / 2, cy: VH / 2, z: 1 }; render(); hover.refresh(); },
    isZoomed: () => view.z > 1.001
  });

  // filters: season and which dots show
  const controls = document.createElement("div");
  controls.className = "systems-chart-controls";
  controls.innerHTML = `
    <div class="chip-row" role="group" aria-label="season">
      ${["all", "2025", "2026"].map(s => `<button type="button" class="chip${s === "all" ? " is-on" : ""}" data-season="${s}"
         aria-pressed="${s === "all"}">${s === "all" ? "both seasons" : s}</button>`).join("")}
    </div>
    <div class="chip-row" role="group" aria-label="which grounders">
      ${[["beat", "safe on a likely out"], ["safe", "safe, as the league would be"], ["out", "out"]].map(([c, t]) =>
        `<button type="button" class="chip chip--${c} is-on" data-cat="${c}" data-text="${t}" aria-pressed="true">
           <i></i><span>${t}</span></button>`).join("")}
    </div>`;
  parts.wrap.appendChild(controls);
  const counts = () => controls.querySelectorAll("[data-cat]").forEach(btn => {
    const n = pts.filter(p => p.cat === btn.dataset.cat && (state.season === "all" || p.date.startsWith(state.season))).length;
    btn.querySelector("span").textContent = `${btn.dataset.text} (${n})`;
  });
  controls.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.season) {
      state.season = btn.dataset.season;
      controls.querySelectorAll("[data-season]").forEach(x => {
        const on = x === btn; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", String(on));
      });
    } else {
      const c = btn.dataset.cat;
      state.cats.has(c) ? state.cats.delete(c) : state.cats.add(c);
      const on = state.cats.has(c);
      btn.classList.toggle("is-on", on); btn.setAttribute("aria-pressed", String(on));
    }
    counts(); render(); hover.refresh();
    track("systems_chart_filter", {
      chart: "parlay-spray",
      filter: btn.dataset.season ? "season" : "grounders",
      value: btn.dataset.season ?? btn.dataset.text,
      on: btn.classList.contains("is-on")
    });
  });
  controls.addEventListener("pointerdown", e => e.stopPropagation());
  counts();
}

const KINDS = { "parlay-scatter": mountScatter, "parlay-spray": mountSpray };

export function mountChart(host) {
  const fn = KINDS[host.dataset.chart];
  if (!fn || host.classList.contains("is-live")) return;
  const picture = host.innerHTML;
  try { fn(host); } catch (err) {
    console.warn("chart failed, keeping the picture", err);
    host.innerHTML = picture;
    host.classList.remove("is-live");
  }
}
