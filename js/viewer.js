// kk viewer: a reusable theatre mode and zoom for any section of the site.
//
//   openTheatre(node, opts)        moves an existing element onto a dimmed, centered stage
//                                  and puts it back where it was on close
//   openGallery(items, start, o)   a picture lightbox with next/previous and zoom
//   enableImageZoom(box, img)      wheel / pinch / double-click / drag zoom on one picture
//   bindZoomGestures(el, api)      the same gestures for anything that can zoom itself
//   addZoomButtons(host, api)      + / − / reset buttons
//
// It loads its own stylesheet (css/viewer.css), so no page needs a new <link>.
// Esc, the × button or a click on the dimmed area closes the theatre.

const CSS_HREF = new URL("../css/viewer.css", import.meta.url).href;

function ensureCss() {
  if (document.querySelector("link[data-kk-viewer]")) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = CSS_HREF;
  l.dataset.kkViewer = "";
  document.head.appendChild(l);
}

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

// ── gestures ──────────────────────────────────────────────────────────────────
// api: { zoomAt(px, py, factor), pan(dx, dy), reset(), isZoomed() } with px/py and
// dx/dy in CSS pixels relative to el. Outside the theatre the wheel only zooms with
// Ctrl or ⌘ held (a trackpad pinch sends that too), so the page still scrolls.
export function bindZoomGestures(el, api, { wheel = "auto" } = {}) {
  ensureCss();
  el.classList.add("kk-zoomable");
  const sync = () => el.classList.toggle("is-zoomed", api.isZoomed());
  // in a sideways theatre the content is turned 90° clockwise, so screen x/y swap
  const turned = () => !!el.closest(".kk-theatre.is-rotated");
  const local = e => {
    const b = el.getBoundingClientRect();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    return turned() ? { x: y, y: b.width - x } : { x, y };
  };
  const onWheel = e => {
    const inTheatre = !!el.closest(".kk-theatre");
    if (wheel === "auto" && !inTheatre && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const p = local(e);
    api.zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)));
    sync();
  };
  const onDbl = e => {
    const p = local(e);
    if (api.isZoomed()) api.reset(); else api.zoomAt(p.x, p.y, 2.5);
    sync();
  };
  const pts = new Map();
  let last = null, pinch = null, moved = 0;
  const onDown = e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pts.set(e.pointerId, local(e));
    moved = 0;
    el.dataset.kkDragged = "";
    if (pts.size === 1) last = local(e);
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };
  const onMove = e => {
    if (!pts.has(e.pointerId)) return;
    const p = local(e);
    pts.set(e.pointerId, p);
    if (pts.size === 2 && pinch) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > 0) api.zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch);
      pinch = d;
      el.dataset.kkDragged = "1";
      sync();
      return;
    }
    if (pts.size === 1 && last && api.isZoomed()) {
      const dx = p.x - last.x, dy = p.y - last.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 4) {
        el.dataset.kkDragged = "1";
        el.classList.add("is-dragging");
        api.pan(dx, dy);
      }
      last = p;
    }
  };
  const onUp = e => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (!pts.size) { last = null; el.classList.remove("is-dragging"); }
  };
  el.addEventListener("wheel", onWheel, { passive: false });
  el.addEventListener("dblclick", onDbl);
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  for (const t of ["pointerup", "pointercancel", "pointerleave"]) el.addEventListener(t, onUp);
  sync();
  return {
    sync,
    destroy() {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("dblclick", onDbl);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      for (const t of ["pointerup", "pointercancel", "pointerleave"]) el.removeEventListener(t, onUp);
      el.classList.remove("kk-zoomable", "is-zoomed", "is-dragging");
    }
  };
}

// a drag that moved the view should not also count as a click
export const wasDrag = el => el?.dataset?.kkDragged === "1";

// target: a zoom api ({ zoomAt, pan, reset, isZoomed, el }) or a function that returns
// the api in use right now (or null, which hides the buttons). Call bar.update() when
// what the function returns may have changed.
export function addZoomButtons(host, target) {
  ensureCss();
  const current = () => (typeof target === "function" ? target() : target) || null;
  const bar = document.createElement("div");
  bar.className = "kk-zoom-buttons";
  bar.innerHTML = `
    <button type="button" data-z="out" aria-label="zoom out">−</button>
    <button type="button" data-z="in" aria-label="zoom in">+</button>
    <button type="button" data-z="reset" aria-label="reset zoom">⟲</button>`;
  bar.addEventListener("click", e => {
    const b = e.target.closest("button");
    const api = current();
    if (!b || !api) return;
    e.stopPropagation();
    const el = api.el ?? host;
    const r = el.getBoundingClientRect();
    if (b.dataset.z === "reset") api.reset();
    else api.zoomAt(r.width / 2, r.height / 2, b.dataset.z === "in" ? 1.5 : 1 / 1.5);
    el.classList.toggle("is-zoomed", api.isZoomed());
  });
  for (const t of ["pointerdown", "dblclick", "wheel"]) bar.addEventListener(t, e => e.stopPropagation());
  bar.update = () => { bar.hidden = !current(); };
  bar.update();
  host.appendChild(bar);
  return bar;
}

