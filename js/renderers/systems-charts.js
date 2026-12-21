// Interactive charts for project slides. A slide with `interactive: "<kind>"` keeps its
// picture as a fallback; once the deck is bound, mountChart swaps in a live SVG.
// Hover (or tap) a dot for its details. No libraries: plain SVG and pointer events.
import { parlayData } from "../data/simpson-parlay.js";

const NS = "http://www.w3.org/2000/svg";
const VW = 1000, VH = 625;
const C = {
  bg: "#0c0d11", grid: "#262a35", axis: "#3a3f4c", text: "#f5f7fb", text2: "#c9cfdb", muted: "#9aa3b5",
  accent: "#8fd6ff", ref: "#efc488", other: "#5d6577", otherEdge: "#aab2c3"
};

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

const signed = (v, digits = 3) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(digits).replace(/^0/, "")}`;

function rows(kind) {
  const f = parlayData.fields[kind];
  return parlayData[kind].map(r => Object.fromEntries(f.map((k, i) => [k, r[i]])));
}

// ── shared shell: svg + tooltip, nearest-point hover and tap ─────────────────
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

function bindHover({ wrap, svg, tip }, points, render, onPick = () => {}) {
  // points: [{x, y, r, ...}] in viewBox units
  let pinned = null;
  const toView = e => {
    const b = svg.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width * VW, y: (e.clientY - b.top) / b.height * VH, b };
  };
  const nearest = (x, y, reach) => {
    let best = null, bd = Infinity;
    for (const p of points) {
      if (p.hidden) continue;
      const d = Math.hypot(p.x - x, p.y - y) - p.r;
      if (d < bd) { bd = d; best = p; }
    }
    return bd <= reach ? best : null;
  };
  const show = p => {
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
    if (e.pointerType !== "mouse" || pinned) return;
    const v = toView(e);
    show(nearest(v.x, v.y, 18));
  });
  svg.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && !pinned) show(null); });
  svg.addEventListener("click", e => {
    const v = toView(e);
    const p = nearest(v.x, v.y, e.pointerType === "mouse" ? 18 : 34);
    pinned = p && p !== pinned ? p : null;
    show(pinned);
  });
  return { show: p => { pinned = p; show(p); } };
}

// ── parlay leaders: sprint speed vs grounder gap ─────────────────────────────
function mountScatter(host) {
  const hitters = rows("hitters");
  const parts = shell(host, "Scatter of sprint speed against grounder gap for 239 hitters. Hover or tap a dot for details.");
  const { svg } = parts;
  const m = { l: 78, r: 26, t: 30, b: 62 };
  const x0 = 23.8, x1 = 30.45, y0 = -0.13, y1 = 0.125;
  const X = v => m.l + (v - x0) / (x1 - x0) * (VW - m.l - m.r);
  const Y = v => VH - m.b - (v - y0) / (y1 - y0) * (VH - m.t - m.b);

  for (const v of [-0.1, -0.05, 0, 0.05, 0.1]) {
    el("line", { x1: m.l, x2: VW - m.r, y1: Y(v), y2: Y(v), class: "sc-grid" }, svg);
    label(svg, m.l - 10, Y(v) + 5, v === 0 ? "0" : signed(v, 2), "sc-tick", { "text-anchor": "end" });
  }
  for (let v = 24; v <= 30; v++) label(svg, X(v), VH - m.b + 26, String(v), "sc-tick", { "text-anchor": "middle" });
  label(svg, (m.l + VW - m.r) / 2, VH - 10, "sprint speed (feet per second)", "sc-axis", { "text-anchor": "middle" });
  label(svg, 18, (m.t + VH - m.b) / 2, "grounder gap: expected minus actual out rate", "sc-axis",
    { "text-anchor": "middle", transform: `rotate(-90 18 ${(m.t + VH - m.b) / 2})` });

  const { k, b } = parlayData.fit;
  const fx0 = 24.05, fx1 = 30.15;
  el("line", { x1: X(fx0), y1: Y(k * fx0 + b), x2: X(fx1), y2: Y(k * fx1 + b), class: "sc-fit" }, svg);
  const ang = Math.atan2(Y(k * 25 + b) - Y(k * 24.2 + b), X(25) - X(24.2)) * 180 / Math.PI;
  label(svg, X(24.25), Y(k * 24.25 + b) - 9, "what speed alone predicts", "sc-fit-label",
    { transform: `rotate(${ang} ${X(24.25)} ${Y(k * 24.25 + b) - 9})` });

  const R = o => 3 + Math.sqrt(Math.max(o, 0.5)) * 1.9;
  const pts = hitters.map(h => ({ ...h, x: X(h.speed), y: Y(h.gap), r: R(h.outsBeaten) }))
    .sort((a, c) => c.r - a.r);
  const g = el("g", {}, svg);
  for (const p of pts) {
    p.node = el("circle", { cx: p.x, cy: p.y, r: p.r, class: p.isSimpson ? "sc-dot sc-dot--me" : "sc-dot" }, g);
  }
  const me = pts.find(p => p.isSimpson);
  svg.appendChild(me.node);
  label(svg, me.x + me.r + 8, me.y + 5, "Simpson", "sc-me-label");
  const hl = el("circle", { r: 0, class: "sc-ring" }, svg);
  const nameTag = label(svg, 0, 0, "", "sc-name");

  const hover = bindHover(parts, pts, p => `
      <p class="tip-name">${p.name}</p>
      <p><b>${signed(p.gap)}</b> grounder gap · ${p.speed.toFixed(1)} ft/s</p>
      <p><b>${p.outsBeaten.toFixed(1)}</b> outs beaten on ${p.grounders} grounders (#${p.rank} of ${pts.length})</p>
      <p>on sure outs: ${signed(p.gapOnSureOuts)} over ${p.sureOuts}</p>`,
    p => {
      if (!p || p.isSimpson) { hl.setAttribute("r", 0); nameTag.textContent = ""; return; }
      hl.setAttribute("cx", p.x); hl.setAttribute("cy", p.y); hl.setAttribute("r", p.r + 3);
      const right = p.x < VW - 170;
      nameTag.textContent = p.short;
      nameTag.setAttribute("x", right ? p.x + p.r + 7 : p.x - p.r - 7);
      nameTag.setAttribute("y", p.y + 5);
      nameTag.setAttribute("text-anchor", right ? "start" : "end");
    });

  // find a hitter
  const find = document.createElement("div");
  find.className = "systems-chart-find";
  const id = `sc-find-${Math.random().toString(36).slice(2, 7)}`;
  find.innerHTML = `<label class="sr-only" for="${id}">find a hitter</label>
    <input id="${id}" type="search" placeholder="find a hitter" list="${id}-list" autocomplete="off">
    <datalist id="${id}-list">${hitters.map(h => `<option value="${h.name}">`).join("")}</datalist>`;
  parts.wrap.appendChild(find);
  const input = find.querySelector("input");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { hover.show(null); return; }
    const hit = pts.find(p => p.name.toLowerCase() === q) ||
      (q.length >= 3 ? pts.find(p => p.name.toLowerCase().includes(q)) : null);
    hover.show(hit || null);
  });
  label(svg, VW - m.r, m.t - 8, "hover or tap a dot", "sc-hint", { "text-anchor": "end" });
}

// ── where the parlay pays: Simpson's grounders by direction and exit velocity ──
function mountSpray(host) {
  const all = rows("grounders").map(g => {
    const safe = g.result !== "out";
    return { ...g, cat: safe && g.xOut >= 0.7 ? "beat" : safe ? "safe" : "out" };
  });
  const parts = shell(host, "Fan chart of Simpson's bases-empty grounders by direction and exit velocity. Hover or tap a dot for details.");
  const { svg } = parts;
  const hx = VW / 2, hy = 596, rmax = 448, rmin = 36;
  const R = ev => rmin + (Math.min(Math.max(ev, 40), 110) - 40) / 70 * (rmax - rmin);
  const pos = (r, deg) => [hx + r * Math.cos(deg * Math.PI / 180), hy - r * Math.sin(deg * Math.PI / 180)];
  const arc = r => {
    const [ax, ay] = pos(r, 135), [bx, by] = pos(r, 45);
    return `M${ax},${ay} A${r},${r} 0 0 1 ${bx},${by}`;
  };
  for (const ev of [60, 80, 100]) {
    el("path", { d: arc(R(ev)), class: "sp-ring" }, svg);
    const [lx, ly] = pos(R(ev), 45);
    label(svg, lx + 10, ly + 4, ev === 100 ? "100 mph off the bat" : `${ev} mph`, "sp-ring-label");
  }
  for (const d of [45, 135]) {
    const [ex, ey] = pos(rmax + 6, d);
    el("line", { x1: hx, y1: hy, x2: ex, y2: ey, class: "sp-line" }, svg);
  }
  for (const [d, name] of [[135, "3B"], [90, "2B"], [45, "1B"]]) {
    const [bx, by] = pos(rmax + 30, d);
    el("rect", { x: bx - 7, y: by - 7, width: 14, height: 14, transform: `rotate(45 ${bx} ${by})`, class: "sp-base" }, svg);
    label(svg, bx, by - 16, name, "sp-base-label", { "text-anchor": "middle" });
  }
  el("rect", { x: hx - 7, y: hy - 7, width: 14, height: 14, transform: `rotate(45 ${hx} ${hy})`, class: "sp-base" }, svg);

  const g = el("g", {}, svg);
  const order = { out: 0, safe: 1, beat: 2 };
  const pts = all.map(p => {
    const deg = 90 - Math.max(Math.min(p.spray, 44), -44);
    const [x, y] = pos(R(p.ev), deg);
    return { ...p, x, y, r: p.cat === "beat" ? 7 : p.cat === "safe" ? 5.5 : 4 };
  }).sort((a, b) => order[a.cat] - order[b.cat]);
  for (const p of pts) p.node = el("circle", { cx: p.x, cy: p.y, r: p.r, class: `sp-dot sp-dot--${p.cat}` }, g);
  const ring = el("circle", { r: 0, class: "sc-ring" }, svg);

  const fmtDate = s => new Date(`${s}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const outcome = { out: "Out", hit: "Safe: hit", roe: "Safe: reached on an error" };
  bindHover(parts, pts, p => `
      <p class="tip-name">${fmtDate(p.date)}</p>
      <p><b>${outcome[p.result] ?? "Safe"}</b>${p.cat === "beat" ? " on a likely out" : ""}</p>
      <p>${p.ev.toFixed(1)} mph off the bat · launch ${p.la}°</p>
      <p>league turns it into an out ${Math.round(p.xOut * 100)}% of the time</p>`,
    p => {
      if (!p) { ring.setAttribute("r", 0); return; }
      ring.setAttribute("cx", p.x); ring.setAttribute("cy", p.y); ring.setAttribute("r", p.r + 3);
    });

  // filters: season and which dots show
  const state = { season: "all", cats: new Set(["beat", "safe", "out"]) };
  const apply = () => {
    for (const p of pts) {
      p.hidden = !state.cats.has(p.cat) || (state.season !== "all" && !p.date.startsWith(state.season));
      p.node.style.display = p.hidden ? "none" : "";
    }
    const n = c => pts.filter(p => p.cat === c && !(state.season !== "all" && !p.date.startsWith(state.season))).length;
    controls.querySelectorAll("[data-cat]").forEach(b => {
      b.querySelector("span").textContent = `${b.dataset.text} (${n(b.dataset.cat)})`;
    });
  };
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
  controls.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.season) {
      state.season = b.dataset.season;
      controls.querySelectorAll("[data-season]").forEach(x => {
        const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", String(on));
      });
    } else {
      const c = b.dataset.cat;
      state.cats.has(c) ? state.cats.delete(c) : state.cats.add(c);
      const on = state.cats.has(c);
      b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on));
    }
    apply();
  });
  apply();
  label(svg, VW - 26, 22, "hover or tap a dot", "sc-hint", { "text-anchor": "end" });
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
