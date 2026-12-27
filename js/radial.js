import { track, identifySession, bindScrollDepth, trackPageLoad, bindPageTracking } from "./analytics.js";
import { setActiveSection, activeSection as getActive } from "./state.js";
import { escapeHTML }                    from "./utils.js";
import { renderModule }                  from "./renderers/module.js";
import { renderHeaderActions, renderHomeButton } from "./renderers/text.js";
import { buildResumePanel }              from "./renderers/resume.js";
import {
  clearRegistries,
  initSlideshows,
  initPosterStudies,
  updateSlideDescriptionModules
} from "./renderers/slideshow.js";
import { initFilmCollectionBrowsers }    from "./renderers/film-browser.js";

import { systemsSection } from "./sections/systems-section.js";
import { creativeSection }  from "./sections/creative-section.js";
import { musicSection }     from "./sections/music-section.js";
import { resumeSection }    from "./sections/resume-section.js";
import { filmSection }      from "./sections/film-section.js";
import { writingSection }   from "./sections/writing-section.js";
import { initSlicePreviews } from "./slice-previews.js";

// ── DOM refs ──────────────────────────────────────────────────────────────────

const root        = document.documentElement;
const radial      = document.getElementById("radial");
const centerHub   = document.getElementById("centerHub");
const spaceView   = document.querySelector(".space-view");
const spaceCamera = document.querySelector(".space-camera");

const slices = [...document.querySelectorAll(".slice-group")];
const labels = [...document.querySelectorAll(".slice-label")];
const panels = [...document.querySelectorAll(".section-panel")];

// ── Section content map ───────────────────────────────────────────────────────

const sectionContent = {
  systems: systemsSection,
  creative:  creativeSection,
  music:     musicSection,
  resume:    resumeSection,
  film:      filmSection,
  writing:   writingSection
};

let sectionOpenTime = null;

// ── Camera state ──────────────────────────────────────────────────────────────

const baseCamera = { x: 0, y: 0 };
const panOffset  = { x: 0, y: 0 };

const desktopCameraTargets = {
  1: { x:    0, y:  250 },
  2: { x: -320, y:  400 },
  3: { x: -320, y: -180 },
  4: { x:  850, y: -410 },
  5: { x:  620, y:  200 },
  6: { x:  360, y: -700 }
};

const mobileCameraTargets = {
  1: { x:    0, y:  220 },
  2: { x: -205, y:  175 },
  3: { x: -205, y: -160 },
  4: { x:   92, y:  -88 },
  5: { x:  205, y:  175 },
  6: { x:  205, y: -160 }
};

function getCameraTargets() {
  return window.innerWidth <= 760 ? mobileCameraTargets : desktopCameraTargets;
}

// The camera's own transform is set directly. (Changing a variable on the root
// made the browser restyle the whole page on every frame of a drag.)
function applyCombinedCamera() {
  if (!spaceCamera) return;
  const x = baseCamera.x + panOffset.x;
  const y = baseCamera.y + panOffset.y;
  spaceCamera.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
}

// Nudge from screen center to the center of the area between the notch / island
// and the home indicator. 0 on screens that have neither.
function getSafeOffset() {
  const styles = getComputedStyle(root);
  const read   = name => parseFloat(styles.getPropertyValue(name)) || 0;
  return (read("--safe-top") - read("--safe-bottom")) / 2;
}

function setBaseCamera(slot) {
  if (!slot) {
    baseCamera.x = 0;
    baseCamera.y = getSafeOffset();
    applyCombinedCamera();
    return;
  }

  const panel = document.querySelector(`.section-panel[data-slot="${slot}"]`);
  if (!panel) return;

  const panelRect = panel.getBoundingClientRect();

  // Panel center relative to the camera's own center. Both move together, so
  // this stays correct even if the camera is mid-animation (e.g. a phone
  // rotating, or Safari's toolbar collapsing while a section is open).
  const cameraRect = spaceCamera.getBoundingClientRect();
  const panelX = (panelRect.left + panelRect.width  / 2) - (cameraRect.left + cameraRect.width  / 2);
  const panelY = (panelRect.top  + panelRect.height / 2) - (cameraRect.top  + cameraRect.height / 2);

  baseCamera.x = -panelX - panOffset.x;
  baseCamera.y = -panelY - panOffset.y + getSafeOffset();
  applyCombinedCamera();
}