// ── zoom on one picture ───────────────────────────────────────────────────────
export function enableImageZoom(box, img, { buttons = false, max = 6 } = {}) {
  let s = 1, tx = 0, ty = 0;
  const apply = () => {
    img.style.transformOrigin = "0 0";
    img.style.transform = s === 1 ? "" : `translate(${tx}px, ${ty}px) scale(${s})`;
  };
  const bound = () => {
    const w = box.clientWidth, h = box.clientHeight;
    tx = clamp(tx, w - w * s, 0);
    ty = clamp(ty, h - h * s, 0);
  };
  const api = {
    zoomAt(px, py, f) {
      const ns = clamp(s * f, 1, max);
      tx = px - (px - tx) * (ns / s);
      ty = py - (py - ty) * (ns / s);
      s = ns;
      if (s === 1) { tx = 0; ty = 0; }
      bound(); apply();
    },
    pan(dx, dy) { tx += dx; ty += dy; bound(); apply(); },
    reset() { s = 1; tx = 0; ty = 0; apply(); box.classList.remove("is-zoomed"); },
    isZoomed: () => s > 1.001,
    el: box
  };
  box.classList.add("kk-zoom-box");
  img.draggable = false;
  const g = bindZoomGestures(box, api);
  const bar = buttons ? addZoomButtons(box, api) : null;
  return {
    ...api,
    destroy() { api.reset(); g.destroy(); bar?.remove(); box.classList.remove("kk-zoom-box"); }
  };
}

// ── theatre ───────────────────────────────────────────────────────────────────
// opts: { label, caption (html string), scopeClass (class(es) the moved node needs
// around it to keep its section's styles), ratio (width / height of the content, for
// sizing), onClose() }
let current = null;

export function openTheatre(node, opts = {}) {
  ensureCss();
  current?.close();
  const back = document.activeElement;
  // remember where the node lived so it can go back (a node made just for the
  // theatre has no home and is simply removed)
  const spot = node.parentNode ? document.createComment("kk-theatre") : null;
  spot && node.parentNode.insertBefore(spot, node);

  const root = document.createElement("div");
  root.className = "kk-theatre";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", opts.label ?? "viewer");
  root.style.setProperty("--kk-ratio", String(opts.ratio ?? 1.6));
  root.innerHTML = `
    <div class="kk-theatre-tools">
      <div class="kk-theatre-slot"></div>
      <button type="button" class="kk-theatre-rotate" aria-label="turn sideways" aria-pressed="false" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 4.5a7 7 0 0 1 8 0M16 4.5l-1.8-.3.4 1.8"/></svg>
        <span>sideways</span>
      </button>
      <button type="button" class="kk-theatre-close" aria-label="close">×</button>
    </div>
    <div class="kk-theatre-scope ${opts.scopeClass ?? ""}">
      <div class="kk-theatre-content"></div>
      <div class="kk-theatre-caption"${opts.caption ? "" : " hidden"}></div>
    </div>`;
  const content = root.querySelector(".kk-theatre-content");
  const tools = root.querySelector(".kk-theatre-slot");
  const rotateBtn = root.querySelector(".kk-theatre-rotate");
  const cap = root.querySelector(".kk-theatre-caption");
  if (opts.caption) cap.innerHTML = opts.caption;
  content.appendChild(node);
  document.body.appendChild(root);
  const prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  requestAnimationFrame(() => root.classList.add("is-open"));

  // sideways: on phones, show the piece turned for a landscape view. Android can lock
  // the screen to landscape in full screen; elsewhere the viewer itself turns 90°, so
  // the site behind it keeps its portrait layout.
  const coarse = window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth < 760;
  if (opts.rotate !== false && coarse) rotateBtn.hidden = false;
  let locked = false;
  const setTurned = on => {
    root.classList.toggle("is-rotated", on);
    rotateBtn.setAttribute("aria-pressed", String(on));
    rotateBtn.querySelector("span").textContent = on ? "upright" : "sideways";
    opts.onRotate?.(on);
  };
  rotateBtn.addEventListener("click", async () => {
    if (locked) {
      locked = false;
      try { screen.orientation.unlock(); } catch {}
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      rotateBtn.setAttribute("aria-pressed", "false");
      rotateBtn.querySelector("span").textContent = "sideways";
      return;
    }
    if (root.classList.contains("is-rotated")) { setTurned(false); return; }
    try {
      if (!root.requestFullscreen || !screen.orientation?.lock) throw new Error("no lock");
      await root.requestFullscreen();
      await screen.orientation.lock("landscape");
      locked = true;
      rotateBtn.setAttribute("aria-pressed", "true");
      rotateBtn.querySelector("span").textContent = "upright";
    } catch {
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      setTurned(true);
    }
  });

  const onKey = e => { if (e.key === "Escape") { e.preventDefault(); ctrl.close(); } };
  document.addEventListener("keydown", onKey);
  root.querySelector(".kk-theatre-close").addEventListener("click", () => ctrl.close());
  root.addEventListener("click", e => {
    if (e.target === root || e.target.classList.contains("kk-theatre-scope")) ctrl.close();
  });

  const ctrl = {
    root, content, tools,
    setCaption(html) {
      cap.innerHTML = html ?? "";
      cap.hidden = !html;
    },
    close() {
      if (current !== ctrl) return;
      current = null;
      document.removeEventListener("keydown", onKey);
      if (locked) { try { screen.orientation.unlock(); } catch {} }
      if (document.fullscreenElement === root) document.exitFullscreen?.().catch(() => {});
      if (spot) spot.replaceWith(node); else node.remove();
      root.remove();
      document.documentElement.style.overflow = prevOverflow;
      opts.onClose?.();
      if (back && document.contains(back)) back.focus?.({ preventScroll: true });
    }
  };
  current = ctrl;
  return ctrl;
}

