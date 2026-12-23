// ── Coordinates: every piece has a place, and a link can travel to it ───────
// A coordinate is "section/piece", like "writing/turk-in-the-machine-essay",
// "film/ukraine/ukrainian-trilogy" or "systems/chandler-simpson-parlay".
// A section alone ("music") just opens that section.
//
// kritiquekapital.com/#writing/turk-in-the-machine-essay loads the wheel first,
// then the camera travels to the piece. The address bar goes back to plain
// right away, so browsing never changes it. A coordinate that doesn't exist
// opens the wheel (or just its section), never an error.
//
// Anything on the site can travel: travelTo("writing/...") or dispatch
// "kk:travel" with { to: "writing/..." } on document.
//
// Ids are the ones already in js/sections/*.js. Keep them stable once a link
// has been shared, or the link will only reach the section.

const SITE = "https://kritiquekapital.com/";
const SECTIONS = ["writing", "film", "systems", "music", "creative", "resume"];
const WAIT_FOR_WHEEL = 1100;   // the wheel and greeting settle first
const WAIT_FOR_PANEL = 550;    // then the section opens before the piece does

const slug = text => String(text ?? "").trim().toLowerCase()
  .replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function parse(coord) {
  const parts = String(coord ?? "").replace(/^#?\/?/, "").split("/")
    .map(p => { try { return decodeURIComponent(p).trim(); } catch { return ""; } })
    .filter(Boolean);
  const section = (parts.shift() ?? "").toLowerCase();
  return SECTIONS.includes(section) ? { section, rest: parts } : null;
}

const panelOf = section => document.querySelector(`.section-panel[data-section="${section}"]`);

// each section knows how to open one of its pieces; unknown ids do nothing,
// so the reader is left in the section
const openPiece = {
  writing([id]) {
    if (!id) return;
    panelOf("writing")?.querySelector(".writing-feature-module")
      ?.dispatchEvent(new CustomEvent("writing:open", { detail: { id } }));
  },

  film([group, id]) {
    if (!group) return;
    const reel = panelOf("film")?.querySelector(".film-reel");
    const groupEl = reel?.querySelector(`[data-reel-group="${CSS.escape(group)}"]`);
    if (!groupEl) return;
    const detail = { group };
    if (id && groupEl.querySelector(`[data-reel-piece="${CSS.escape(id)}"]`)) detail.piece = id;
    else if (id && groupEl.querySelector(`[data-reel-card="${CSS.escape(id)}"]`)) detail.card = id;
    document.dispatchEvent(new CustomEvent("film:goto", { detail }));
  },

  systems([id]) {
    if (!id) return;
    panelOf("systems")?.querySelector(".systems-project-grid-module")
      ?.dispatchEvent(new CustomEvent("systems:open", { detail: { id } }));
  },

  creative([series]) {
    if (!series) return;
    const tab = [...(panelOf("creative")?.querySelectorAll(".slideshow-series-tab") ?? [])]
      .find(t => slug(t.textContent) === slug(series));
    tab?.click();
  }
};

export function travelTo(coord) {
  const place = parse(coord);
  if (!place) return false;   // not a place on the map: stay on the wheel
  document.dispatchEvent(new CustomEvent("kk:open-section", { detail: { section: place.section } }));
  const open = openPiece[place.section];
  if (open && place.rest.length) setTimeout(() => open(place.rest), WAIT_FOR_PANEL);
  return true;
}

// read a coordinate from the address, then put the address back to plain
function takeFromAddress() {
  const hash = location.hash;
  if (!hash || hash.length < 2) return null;
  history.replaceState(history.state, "", location.pathname + location.search);
  return hash.slice(1);
}

// ── Copy link ───────────────────────────────────────────────────────────────
// A small "copy link" sits on each writing piece, film write-up and systems
// project. It copies kritiquekapital.com/#<coordinate>.

const linkFor = coord => SITE + "#" + coord.split("/").map(encodeURIComponent).join("/");

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const area = Object.assign(document.createElement("textarea"), { value: text });
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.append(area);
    area.select();
    const ok = document.execCommand?.("copy");
    area.remove();
    ok ? resolve() : reject(new Error("copy failed"));
  });
}

function copyButton(coord) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "kk-copy-link";
  button.dataset.kkCopy = coord;
  button.setAttribute("aria-label", "copy a link to this piece");
  button.textContent = "copy link";
  return button;
}

function place(container, coord, where = "append") {
  if (!container || !coord) return;
  const old = container.querySelector(":scope > .kk-copy-link");
  if (old?.dataset.kkCopy === coord) return;
  old?.remove();
  const button = copyButton(coord);
  where === "after" ? container.after(button) : container.append(button);
}

function decorate() {
  // writing: the open piece (its id is set on the stage when it renders)
  const stage = panelOf("writing")?.querySelector(".writing-stage-shell");
  const writingId = stage?.dataset.writingOpen;
  const inner = stage?.querySelector(".writing-meta-inner");
  if (inner && writingId && !inner.querySelector(`[data-kk-copy="writing/${CSS.escape(writingId)}"]`)) {
    inner.querySelectorAll(".kk-copy-link").forEach(old => old.remove());
    const fields = inner.querySelector(".writing-meta-fields");
    const button = copyButton(`writing/${writingId}`);
    fields ? fields.after(button) : inner.append(button);
  }

  // film: each full write-up
  panelOf("film")?.querySelectorAll("[data-reel-group] [data-reel-piece]").forEach(piece => {
    const group = piece.closest("[data-reel-group]")?.dataset.reelGroup;
    const meta = piece.querySelector(".reel-meta");
    if (group && meta) place(meta, `film/${group}/${piece.dataset.reelPiece}`);
  });

  // systems: the open project page
  const detail = panelOf("systems")?.querySelector(".systems-detail-shell.is-active");
  const systemsId = detail?.dataset.systemsOpen;
  const title = detail?.querySelector(".systems-detail-title");
  if (title && systemsId && title.nextElementSibling?.dataset?.kkCopy !== `systems/${systemsId}`) {
    if (title.nextElementSibling?.classList.contains("kk-copy-link")) title.nextElementSibling.remove();
    title.after(copyButton(`systems/${systemsId}`));
  }
}

function bindCopy() {
  document.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-kk-copy]") : null;
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    copyText(linkFor(button.dataset.kkCopy))
      .then(() => { button.textContent = "copied"; button.classList.add("is-copied"); })
      .catch(() => { button.textContent = "couldn't copy"; })
      .finally(() => setTimeout(() => { button.textContent = "copy link"; button.classList.remove("is-copied"); }, 1600));
  });
}

// ── Start ───────────────────────────────────────────────────────────────────

function init() {
  bindCopy();

  let pending = 0;
  const observer = new MutationObserver(() => {
    if (pending) return;
    pending = requestAnimationFrame(() => { pending = 0; decorate(); });
  });
  ["writing", "film", "systems"].forEach(section => {
    const panel = panelOf(section);
    if (panel) observer.observe(panel, { childList: true, subtree: true });
  });
  decorate();

  document.addEventListener("kk:travel", event => travelTo(event.detail?.to));

  const first = takeFromAddress();
  if (first) setTimeout(() => travelTo(first), WAIT_FOR_WHEEL);

  window.addEventListener("hashchange", () => {
    const coord = takeFromAddress();
    if (coord) travelTo(coord);
  });
}

init();
