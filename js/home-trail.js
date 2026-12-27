// ── Home trail: the walk drawn around the wheel ─────────────────────────────
// The wheel leaves empty space around it. Here the visitor's own trail fills it, drawn in
// the season the site is showing (js/sky.js trailSVG: winter sky, autumn
// leaves, spring grow, summer fireflies).
// Tapping the photo changes the season (js/radial.js, js/season.js), and the
// drawing changes with it.
//
// It is the same walk the sky page and sky.kk draw. On a phone it runs past
// the screen's sides, and a drag shows more; on a computer it folds into the
// space left and right of the wheel (see draw() below).
//
// On phones, one line sits under the wheel, "hold to drift", until the
// visitor has opened something. Then "back to <the last piece>" takes over,
// down in the bottom left under "clear trail" (js/trails.js), and travels
// there the same way a link does (the camera moves; it counts as a pick on
// the trail).
// Before anything is on the trail (a first visit, or after "clear trail")
// nothing is drawn: the trail only comes in once a piece is logged.
// The line is phones only (css/coordinates.css).

import { trailSVG, seasonFrom } from "./sky.js";
import { travelTo, nameOf }     from "./coordinates.js";
import { track }                from "./analytics.js";

const SVG = "http://www.w3.org/2000/svg";
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

const camera = document.getElementById("spaceCamera");
const radial = document.getElementById("radial");

let walk = { trail: [], last: null };
try { walk = window.kkTrail?.now() ?? readSaved(); } catch { walk = readSaved(); }

// if js/trails.js didn't load, read the trail straight from the browser
function readSaved() {
  try {
    const trail = JSON.parse(localStorage.getItem("kkTrail") ?? "[]");
    const list = Array.isArray(trail) ? trail : [];
    return { trail: list, last: list[list.length - 1] ?? null };
  } catch { return { trail: [], last: null }; }
}

// ── the drawing, behind the wheel ───────────────────────────────────────────
// It lives in the camera, centered where the wheel is, so it moves with the
// wheel when the view is dragged and steps away with it when a section opens.

const svg = camera && radial ? document.createElementNS(SVG, "svg") : null;
let drawn = "";   // what's drawn now, so the same drawing isn't redrawn

function seasonNow() {
  return seasonFrom(document.documentElement.dataset.season);
}

function draw() {
  if (!svg) return;

  const W = window.innerWidth, H = window.innerHeight;
  const wheel = radial.getBoundingClientRect().width / 2;
  if (!wheel) return;
  // nothing logged yet: nothing drawn (what was there fades out)
  if (!walk.trail.length) {
    if (!drawn) return;
    drawn = "";
    const old = [...svg.querySelectorAll(".home-trail-layer:not(.is-leaving)")];
    if (reduce.matches) { old.forEach(g => g.remove()); return; }
    old.forEach(g => { g.classList.add("is-leaving"); setTimeout(() => g.remove(), 600); });
    return;
  }

  const season = seasonNow();
  const key = [season, W, H, Math.round(wheel), reduce.matches, walk.trail.join(".")].join("|");
  if (key === drawn) return;
  drawn = key;

  svg.setAttribute("viewBox", `${-W / 2} ${-H / 2} ${W} ${H}`);
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);

  // The same walk as on the sky page, opened up around the wheel. On a tall
  // screen (a phone) it runs past the left and right edges: a drag brings the
  // rest into view before it springs back (js/radial.js). A wide screen folds
  // it into two fans, left and right, where there's room for every piece.
  const sideways = W > H;
  const outer = Math.max(wheel + 40, sideways ? W / 2 - 30 : Math.min(H / 2 - 48, W / 2 + 160));
  const fan = sideways
    ? Math.max(22, Math.min(50, Math.asin(Math.min(1, (H / 2 - 30) / outer)) * 180 / Math.PI))
    : 0;

  const motion = !reduce.matches;
  const markup = trailSVG(walk.trail, {
    season,
    cx: 0,
    cy: 0,
    inner: wheel + 8,              // starts just outside the wheel
    outer,
    unit: Math.min(1.1, Math.max(0.82, Math.min(W, H) / 390)),
    fan,
    sideways,
    reach: H / 2 - 48,             // connections stay on screen, top to bottom
    straight: true,                // winter's lines run straight (behind the wheel)
    motion
  });

  // the wheel is see-through, so the drawing leaves its circle empty
  svg.querySelector("#kkHomeTrailHole")?.setAttribute("r", (wheel + 1).toFixed(1));

  const layer = document.createElementNS(SVG, "g");
  layer.setAttribute("class", "home-trail-layer");
  layer.setAttribute("mask", "url(#kkHomeTrailMask)");
  layer.innerHTML = markup;

  // the old drawing fades out as the new one fades in (no fade with reduced motion)
  const old = [...svg.querySelectorAll(".home-trail-layer:not(.is-leaving)")];
  if (motion) {
    layer.classList.add("is-arriving");
    svg.append(layer);
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.remove("is-arriving")));
    old.forEach(g => {
      g.classList.add("is-leaving");
      setTimeout(() => g.remove(), 600);
    });
  } else {
    old.forEach(g => g.remove());
    svg.append(layer);
  }
}

// ── the line under the wheel ────────────────────────────────────────────────

const under = radial ? document.createElement("div") : null;
let back = null;   // the "back to" button, wherever it sits

function writeLine() {
  if (!under) return;
  const last = walk.last ?? walk.trail[walk.trail.length - 1] ?? null;
  const name = last ? nameOf(last) : "";
  if (!last || !name) {
    back?.remove();
    back = null;
    if (under.dataset.state === "drift") return;
    under.dataset.state = "drift";
    under.replaceChildren(Object.assign(document.createElement("span"), {
      className: "home-trail-hint",
      textContent: "hold to drift"
    }));
    return;
  }
  if (under.dataset.state === last && back?.isConnected) return;
  under.dataset.state = last;
  back?.remove();
  back = document.createElement("button");
  back.type = "button";
  back.className = "home-trail-back";
  back.append(Object.assign(document.createElement("span"), { textContent: `back to ${name}` }));
  back.setAttribute("aria-label", `back to ${name}`);
  const to = last;
  back.addEventListener("click", () => {
    track("back_to_click", { to });
    travelTo(to, "back-to");
  });
  // with "clear trail", bottom left; under the wheel only if that isn't there
  const tools = document.querySelector(".trail-tools");
  if (tools) {
    under.replaceChildren();
    tools.append(back);
  } else {
    under.replaceChildren(back);
  }
}

// ── setting up ──────────────────────────────────────────────────────────────

if (svg && under) {
  svg.setAttribute("class", "home-trail");
  svg.innerHTML = `<defs><mask id="kkHomeTrailMask" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">`
    + `<rect x="-5000" y="-5000" width="10000" height="10000" fill="#fff"/><circle id="kkHomeTrailHole" cx="0" cy="0" r="0" fill="#000"/></mask></defs>`;
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  camera.insertBefore(svg, radial);   // behind the wheel

  under.className = "home-trail-line";
  radial.append(under);

  draw();
  writeLine();

  // the trail grows (or is cleared)
  document.addEventListener("kk:trail", event => {
    walk = { trail: event.detail?.trail ?? [], last: event.detail?.last ?? null };
    draw();
    writeLine();
  });

  // the season changes: a tap on the photo, or the picker
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-season"] });

  // the screen changes size or turns, or the visitor changes their motion setting
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(draw, 150);
  });
  reduce.addEventListener?.("change", draw);

  // the wheel's size comes from CSS, which can settle a moment after load
  window.addEventListener("load", draw);
}
