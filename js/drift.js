// ── Drift: getting lost on purpose ──────────────────────────────────────────
// Hold the photo in the center and let go to drift somewhere on the site.
// A quick tap still does what it always did (next season, or home when a
// section is open).
//
// - hold about half a second: you land on a main piece (a writing piece, a film
//   write-up, a systems project or a creative series)
// - keep holding past about a second: you land on a deep cut (one Marginalia
//   take, one design journal, a small world cinema card or a book on the shelf)
// - it favors pieces this visitor hasn't opened yet (it reads the trail)
// - "drift again" follows a thread from where you landed, or picks a new spot
//   if that piece has no thread
//
// Pieces come from the section data, so new ones join the drift by themselves.
// Music sits behind construction tape, so drift skips it for now.

import { travelTo, nameOf, samePlace } from "./coordinates.js";
import { threads }           from "./data/threads.js";
import { writingSection }    from "./sections/writing-section.js";
import { filmSection }       from "./sections/film-section.js";
import { systemsSection }    from "./sections/systems-section.js";
import { creativeSection }   from "./sections/creative-section.js";

const ARM_MS  = 450;    // held this long, it's a drift and not a tap
const DEEP_MS = 1200;   // held this long, it goes to a deep cut
const MOVE_PX = 12;     // moved this far, it's a drag, not a hold

// ── where drift can land ────────────────────────────────────────────────────

const main = [], deep = [];

(function listPlaces() {
  const walk = list => (list ?? []).forEach(entry => {
    if (!entry) return;
    if (entry.id) main.push(`writing/${entry.id}`);
    (entry.groups ?? []).forEach(group => (group.takes ?? []).forEach(take => {
      if (take?.id) deep.push(`writing/${take.id}`);
    }));
    (entry.books ?? []).forEach(book => { if (book?.id) deep.push(`writing/${book.id}`); });
    walk(entry.entries);
  });
  (writingSection.modules ?? []).forEach(module => walk(module.entries));

  (filmSection.modules ?? []).forEach(module => (module.groups ?? []).forEach(group => {
    (group.pieces ?? []).forEach(piece => main.push(`film/${group.id}/${piece.id}`));
    (group.list ?? []).forEach(card => {
      if (card.slug && !card.piece) deep.push(`film/${group.id}/${card.slug}`);
    });
  }));

  (systemsSection.modules ?? []).forEach(module => (module.entries ?? []).forEach(entry => {
    if (entry.id) main.push(`systems/${entry.id}`);
  }));

  (creativeSection.modules ?? []).forEach(module => (module.series ?? []).forEach(series => {
    if (series.id) main.push(`creative/${series.id}`);
  }));
})();

function opened() {
  try {
    const list = JSON.parse(localStorage.getItem("kkTrail") ?? "[]");
    return new Set(Array.isArray(list) ? list : []);
  } catch { return new Set(); }
}

let here = null;   // where the last drift landed

function pick(list) {
  const seen = opened();
  const fresh = list.filter(c => c !== here && !seen.has(c));
  const pool = fresh.length ? fresh : list.filter(c => c !== here);
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function threadFrom(coord) {
  const seen = opened();
  const next = [];
  threads.forEach(t => {
    if (!t) return;
    // (samePlace: a thread can name a creative series or piece either way)
    if (samePlace(t.a, coord)) next.push(t.b);
    else if (samePlace(t.b, coord) && !t.oneWay) next.push(t.a);
  });
  const ok = next.filter(c => !c.startsWith("music/"));
  const fresh = ok.filter(c => !seen.has(c));
  const pool = fresh.length ? fresh : ok;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

// ── landing, and "drift again" ──────────────────────────────────────────────

let bar = null;

function closeBar() { bar?.remove(); bar = null; }

function land(coord) {
  if (!coord) return;
  here = coord;
  travelTo(coord);

  closeBar();
  bar = document.createElement("aside");
  bar.className = "kk-route-bar kk-drift-bar";
  bar.setAttribute("aria-label", "drift");
  const title = document.createElement("p");
  title.className = "kk-route-title";
  title.textContent = "drifting";
  const note = document.createElement("p");
  note.className = "kk-route-note";
  note.textContent = nameOf(coord);
  const foot = document.createElement("div");
  foot.className = "kk-route-foot";
  const spacer = document.createElement("span");
  spacer.className = "kk-route-count";
  const stay = document.createElement("button");
  stay.type = "button";
  stay.className = "kk-route-off";
  stay.textContent = "stay here";
  const again = document.createElement("button");
  again.type = "button";
  again.className = "kk-route-next";
  again.textContent = "drift again";
  stay.addEventListener("click", closeBar);
  again.addEventListener("click", () => land(threadFrom(here) ?? pick(deep.includes(here) ? deep : main)));
  foot.append(spacer, stay, again);
  bar.append(title, note, foot);
  document.body.append(bar);
}

// ── holding the photo ───────────────────────────────────────────────────────

const hub = document.getElementById("centerHub");

if (hub) {
  const ring = document.createElement("span");
  ring.className = "drift-ring";
  ring.setAttribute("aria-hidden", "true");
  hub.append(ring);

  let press = null;          // { id, x, y, start, frame }
  let swallowClick = false;  // the click after a drift shouldn't also change the season

  const stop = () => {
    if (press?.frame) cancelAnimationFrame(press.frame);
    press = null;
    hub.classList.remove("is-drift-armed", "is-drift-deep");
    ring.style.setProperty("--drift", "0");
  };

  const tick = () => {
    if (!press) return;
    const held = performance.now() - press.start;
    ring.style.setProperty("--drift", String(Math.min(1, held / DEEP_MS)));
    hub.classList.toggle("is-drift-armed", held >= ARM_MS);
    hub.classList.toggle("is-drift-deep", held >= DEEP_MS);
    press.frame = requestAnimationFrame(tick);
  };

  hub.addEventListener("pointerdown", event => {
    if (event.button > 0) return;
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, start: performance.now(), frame: 0 };
    press.frame = requestAnimationFrame(tick);
  });

  hub.addEventListener("pointermove", event => {
    if (press && event.pointerId === press.id && Math.hypot(event.clientX - press.x, event.clientY - press.y) > MOVE_PX) stop();
  });

  hub.addEventListener("pointerup", event => {
    if (!press || event.pointerId !== press.id) return;
    const held = performance.now() - press.start;
    stop();
    if (held < ARM_MS) return;   // a tap: leave it to the usual click
    swallowClick = true;
    setTimeout(() => { swallowClick = false; }, 500);
    land(pick(held >= DEEP_MS && deep.length ? deep : main));
  });

  ["pointercancel", "pointerleave"].forEach(type => hub.addEventListener(type, event => {
    if (press && event.pointerId === press.id) stop();
  }));

  // runs before the photo's own click handler, so a drift doesn't change the season too
  document.addEventListener("click", event => {
    if (!swallowClick || !(event.target instanceof Element) || !event.target.closest("#centerHub")) return;
    swallowClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  // phones: no image menu or text selection on a long press
  hub.addEventListener("contextmenu", event => event.preventDefault());
}
