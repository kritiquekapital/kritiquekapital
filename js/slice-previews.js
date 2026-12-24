// Slice previews: on desktop, hovering a slice fills its background with a collage
// made from what's inside that section. Rows of tiles sit edge to edge with no gaps
// and drift slowly sideways, alternating direction, all clipped to the slice's shape.
// Phones have no hover, so there the slices light up one at a time on their own.
// Music is left plain on purpose.
//
// Content comes from the section files themselves, so the previews stay in step
// with the site. To change what shows, edit the lists marked "pick" below.

import { systemsSection } from "./sections/systems-section.js";
import { creativeSection } from "./sections/creative-section.js";
import { resumeSection }   from "./sections/resume-section.js";
import { filmSection }     from "./sections/film-section.js";
import { writingSection }  from "./sections/writing-section.js";

const NS = "http://www.w3.org/2000/svg";
const R2 = "pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev";
const SPEED = 1.6;                 // drift, in wheel units (1/100 of the wheel) per second
const CHAR_W = 0.58;               // rough width of one character, as a share of font size
const MAX_PICS = 12;               // pictures per collage; more only adds weight, not variety you can see

// Small copies for the previews: every r2 picture can have a webp twin under thumbs/,
// e.g. creative/a/b.png -> thumbs/creative/a/b.webp (make them with make-thumbs.py).
// A "?v=2" on the end only refreshes the full picture, so the twin ignores it.
// Where a twin is missing, that tile borrows another picture's twin instead.
function thumbOf(src) {
  if (!src.includes(R2)) return src;                      // repo stills are already small
  return src.replace(`${R2}/`, `${R2}/thumbs/`).replace(/\.(png|jpe?g|webp)(\?.*)?$/i, ".webp");
}

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