// ── Drag with spring-back ────────────────────────────────────────────────────
// A drag pulls the view along with growing resistance (the further you pull, the
// less it moves), and letting go springs it back to where it was.
// It follows the finger one to one for a good stretch, then gives a little.
const PAN_FREE = 160;      // px that move freely with the finger
const PAN_GIVE = 0.55;     // how much of the finger's move counts past that
const panRaw = { x: 0, y: 0 };
let panFrame = 0;

function rubberBand(d) {
  const a = Math.abs(d);
  return Math.sign(d) * (a <= PAN_FREE ? a : PAN_FREE + (a - PAN_FREE) * PAN_GIVE);
}

function pullPan(dx, dy) {
  panRaw.x += dx;
  panRaw.y += dy;
  panOffset.x = rubberBand(panRaw.x);
  panOffset.y = rubberBand(panRaw.y);
  // one camera move per screen frame, however many touch events arrive
  if (!panFrame) panFrame = requestAnimationFrame(() => { panFrame = 0; applyCombinedCamera(); });
}

function springBackPan() {
  panRaw.x = 0;
  panRaw.y = 0;
  cancelAnimationFrame(panFrame);
  panFrame = 0;
  if (!spaceCamera || (!panOffset.x && !panOffset.y)) { resetPanOffset(); return; }
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  spaceCamera.style.transition = reduce ? "" : "transform 460ms cubic-bezier(0.3, 1.35, 0.5, 1)";
  resetPanOffset();
  clearTimeout(springBackPan.timer);
  springBackPan.timer = setTimeout(() => {
    if (!isPrimaryPanning && !isMiddlePanning) spaceCamera.style.transition = "";
  }, 500);
}

function setPanTransitionEnabled(enabled) {
  if (!spaceCamera) return;
  spaceCamera.style.transition = enabled ? "" : "none";
}

function resetPanOffset() {
  panRaw.x = 0;
  panRaw.y = 0;
  panOffset.x = 0;
  panOffset.y = 0;
  applyCombinedCamera();
}

function centerRadialView() {
  resetPanOffset();
  setBaseCamera(null);
}

// ── Pan state ─────────────────────────────────────────────────────────────────

let isMiddlePanning        = false;
let middlePanPointerId     = null;
let lastPanPoint           = { x: 0, y: 0 };

let isPrimaryPanning           = false;
let primaryPanPointerId        = null;
let primaryPanExceededThreshold = false;
let primaryPanStartPoint       = { x: 0, y: 0 };
let primaryPanLastPoint        = { x: 0, y: 0 };
let suppressClickUntil         = 0;

const PAN_DRAG_THRESHOLD = 7;

function markDraggingState(enabled) {
  spaceView?.classList.toggle("is-dragging", enabled);
}

function releasePointerCaptureSafe(pointerId) {
  try { spaceView?.releasePointerCapture(pointerId); } catch (_) {}
}

function setPointerCaptureSafe(pointerId) {
  try { spaceView?.setPointerCapture(pointerId); } catch (_) {}
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 760px)").matches;
}

function isTouchLikePointer(event) {
  return event.pointerType === "touch" || event.pointerType === "pen";
}

function isPrimaryPointer(event) {
  return event.pointerType === "mouse" ? event.button === 0 : true;
}

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest([
      ".slice-group", "#centerHub", ".panel-home",
      "a", "button", "input", "textarea", "select", "option", "label",
      "video", "audio", "summary", "[role='button']",
      ".slideshow-arrow", ".slideshow-series-tab",
      ".film-collection-tab", ".poster-study-arrow"
    ].join(", "))
  );
}

function isLikelyTextSelectionTarget(target) {
  if (!(target instanceof Element)) return false;
  if (isMobileViewport()) return false;
  return Boolean(
    target.closest([
      ".panel-title", ".panel-kicker", ".module-title", ".module-subtitle",
      ".module-copy", ".stack-card-title", ".resume-bullet-list li",
      ".resume-pill-item span", ".panel-action-text", ".film-analysis-list li",
      ".slideshow-piece-title", ".slideshow-piece-description",
      ".poster-study-title", ".poster-study-current", ".poster-study-fact-value",
      ".film-triptych-card-title", ".film-triptych-card-meta", ".film-triptych-card-copy",
      ".slide-description-copy",
      "p", "li", "h1", "h2", "h3", "h4", "h5", "h6"
    ].join(", "))
  );
}

