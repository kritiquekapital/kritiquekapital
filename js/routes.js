// ── Guided routes ───────────────────────────────────────────────────────────
// kritiquekapital.com/#route/<name> walks a reader through the stops listed in
// js/data/routes.js. A small bar shows the stop's note, "2 of 3", next, and
// "wander off", which leaves the route wherever they are.
//
// kritiquekapital.com/#route-builder opens a hidden builder: in builder mode a
// piece's "copy link" adds it as the next stop. Type the notes, then copy the
// finished block into js/data/routes.js.

import { routes }                           from "./data/routes.js";
import { travelTo, placeExists, nameOf }    from "./coordinates.js";

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

// ── The route bar ───────────────────────────────────────────────────────────

let bar = null;

function closeBar() {
  bar?.remove();
  bar = null;
}

function startRoute(route, name = "") {
  const stops = (route?.stops ?? []).filter(stop => stop && placeExists(stop.go));
  if (!stops.length) return false;   // nothing left to visit: stay on the wheel
  closeBar();

  bar = el("aside", "kk-route-bar");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "guided route");
  const head  = el("p", "kk-route-title", route.title ?? name.replace(/-/g, " "));
  const note  = el("p", "kk-route-note");
  const foot  = el("div", "kk-route-foot");
  const count = el("span", "kk-route-count");
  const next  = el("button", "kk-route-next");
  const off   = el("button", "kk-route-off", "wander off");
  next.type = off.type = "button";
  foot.append(count, off, next);
  bar.append(head, note, foot);
  document.body.append(bar);

  let at = 0;
  const show = () => {
    const stop = stops[at];
    note.textContent = stop.note ?? nameOf(stop.go);
    count.textContent = `${at + 1} of ${stops.length}`;
    next.textContent = at < stops.length - 1 ? "next →" : "done";
    travelTo(stop.go, "route");
  };

  next.addEventListener("click", () => {
    if (at < stops.length - 1) { at += 1; show(); }
    else closeBar();
  });
  off.addEventListener("click", closeBar);

  show();
  return true;
}

document.addEventListener("kk:route", event => {
  const name = String(event.detail?.name ?? "");
  const route = Object.prototype.hasOwnProperty.call(routes, name) ? routes[name] : null;
  startRoute(route, name);   // an unknown route just leaves the wheel open
});

// ── The hidden builder ──────────────────────────────────────────────────────

let builder = null;

function openBuilder() {
  if (builder) return;
  const state = { name: "", title: "", stops: [] };

  builder = el("aside", "kk-route-builder");
  builder.setAttribute("aria-label", "route builder");
  const top = el("div", "kk-rb-top");
  top.append(el("p", "kk-rb-heading", "route builder"));
  const close = el("button", "kk-rb-close", "close");
  close.type = "button";
  top.append(close);

  const help = el("p", "kk-rb-help", "Click \"copy link\" on a piece to add it as the next stop, or add the section that's open.");
  const nameIn  = Object.assign(el("input", "kk-rb-input"), { placeholder: "name, like supply-chain" });
  const titleIn = Object.assign(el("input", "kk-rb-input"), { placeholder: "title the reader sees, like start here" });
  const list = el("ol", "kk-rb-stops");
  const addSection = el("button", "kk-rb-add", "add the open section");
  const out = el("textarea", "kk-rb-out");
  out.readOnly = true;
  const actions = el("div", "kk-rb-actions");
  const copy = el("button", "kk-rb-copy", "copy block");
  const tryIt = el("button", "kk-rb-try", "try it");
  addSection.type = copy.type = tryIt.type = "button";
  actions.append(tryIt, copy);
  builder.append(top, help, nameIn, titleIn, list, addSection, out, actions);
  document.body.append(builder);
  document.body.classList.add("is-building-route");

  const slugName = () => (state.name || "my-route").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "my-route";

  const render = () => {
    list.replaceChildren(...state.stops.map((stop, i) => {
      const li = el("li", "kk-rb-stop");
      li.append(el("span", "kk-rb-stop-name", nameOf(stop.go)), el("code", "kk-rb-stop-go", stop.go));
      const noteIn = Object.assign(el("input", "kk-rb-input kk-rb-note"), { placeholder: "note at this stop", value: stop.note ?? "" });
      noteIn.addEventListener("input", () => { stop.note = noteIn.value; write(); });
      const up = el("button", "kk-rb-mini", "↑");
      const remove = el("button", "kk-rb-mini", "×");
      up.type = remove.type = "button";
      up.setAttribute("aria-label", "move up");
      remove.setAttribute("aria-label", "remove stop");
      up.addEventListener("click", () => { if (i > 0) { state.stops.splice(i - 1, 0, ...state.stops.splice(i, 1)); render(); } });
      remove.addEventListener("click", () => { state.stops.splice(i, 1); render(); });
      li.append(noteIn, up, remove);
      return li;
    }));
    write();
  };

  const write = () => {
    const stops = state.stops.map(stop => {
      const parts = [`go: ${JSON.stringify(stop.go)}`];
      if (stop.note?.trim()) parts.push(`note: ${JSON.stringify(stop.note.trim())}`);
      return `    { ${parts.join(", ")} }`;
    });
    out.value =
`  ${JSON.stringify(slugName())}: {
    title: ${JSON.stringify(state.title.trim() || "start here")},
    stops: [
${stops.join(",\n")}
    ]
  },
// link: kritiquekapital.com/#route/${slugName()}`;
  };

  nameIn.addEventListener("input", () => { state.name = nameIn.value; write(); });
  titleIn.addEventListener("input", () => { state.title = titleIn.value; write(); });

  addSection.addEventListener("click", () => {
    const open = document.querySelector(".section-panel.is-active")?.dataset.section;
    if (!open) return;
    // in creative, the series that's showing is the stop
    const series = open === "creative"
      ? document.querySelector(".section-panel.is-active .slideshow-series-tab.is-active")?.textContent
      : null;
    const go = series ? `creative/${series.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}` : open;
    state.stops.push({ go, note: "" });
    render();
  });

  // in builder mode, "copy link" on a piece adds it as a stop instead
  const capture = event => {
    const button = event.target instanceof Element ? event.target.closest("[data-kk-copy]") : null;
    if (!button || builder?.contains(button)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    state.stops.push({ go: button.dataset.kkCopy, note: "" });
    render();
    button.textContent = "added";
    setTimeout(() => { button.textContent = "copy link"; }, 1200);
  };
  document.addEventListener("click", capture, true);

  copy.addEventListener("click", () => {
    const done = () => { copy.textContent = "copied"; setTimeout(() => { copy.textContent = "copy block"; }, 1400); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(out.value).then(done, () => { out.select(); });
    else { out.select(); document.execCommand?.("copy"); done(); }
  });

  tryIt.addEventListener("click", () => startRoute({ title: state.title.trim() || "start here", stops: state.stops }, slugName()));

  close.addEventListener("click", () => {
    document.removeEventListener("click", capture, true);
    document.body.classList.remove("is-building-route");
    builder.remove();
    builder = null;
  });

  render();
}

document.addEventListener("kk:route-builder", openBuilder);