// every string anywhere inside a section object
function strings(obj, out = []) {
  if (typeof obj === "string") out.push(obj);
  else if (Array.isArray(obj)) obj.forEach(v => strings(v, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach(v => strings(v, out));
  return out;
}

function images(section) {
  // pictures hosted on r2, plus stills kept in the repo (film's world cinema)
  return [...new Set(strings(section).filter(s =>
    (s.includes(R2) || s.startsWith("assets/images/")) && /\.(jpe?g|png|webp)(\?.*)?$/i.test(s)))];
}

function textWidth(text, size, pad = 1.4) {
  return [...text].length * size * CHAR_W + pad * 2;
}

function clip(text, max) {
  return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;
}

// ── What goes in each slice ──────────────────────────────────────────────────

function systemsCells() {
  const series = systemsSection.modules[0].entries;
  const names = series.map(e => e.title);
  const lines = [
    "SELECT artist, price FROM market", "fiery = price ≥ 2 × vwap_90", "x_out = league rate, same contact",
    "kiss_button_click · mobile", "refresh + move · undo", "weighted draw: 3 tickets"
  ];
  const tiles = [["SWFT", "+1.1"], ["DRAK", "-1.8"], ["BADB", "+6.1"], ["BTS", "+2.3"], ["SZA", "-0.6"], ["COLD", "+0.9"]];
  const cells = [];
  names.forEach((n, i) => {
    cells.push({ kind: "name", text: n, w: textWidth(n, 2.6) });
    cells.push({ kind: "wave", w: 12 + (i % 2) * 4 });
    cells.push({ kind: "code", text: lines[i % lines.length], w: textWidth(lines[i % lines.length], 1.5) });
    cells.push({ kind: "tile", tile: tiles[i % tiles.length], w: 9 });
    cells.push({ kind: "tile", tile: tiles[(i + 3) % tiles.length], w: 9 });
    cells.push({ kind: "reel", w: 10 });
  });
  return { rowH: [7.5, 6, 8], cells };
}

// a new order on every visit, so no one slideshow takes over the collage
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function imageCells(section, rowH) {
  const pics = shuffle(images(section)).slice(0, MAX_PICS);
  // varied tile widths so it reads as a collage; every image fills its tile edge to edge
  const widths = [rowH * 1.5, rowH * 1.1, rowH * 1.8, rowH * 0.9, rowH * 1.35];
  return { rowH: [rowH], cells: pics.map((src, i) => ({ kind: "img", src, w: widths[i % widths.length] })) };
}

function writingCells() {
  const titles = [], deks = [];
  (function walk(o) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    if (typeof o.title === "string" && o.title !== "writing") titles.push(o.title);
    if (typeof o.dek === "string") deks.push(o.dek);
    Object.values(o).forEach(walk);
  })(writingSection);
  const cells = [];
  // names show whole: a long title keeps the part before its colon, and a dek
  // too long to show whole is left out rather than cut off
  [...new Set(titles)].forEach((t, i) => {
    const text = t.split(":")[0].trim();
    if (!text) return;
    cells.push({ kind: "text", text, size: 2.3, weight: 600, tone: i % 3, w: textWidth(text, 2.3) });
    const d = deks[i % Math.max(deks.length, 1)];
    if (d && i % 2 === 0 && d.length <= 60) {
      cells.push({ kind: "text", text: d, size: 1.45, italic: true, tone: 3, w: textWidth(d, 1.45) });
    }
  });
  return { rowH: [6.5, 5.5], cells };
}

// pick: the skills shown on the resume slice (each must appear in the resume's skills list)
const RESUME_SKILLS = [
  "SQL", "Microsoft Office Suite & Excel – Advanced", "Data Visualization",
  "Market & Portfolio Analysis", "Portfolio Risk Controls", "HTML, CSS & JavaScript",
  "Inventory & Resource Management", "Photography", "Research & Systems Analysis"
];
// pick: awards shown (each must appear in certifications & awards)
const RESUME_AWARDS = ["Dr. George A. Traicoff Scholarship", "5x Dean’s List - NSCC"];

// pick: logos that always show on the resume slice, beside the school and job logos
// (a school or job with a `logo` in the resume shows it next to its name on its own)
const RESUME_LOGOS = [{ src: "assets/brand/kk-mark.svg", w: 9 }];

function resumeCells() {
  const mods = resumeSection.modules;
  const byType = t => mods.filter(m => m.type === t);
  const listCard = title => mods.find(m => m.type === "list-card" && m.title === title)?.items ?? [];
  const allSkills = strings(byType("resume-skills")).join(" | ").replace(/\u00a0/g, " ");   // the resume keeps each dash on the word before it with a no-break space
  const units = [];                                      // a logo stays next to its name
  const text = (t, size, tone, weight = 500) => ({ kind: "text", text: t, size, tone, weight, w: textWidth(t, size) });
  const logo = (src, w = 6) => ({ kind: "logo", src, w });
  const add = (...cells) => units.push(cells);

  for (const school of byType("education").flatMap(m => m.items ?? [])) {
    add(...(school.logo ? [logo(school.logo)] : []), text(school.title, 2.4, 4, 700));
    add(text(clip(school.copy ?? "", 44), 1.5, 3));
  }
  for (const mark of RESUME_LOGOS) add(logo(mark.src, mark.w));
  for (const lang of listCard("languages")) add(text(lang, 2, 1, 600));
  for (const award of RESUME_AWARDS.filter(a => listCard("certifications & awards").includes(a))) add(text(award, 1.6, 4, 600));
  for (const skill of RESUME_SKILLS.filter(s => allSkills.includes(s))) add(text(skill, 1.5, 0));
  for (const job of byType("experience").flatMap(m => m.items ?? [])) {
    add(...(job.logo ? [logo(job.logo)] : []), text(job.title, 1.6, 2, 600));
  }

  // spread the kinds out so a row isn't all one thing
  const mixed = [];
  const step = 5;
  for (let s = 0; s < step; s++) for (let i = s; i < units.length; i += step) mixed.push(...units[i]);
  return { rowH: [6, 5, 6.5], cells: mixed };
}

const BUILDERS = {
  systems:  systemsCells,
  creative: () => imageCells(creativeSection, 11),
  film:     () => imageCells(filmSection, 12),
  writing:  writingCells,
  resume:   resumeCells
};

// ── Drawing ───────────────────────────────────────────────────────────────────

const SERATO = ["#e46a6a", "#e8a25e", "#e8c46a", "#8edfc0", "#8fd6ff", "#c79bf2"];
const REEL = ["🍕", "🌮", "🍣", "🍔", "🍜", "🥟"];

function drawCell(g, cell, x, y, w, h, n) {
  const tone = cell.kind === "img" ? "img" : `t${cell.tone ?? n % 3}`;
  svgEl("rect", { x, y, width: w, height: h, class: `sp-cell sp-${tone}` }, g);

  if (cell.kind === "img") {
    svgEl("image", { x, y, width: w, height: h, preserveAspectRatio: "xMidYMid slice", "data-src": cell.src, class: "sp-img" }, g);
    return;
  }
  if (cell.kind === "logo") {
    const pad = Math.min(w, h) * 0.16;                     // the whole logo shows, with a little room around it
    svgEl("image", { x: x + pad, y: y + pad, width: w - pad * 2, height: h - pad * 2, preserveAspectRatio: "xMidYMid meet", "data-src": cell.src, class: "sp-logo" }, g);
    return;
  }
  if (cell.kind === "text") {
    const t = svgEl("text", {
      x: x + 1.4, y: y + h / 2, "font-size": cell.size, "dominant-baseline": "central",
      class: `sp-text${cell.italic ? " sp-italic" : ""}`, "font-weight": cell.weight ?? 500
    }, g);
    t.textContent = cell.text;
    return;
  }
  if (cell.kind === "name") {
    const t = svgEl("text", { x: x + 1.4, y: y + h / 2, "font-size": 2.6, "dominant-baseline": "central", class: "sp-text", "font-weight": 700 }, g);
    if (cell.text.startsWith(".o")) {
      svgEl("tspan", { class: "sp-accent" }, t).textContent = ".o";
      svgEl("tspan", {}, t).textContent = cell.text.slice(2);
    } else t.textContent = cell.text;
    return;
  }
  if (cell.kind === "code") {
    const t = svgEl("text", { x: x + 1.4, y: y + h / 2, "font-size": 1.5, "dominant-baseline": "central", class: "sp-text sp-mono" }, g);
    t.textContent = cell.text;
    return;
  }
  if (cell.kind === "wave") {
    const bars = Math.floor((w - 1.6) / 0.9);
    for (let i = 0; i < bars; i++) {
      const bh = h * (0.25 + 0.6 * Math.abs(Math.sin(i * 0.9 + n)));
      svgEl("rect", { x: x + 0.8 + i * 0.9, y: y + (h - bh) / 2, width: 0.55, height: bh, fill: SERATO[(i + n) % SERATO.length] }, g);
    }
    return;
  }
  if (cell.kind === "tile") {
    const [sym, chg] = cell.tile;
    svgEl("rect", { x: x + 0.3, y: y + 0.3, width: w - 0.6, height: h - 0.6, rx: 0.5, fill: chg.startsWith("-") ? "#9a4040" : "#2c8a5d" }, g);
    const t = svgEl("text", { x: x + w / 2, y: y + h * 0.42, "font-size": 1.6, "text-anchor": "middle", "dominant-baseline": "central", class: "sp-text", "font-weight": 700 }, g);
    t.textContent = sym;
    const c = svgEl("text", { x: x + w / 2, y: y + h * 0.72, "font-size": 1.1, "text-anchor": "middle", "dominant-baseline": "central", class: "sp-text" }, g);
    c.textContent = `${chg}%`;
    return;
  }
  if (cell.kind === "reel") {
    for (let c = 0; c < 3; c++) {
      const t = svgEl("text", { x: x + w * (c + 0.5) / 3, y: y + h / 2, "font-size": 2.2, "text-anchor": "middle", "dominant-baseline": "central" }, g);
      t.textContent = REEL[(n + c * 2) % REEL.length];
    }
  }
}

function buildPreview(group, section, touch) {
  const path = group.querySelector(".slice-path");
  const builder = BUILDERS[section];
  if (!path || !builder) return null;
  const { rowH, cells } = builder();
  if (!cells.length) return null;

  const box = path.getBBox();
  const id = `slice-clip-${section}`;
  const svg = group.ownerSVGElement;
  let defs = svg.querySelector("defs") || svgEl("defs", {}, null);
  if (!defs.parentNode) svg.insertBefore(defs, svg.firstChild);
  svgEl("path", { d: path.getAttribute("d") }, svgEl("clipPath", { id }, defs));

  const wrap = svgEl("g", { class: "slice-preview", "clip-path": `url(#${id})`, "aria-hidden": "true" });
  group.insertBefore(wrap, path);

  let y = box.y - 0.5, row = 0, k = 0;
  while (y < box.y + box.height + 0.5) {
    const h = rowH[row % rowH.length];
    // one run of tiles at least as wide as the slice, drawn twice so the drift loops cleanly
    const run = [];
    let runW = 0;
    while (runW < box.width + 12) {
      const cell = cells[k % cells.length];
      run.push(cell); runW += cell.w; k++;
    }
    const rowG = svgEl("g", { class: `sp-row ${row % 2 ? "sp-right" : "sp-left"}` }, wrap);
    rowG.style.setProperty("--run", `${runW.toFixed(2)}px`);
    rowG.style.setProperty("--dur", `${(runW / SPEED).toFixed(1)}s`);
    const startX = box.x - (row * 7.3) % 9;
    for (let copy = 0; copy < 2; copy++) {
      let x = startX + copy * runW;
      run.forEach((cell, i) => { drawCell(rowG, cell, x, y, cell.w, h, i + row); x += cell.w; });
    }
    y += h; row++;
  }
  svgEl("rect", { x: box.x - 1, y: box.y - 1, width: box.width + 2, height: box.height + 2, class: "sp-shade" }, wrap);

  // Pictures: the small copies load quietly once the page is idle, so a hover is instant.
  // A picture with no small copy yet is left out: its tiles borrow small copies of the
  // others, so the collage keeps moving. Only when no small copies exist at all does it
  // fall back to full-size pictures, and then it holds still, since moving full-size
  // pictures redraws them every frame. Phones only ever use the small copies.
  const tiles = new Map();                                  // src -> its <image> tiles
  wrap.querySelectorAll("image[data-src]").forEach(img => {
    const src = img.getAttribute("data-src");
    if (!tiles.has(src)) tiles.set(src, []);
    tiles.get(src).push(img);
  });
  const show = (src, url) => tiles.get(src)?.forEach(img => {
    img.setAttribute("href", url);
    img.removeAttribute("data-src");
  });

  if (!tiles.size) { wrap.dataset.ready = "true"; return wrap; }

  const fullSize = [], smallUrls = [];
  let settled = 0, small = 0;
  const done = () => {
    settled++;
    if (settled < tiles.size) return;
    if (fullSize.length && smallUrls.length) {
      // the browser console lists what still needs a small copy (add them to make-thumbs)
      console.info(`[previews] ${section}: no small copy yet for`, fullSize.map(thumbOf));
      fullSize.splice(0).forEach((src, i) => show(src, smallUrls[i % smallUrls.length]));
    }
    // ready to show on phones once a few small copies are in place (the rest borrow them)
    if (small >= Math.min(4, tiles.size)) wrap.dataset.ready = "true";
  };
  tiles.forEach((_, src) => {
    const thumb = thumbOf(src);
    if (thumb === src) {                                    // repo stills: already small
      whenIdle(() => fetchPicture(src).then(() => { show(src, src); smallUrls.push(src); small++; done(); }, done));
      return;
    }
    whenIdle(() => fetchPicture(thumb).then(
      () => { show(src, thumb); smallUrls.push(thumb); small++; done(); },
      () => { fullSize.push(src); done(); }
    ));
  });

  if (!touch) {
    group.addEventListener("mouseenter", () => {
      if (!fullSize.length || settled < tiles.size || smallUrls.length) return;
      wrap.classList.add("sp-still");
      fullSize.splice(0).forEach(src => fetchPicture(src).then(() => show(src, src), () => {}));
    });
  }
  return wrap;
}

const pictures = new Map();                                  // url -> promise, so each loads once
function fetchPicture(url) {
  if (!pictures.has(url)) {
    pictures.set(url, new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(resolve);
      img.onerror = reject;
      img.src = url;
    }));
  }
  return pictures.get(url);
}