function isInsideActivePanel(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(".section-panel.is-active"));
}

function hasActiveTextSelection() {
  const sel = window.getSelection?.();
  return Boolean(sel && !sel.isCollapsed && String(sel).trim().length > 0);
}

function shouldSuppressClick() {
  return performance.now() < suppressClickUntil;
}

// Middle-button pan
function startMiddlePan(event) {
  if (event.button !== 1) return;
  event.preventDefault();
  isMiddlePanning    = true;
  middlePanPointerId = event.pointerId;
  lastPanPoint       = { x: event.clientX, y: event.clientY };
  setPanTransitionEnabled(false);
  markDraggingState(true);
  setPointerCaptureSafe(event.pointerId);
}

function moveMiddlePan(event) {
  if (!isMiddlePanning || event.pointerId !== middlePanPointerId) return;
  pullPan(event.clientX - lastPanPoint.x, event.clientY - lastPanPoint.y);
  lastPanPoint = { x: event.clientX, y: event.clientY };
}

function endMiddlePan(event) {
  if (!isMiddlePanning || event.pointerId !== middlePanPointerId) return;
  isMiddlePanning = false;
  releasePointerCaptureSafe(event.pointerId);
  middlePanPointerId = null;
  setPanTransitionEnabled(true);
  markDraggingState(isPrimaryPanning);
  if (!isPrimaryPanning) springBackPan();
}

// Primary-button / touch pan
function startPrimaryPan(event) {
  if (!isPrimaryPointer(event)) return;
  if (isInteractiveTarget(event.target)) return;
  if (isLikelyTextSelectionTarget(event.target) && !isTouchLikePointer(event)) return;

  // Don't start a pan when the touch begins inside an active section panel.
  // Otherwise the space-view's pointer capture steals touchmove events from
  // the panel's native overflow scrolling and drags the panel off-screen.
  if (isInsideActivePanel(event.target)) return;

  isPrimaryPanning            = true;
  primaryPanPointerId         = event.pointerId;
  primaryPanExceededThreshold = false;
  primaryPanStartPoint        = { x: event.clientX, y: event.clientY };
  primaryPanLastPoint         = { x: event.clientX, y: event.clientY };

  setPanTransitionEnabled(false);
  setPointerCaptureSafe(event.pointerId);
}

function movePrimaryPan(event) {
  if (!isPrimaryPanning || event.pointerId !== primaryPanPointerId) return;

  const dx = event.clientX - primaryPanStartPoint.x;
  const dy = event.clientY - primaryPanStartPoint.y;

  if (!primaryPanExceededThreshold) {
    if (Math.hypot(dx, dy) < PAN_DRAG_THRESHOLD) return;
    if (hasActiveTextSelection() && !isTouchLikePointer(event)) {
      cancelPrimaryPan(event.pointerId);
      return;
    }
    primaryPanExceededThreshold = true;
    markDraggingState(true);
  }

  event.preventDefault();
  pullPan(event.clientX - primaryPanLastPoint.x, event.clientY - primaryPanLastPoint.y);
  primaryPanLastPoint = { x: event.clientX, y: event.clientY };
}

function cancelPrimaryPan(pointerId) {
  if (!isPrimaryPanning || pointerId !== primaryPanPointerId) return;
  isPrimaryPanning            = false;
  primaryPanPointerId         = null;
  primaryPanExceededThreshold = false;
  releasePointerCaptureSafe(pointerId);
  setPanTransitionEnabled(true);
  markDraggingState(isMiddlePanning);
  if (!isMiddlePanning) springBackPan();
}

function endPrimaryPan(event) {
  if (!isPrimaryPanning || event.pointerId !== primaryPanPointerId) return;
  const didDrag = primaryPanExceededThreshold;
  isPrimaryPanning            = false;
  primaryPanPointerId         = null;
  primaryPanExceededThreshold = false;
  releasePointerCaptureSafe(event.pointerId);
  setPanTransitionEnabled(true);
  markDraggingState(isMiddlePanning);
  if (!isMiddlePanning) springBackPan();
  if (didDrag) suppressClickUntil = performance.now() + 220;
}