// ── a picture lightbox built on the theatre ───────────────────────────────────
// items: [{ src, alt, caption (html) }]
export function openGallery(items, start = 0, opts = {}) {
  if (!items?.length) return null;
  let at = clamp(start, 0, items.length - 1), zoom = null;
  const stage = document.createElement("div");
  stage.className = "kk-gallery";
  stage.tabIndex = 0;
  stage.innerHTML = `
    <div class="kk-gallery-frame"><img alt=""></div>
    ${items.length > 1 ? `
      <button type="button" class="kk-gallery-step kk-gallery-step--prev" aria-label="previous">‹</button>
      <button type="button" class="kk-gallery-step kk-gallery-step--next" aria-label="next">›</button>
      <p class="kk-gallery-count"></p>` : ""}`;
  const frame = stage.querySelector(".kk-gallery-frame");
  const img = frame.querySelector("img");
  const holder = document.createElement("div");
  holder.appendChild(stage);
  let t = null;
  // every picture gets its own shape, so tall posters and squares fill the stage too
  // the next picture stays hidden until it has loaded and the stage has its shape,
  // so a square after a wide one never shows cut off for a moment
  const fitShape = () => {
    if (t && img.naturalWidth && img.naturalHeight) {
      t.root.style.setProperty("--kk-ratio", String(img.naturalWidth / img.naturalHeight));
    }
    img.style.visibility = "";
  };
  img.addEventListener("load", fitShape);
  img.addEventListener("error", () => { img.style.visibility = ""; });
  // "title · medium · size · year" reads better one item to a line
  const stack = html => (opts.stackInfo === false || !html ? html ?? "" :
    `<div class="kk-info">${html.split(" · ").map(x => `<span>${x}</span>`).join("")}</div>`);
  const show = n => {
    at = (n + items.length) % items.length;
    zoom?.reset();
    if (img.getAttribute("src") !== items[at].src) img.style.visibility = "hidden";
    img.src = items[at].src;
    img.alt = items[at].alt ?? "";
    if (img.complete) fitShape();
    const count = stage.querySelector(".kk-gallery-count");
    if (count) count.textContent = `${at + 1} / ${items.length}`;
    t?.setCaption(stack(items[at].caption ?? ""));
    opts.onChange?.(at);
  };
  stage.querySelector(".kk-gallery-step--prev")?.addEventListener("click", () => show(at - 1));
  stage.querySelector(".kk-gallery-step--next")?.addEventListener("click", () => show(at + 1));
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  t = openTheatre(holder, {
    label: opts.label ?? "picture viewer",
    ratio: opts.ratio ?? 1.5,
    scopeClass: opts.scopeClass,
    onClose: () => { zoom?.destroy(); opts.onClose?.(); }
  });
  zoom = enableImageZoom(frame, img);
  addZoomButtons(t.tools, zoom);
  show(at);
  stage.focus({ preventScroll: true });
  return { close: () => t.close(), show };
}