function whenIdle(fn) {
  if ("requestIdleCallback" in window) requestIdleCallback(fn, { timeout: 4000 });
  else setTimeout(fn, 1500);
}

// Phones: every few seconds the next slice shows its collage, going round the wheel.
// It rests while a section is open, while the tab is hidden, and for reduced motion.
function startSpotlight(groups) {
  if (!groups.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const radial = document.querySelector(".radial");
  const labelOf = g => document.querySelector(`.slice-label[data-section="${g.dataset.section}"]`);
  let turn = 0, current = null;

  const step = () => {
    if (current) {
      current.classList.remove("is-peek");
      labelOf(current)?.classList.remove("is-peek");
      current = null;
    }
    if (document.hidden || radial?.classList.contains("is-active")) return;
    const ready = groups.filter(g => g.querySelector(".slice-preview")?.dataset.ready === "true");
    if (!ready.length) return;
    current = ready[turn++ % ready.length];
    current.classList.add("is-peek");
    labelOf(current)?.classList.add("is-peek");
  };

  setTimeout(() => { step(); setInterval(step, 2500); }, 2400);
}

export function initSlicePreviews() {
  const touch = !matchMedia("(hover: hover) and (pointer: fine)").matches;
  const built = [];
  document.querySelectorAll(".radial-svg .slice-group[data-section]").forEach(group => {
    try { if (buildPreview(group, group.dataset.section, touch)) built.push(group); }
    catch { /* a preview is decoration; never break the wheel */ }
  });
  if (touch) startSpotlight(built);
}