// ── View helpers ──────────────────────────────────────────────────────────────

function getLabel(section)  { return labels.find(l => l.dataset.section === section) ?? null; }
function getPanel(section)  { return panels.find(p => p.dataset.section === section) ?? null; }
function getSlice(section)  { return slices.find(s => s.dataset.section === section) ?? null; }

function clearSelectedState() {
  slices.forEach(s => s.classList.remove("is-selected"));
  labels.forEach(l => l.classList.remove("is-selected", "is-hovered"));
  panels.forEach(p => p.classList.remove("is-active"));
}

// ── Section open / close ──────────────────────────────────────────────────────

// The phone / browser back button closes an open section instead of leaving the
// site. No URL is set, so addresses and analytics page views stay the same.
let ignoreNextPop = false;

function rememberOpen(section) {
  const entry = { section };
  if (history.state?.section) history.replaceState(entry, "");
  else history.pushState(entry, "");
}

function forgetOpen() {
  if (!history.state?.section || ignoreNextPop) return;
  ignoreNextPop = true;
  setTimeout(() => { ignoreNextPop = false; }, 600);
  history.back();
}

function bindHistory() {
  // A reload starts on the wheel, so drop any leftover entry from before it
  if (history.state?.section) history.replaceState(null, "");

  window.addEventListener("popstate", event => {
    if (ignoreNextPop) {
      ignoreNextPop = false;
      if (getActive) rememberOpen(getActive); // reopened before back() landed
      return;
    }

    const section = event.state?.section;
    const slice   = section ? getSlice(section) : null;
    if (slice) openSection(section, slice, false, "back-button");
    else if (getActive) resetView(false);
  });
}

function openSection(section, clickedSlice, remember = true, via = "wheel") {
  if (!section || !clickedSlice) return;
  const slot = clickedSlice.dataset.slot;
  if (!slot) return;

  if (getActive && getActive !== section) trackClose(getActive, section);

  setActiveSection(section);
  updateCenterLabel();
  clearSelectedState();

  clickedSlice.classList.add("is-selected");
  getLabel(section)?.classList.add("is-selected");
  getPanel(section)?.classList.add("is-active");

  radial.classList.add("is-active");
  setBaseCamera(slot);

  if (via === "wheel") track("slice_click", { section });
  track("section_open",  { section, via });
  sectionOpenTime = Date.now();
  if (remember) rememberOpen(section);
}

function trackClose(section, to = "wheel") {
  const seconds = sectionOpenTime ? Math.round((Date.now() - sectionOpenTime) / 1000) : null;
  track("section_close", { section, to });
  if (seconds !== null) track("section_dwell", { section, seconds });
  sectionOpenTime = null;
}

function pauseDwell() {
  if (!getActive || !sectionOpenTime) return;
  const seconds = Math.round((Date.now() - sectionOpenTime) / 1000);
  sectionOpenTime = null;
  if (seconds > 0) track("section_dwell", { section: getActive, seconds, left: "page" });
}

function resumeDwell() {
  if (getActive && !sectionOpenTime) sectionOpenTime = Date.now();
}

function bindPageLeave() {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") pauseDwell();
    else resumeDwell();
  });
  window.addEventListener("pagehide", pauseDwell);
  window.addEventListener("pageshow", resumeDwell);
}

function resetView(forget = true) {
  const current = getActive;
  if (current) trackClose(current);
  window.getSelection?.()?.removeAllRanges();

  setActiveSection(null);
  updateCenterLabel();
  if (current && forget) forgetOpen();
  clearSelectedState();
  radial.classList.remove("is-active");
  setPanTransitionEnabled(true);
  centerRadialView();
}

function handleSliceActivate(slice) {
  if (shouldSuppressClick()) return;
  const section = slice.dataset.section;
  if (!section) return;

  // read live binding each time
  if (getActive === section) { resetView(); return; }
  openSection(section, slice);
}

// ── Panel building ────────────────────────────────────────────────────────────

