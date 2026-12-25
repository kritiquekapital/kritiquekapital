// ── Home trail: the walk drawn around the wheel, on phones ─────────────────
// On a phone the wheel leaves empty space above and below it. Here the
// visitor's own trail fills it, drawn in the season the site is showing
// (js/sky.js trailSVG: winter sky, autumn web, spring grow, summer pulse).
// Tapping the photo changes the season (js/radial.js, js/season.js), and the
// drawing changes with it.
//
// Pieces keep their order around the circle (spreadAngleOf), not bunched into
// their slices like the wheel's ticks, gathered into the space above and
// below the wheel so nothing is squeezed against the sides of the screen.
// Lines and rings that reach past the sides just run off the screen.
//
// One line sits under the wheel: "hold to drift" until the visitor has opened
// something, then "back to <the last piece>", which travels there the same way
// a link does (the camera moves; it counts as a pick on the trail).
// Before anything is on the trail (a first visit, or after "clear trail")
// nothing is drawn: the trail only comes in once a piece is logged.
//
// Desktop is unchanged: none of this shows above 760px wide.

import { trailSVG, seasonFrom } from "./sky.js";
import { travelTo, nameOf }     from "./coordinates.js";

const SVG = "http://www.w3.org/2000/svg";
const phone = matchMedia("(max-width: 760px)");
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
  if (!phone.matches) { svg.replaceChildren(); drawn = ""; return; }

  const W = window.innerWidth, H = window.innerHeight;
  const wheel = radial.getBoundingClientRect().width / 2;
  if (!wheel) return;
  // nothing logged yet: nothing drawn (what was there fades out)
  if (!walk.trail.length) {
    if (!drawn) return;
    drawn = "";
    const old = [...svg.querySelectorAll(".home-trail-layer:not(.is-leaving)")];
    if (reduce.matches) { svg.replaceChildren(); return; }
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

  const motion = !reduce.matches;
  // a circle reaching into the empty space above and below the wheel; its sides
  // run off the screen, so the pieces gather in two fans, above and below,
  // narrow enough that every piece stays on screen
  const outer = Math.max(W / 2 - 14, H / 2 - 48);
  const fan = Math.max(22, Math.min(50, Math.asin(Math.min(1, (W / 2 - 18) / outer)) * 180 / Math.PI));
  const markup = trailSVG(walk.trail, {
    season,
    cx: 0,
    cy: 0,
    inner: wheel + 8,              // starts just outside the wheel
    outer,
    unit: Math.min(1.1, Math.max(0.82, W / 390)),
    fan,
    straight: true,                // winter's lines run straight (behind the wheel)
    motion
  });

  const layer = document.createElementNS(SVG, "g");
  layer.setAttribute("class", "home-trail-layer");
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
    svg.replaceChildren(layer);
  }
}

// ── the line under the wheel ────────────────────────────────────────────────

const under = radial ? document.createElement("div") : null;

function writeLine() {
  if (!under) return;
  const last = walk.last ?? walk.trail[walk.trail.length - 1] ?? null;
  const name = last ? nameOf(last) : "";
  if (!last || !name) {
    if (under.dataset.state === "drift") return;
    under.dataset.state = "drift";
    under.replaceChildren(Object.assign(document.createElement("span"), {
      className: "home-trail-hint",
      textContent: "hold to drift"
    }));
    return;
  }
  if (under.dataset.state === last) return;
  under.dataset.state = last;
  const back = document.createElement("button");
  back.type = "button";
  back.className = "home-trail-back";
  back.textContent = `back to ${name}`;
  back.setAttribute("aria-label", `back to ${name}`);
  back.addEventListener("click", () => travelTo(last));
  under.replaceChildren(back);
}

// ── setting up ──────────────────────────────────────────────────────────────

if (svg && under) {
  svg.setAttribute("class", "home-trail");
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
  phone.addEventListener?.("change", draw);
  reduce.addEventListener?.("change", draw);

  // the wheel's size comes from CSS, which can settle a moment after load
  window.addEventListener("load", draw);
}