function applyPanelSectionClass(panel, section) {
  if (!panel) return;
  [...panel.classList]
    .filter(c => c.startsWith("panel-") && c !== "section-panel")
    .forEach(c => panel.classList.remove(c));
  if (section) panel.classList.add(`panel-${section}`);
}

function buildPanel(section, data) {
  const panel = getPanel(section);
  if (!panel || !data) return;

  applyPanelSectionClass(panel, section);

  if (section === "resume") {
    buildResumePanel(panel, data, section);
    bindHeaderActionTracking(panel, section);
      if (section === "resume") {
        buildResumePanel(panel, data, section);
        bindHeaderActionTracking(panel, section);
        bindScrollDepth(panel.querySelector(".panel-content"), "resume_scroll_depth", { section: "resume" });
        return;
      }
    return;
  }

  panel.innerHTML = `
    <header class="panel-header">
      <div class="panel-header-main">
        <h2 class="panel-title" id="panel-title-${section}">${escapeHTML(data.title)}</h2>
        <p class="panel-kicker">${escapeHTML(data.kicker)}</p>
      </div>
      ${renderHeaderActions(data.headerActions ?? [])}
      ${renderHomeButton()}
    </header>
    <div class="panel-content">
      ${data.modules
        .map((module, moduleIndex) => renderModule(module, section, moduleIndex))
        .join("")}
    </div>
  `;

  bindHeaderActionTracking(panel, section);
}

function bindHeaderActionTracking(panel, section) {
  panel.querySelectorAll(".panel-action-link").forEach(link => {
    link.addEventListener("click", () => {
      track("header_action_click", {
        section,
        label: link.getAttribute("aria-label") ?? "",
        href:  link.getAttribute("href") ?? ""
      });
    });
  });
}

function buildAllPanels() {
  clearRegistries();
  Object.entries(sectionContent).forEach(([section, data]) => buildPanel(section, data));
}

// ── Event binding ─────────────────────────────────────────────────────────────

function bindHoverEvents() {
  slices.forEach(slice => {
    const section = slice.dataset.section;
    const label   = getLabel(section);
    if (!label) return;

    slice.addEventListener("mouseenter", () => { if (!getActive) label.classList.add("is-hovered"); });
    slice.addEventListener("mouseleave", () => { if (!getActive) label.classList.remove("is-hovered"); });
    slice.addEventListener("focus",      () => { if (!getActive) label.classList.add("is-hovered"); });
    slice.addEventListener("blur",       () => { if (!getActive) label.classList.remove("is-hovered"); });
  });
}

function bindPanEvents() {
  if (!spaceView) return;

  spaceView.addEventListener("pointerdown",  event => { startMiddlePan(event); startPrimaryPan(event); });
  spaceView.addEventListener("pointermove",  event => { moveMiddlePan(event);  movePrimaryPan(event);  });
  spaceView.addEventListener("pointerup",    event => { endMiddlePan(event);   endPrimaryPan(event);   });
  spaceView.addEventListener("pointercancel",event => { endMiddlePan(event);   endPrimaryPan(event);   });

  spaceView.addEventListener("auxclick",   event => { if (event.button === 1) event.preventDefault(); });
  spaceView.addEventListener("mousedown",  event => { if (event.button === 1) event.preventDefault(); });

  document.addEventListener("click", event => {
    if (!shouldSuppressClick()) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

function bindEvents() {
  slices.forEach(slice => {
    slice.addEventListener("click",   () => handleSliceActivate(slice));
    slice.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleSliceActivate(slice);
      }
    });
  });

  centerHub?.addEventListener("click", () => {
    if (shouldSuppressClick()) return;
    if (getActive) { resetView(); return; }
    nextGreetingAndSeason();
    clickCenter();
  });
  bindCenterPress();
  document.addEventListener("click", event => {
    if (event.target instanceof Element && event.target.closest(".panel-home")) resetView();
  });

  bindHistory();

  // Keep the open section centered if its content changes height (tabs, images)
  const panelObserver = new ResizeObserver(() => {
    if (getActive) setBaseCamera(getSlice(getActive)?.dataset.slot ?? null);
  });
  panels.forEach(panel => panelObserver.observe(panel));

  document.addEventListener("keydown", event => {
    // Escape closes a full-screen viewer first; only the next one leaves the section
    if (event.key === "Escape" && !document.querySelector(".kk-theatre")) resetView();
  });

  window.addEventListener("resize", () => {
    if (!getActive) { centerRadialView(); return; }
    setBaseCamera(getSlice(getActive)?.dataset.slot ?? null);
  });

  bindPanEvents();
}

// ── Center tap: next hello, next season ──────────────────────────────────────
// On the home view, each tap on the photo shows the next hello and moves the site
// color to the next season (js/season.js). With a section open, it goes back home.

let greetingIndex = 0;

function nextGreetingAndSeason() {
  const greetings = centerHub?.querySelectorAll(".center-greeting") ?? [];
  if (greetings.length) {
    greetings[greetingIndex]?.classList.remove("is-shown");
    greetingIndex = (greetingIndex + 1) % greetings.length;
    greetings[greetingIndex].classList.add("is-shown");
  }
  const season = window.kkSeason?.cycle();
  burstGreeting(greetings[greetingIndex]?.textContent ?? "");
  track("center_tap", { season: season ?? "", greeting: greetingIndex });
}

// The hello shoots out from behind the photo in a random direction, passing
// under the slices and fading as it leaves the wheel.
function burstGreeting(text) {
  if (!radial || !text) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const angle = Math.random() * Math.PI * 2;
  const reach = radial.getBoundingClientRect().width * (0.58 + Math.random() * 0.14);
  const burst = document.createElement("span");
  burst.className = "greeting-burst";
  burst.textContent = text;
  burst.setAttribute("aria-hidden", "true");
  burst.style.setProperty("--dx", `${Math.round(Math.cos(angle) * reach)}px`);
  burst.style.setProperty("--dy", `${Math.round(Math.sin(angle) * reach)}px`);
  burst.style.setProperty("--tilt", `${Math.round((Math.random() - 0.5) * 24)}deg`);
  burst.addEventListener("animationend", () => burst.remove(), { once: true });
  radial.appendChild(burst);
}

// The photo works like a physical button: it sinks while held and springs back
// with a quick ring when you let go (css/radial.css .center.is-pressed / .is-clicked).
function bindCenterPress() {
  if (!centerHub) return;
  let pressId = null;
  const up = event => {
    if (event.pointerId !== pressId) return;
    pressId = null;
    centerHub.classList.remove("is-pressed");
  };
  centerHub.addEventListener("pointerdown", event => {
    if (event.button > 0) return;
    pressId = event.pointerId;
    centerHub.classList.add("is-pressed");
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(type => centerHub.addEventListener(type, up));
  centerHub.addEventListener("keydown", event => {
    if (event.key === " " || event.key === "Enter") centerHub.classList.add("is-pressed");
  });
  centerHub.addEventListener("keyup", () => centerHub.classList.remove("is-pressed"));
  centerHub.addEventListener("blur", () => centerHub.classList.remove("is-pressed"));
  centerHub.addEventListener("animationend", event => {
    if (event.animationName === "center-click") centerHub.classList.remove("is-clicked");
  });
}

function clickCenter() {
  if (!centerHub) return;
  centerHub.classList.remove("is-clicked");
  void centerHub.offsetWidth; // restart the ring on quick taps
  centerHub.classList.add("is-clicked");
}

function updateCenterLabel() {
  if (!centerHub) return;
  centerHub.setAttribute("aria-label", getActive ? "Return to home view" : "Change the season color");
}

// ── Bootstrap ─────────────────────────────────────────────────────────────────

identifySession();
trackPageLoad();
bindPageTracking();
bindPageLeave();
buildAllPanels();
initFilmCollectionBrowsers();

// A panel can send you to another section: dispatch "kk:open-section" with { section }
document.addEventListener("kk:open-section", event => {
  const section = event.detail?.section;
  const slice   = section ? getSlice(section) : null;
  if (slice && getActive !== section) openSection(section, slice, true, event.detail?.via ?? "link");
});
initPosterStudies();
initSlideshows();
updateSlideDescriptionModules();
bindHoverEvents();
bindEvents();
initSlicePreviews();
centerRadialView();
setTimeout(() => burstGreeting(centerHub?.querySelector(".center-greeting.is-shown")?.textContent ?? ""), 700);
