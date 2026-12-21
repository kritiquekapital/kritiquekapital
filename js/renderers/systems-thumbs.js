// Small animated pictures for the Systems cards.
// A card picks one with `thumbArt: "<name>"` in js/sections/systems-section.js.
// Pure HTML + CSS (css/sections/systems-section.css): no images to load,
// they follow the season color, and they hold still under reduced motion.

const SERATO = ["#e46a6a", "#e8a25e", "#e8c46a", "#8edfc0", "#8fd6ff", "#c79bf2"];

// .oPipeline: a Serato-style colored waveform with a playhead sweeping across.
function waveform() {
  const bars = Array.from({ length: 170 }, (_, i) => {
    // a made-up but musical-looking shape: two sine waves plus a kick every 8
    const h = 26 + 38 * Math.abs(Math.sin(i * 0.37)) * Math.abs(Math.cos(i * 0.11)) + (i % 8 === 0 ? 30 : 0);
    const color = SERATO[Math.floor(i / 10) % SERATO.length];
    return `<i style="height:${Math.min(96, Math.round(h))}%;background:${color};animation-delay:${((i % 9) * 0.11).toFixed(2)}s"></i>`;
  }).join("");
  return `<div class="thumb-art thumb-wave"><div class="thumb-wave-bars">${bars}</div><span class="thumb-wave-head"></span></div>`;
}

// .oRotation: a market heatmap of artists that keeps trading.
const TILES = [
  ["BADU", "+5.0", "-1.2", 2], ["DAFT", "-1.1", "+3.4", 2], ["ADEL", "+2.4", "+0.6", 1],
  ["MAU5", "+0.8", "-2.0", 1], ["GAGA", "-0.4", "+1.9", 1], ["JILL", "+3.1", "+0.2", 1],
  ["FDC", "-2.6", "+0.9", 1], ["FLMC", "+1.7", "-0.8", 1], ["ETHL", "+6.2", "+2.2", 1],
  ["BOYG", "-0.9", "-3.1", 1], ["KISS", "+0.3", "+1.1", 1], ["LIZY", "-1.8", "+4.0", 1],
  ["JOYD", "+2.0", "-0.5", 1], ["MDNA", "-0.2", "+0.7", 1], ["GRDY", "+1.2", "-1.6", 1],
  ["ARTH", "+0.5", "+2.8", 1], ["GOF", "-3.0", "-0.3", 1], ["BGTF", "+4.4", "+1.3", 1],
  ["ADRL", "-0.7", "+0.4", 1], ["GGD", "+1.5", "-2.2", 1], ["FLH", "+0.1", "+1.6", 1],
  ["DANG", "-1.3", "+0.8", 1], ["R&amp;B", "+2.2", "+0.9", 1], ["HOUSE", "-0.6", "+1.4", 1]
];

function heatmap() {
  // three passes over the list, so wide boxes (cards on phones) stay full too
  const tiles = [...TILES, ...TILES.slice(5), ...TILES.slice(9)].map(([sym, a, b, size], i) => {
    const tone = v => (v.startsWith("-") ? "dn" : "up");
    return `<b class="thumb-heat-tile thumb-heat-tile--${size === 2 ? "big" : "small"} is-${tone(a)}-${tone(b)}" style="animation-delay:${(i * 0.45 % 5.4).toFixed(2)}s">
      <span class="thumb-heat-sym">${sym}</span>
      <span class="thumb-heat-chg"><em>${a}%</em><em>${b}%</em></span>
    </b>`;
  }).join("");
  return `<div class="thumb-art thumb-heat">${tiles}</div>`;
}

// .oCamEats: three slot reels that fill the box and land on a pick.
const FOOD = ["🍕", "🌮", "🍣", "🍔", "🍜", "🥟", "🌯", "🍛"];

function reels() {
  const reel = offset => {
    const strip = Array.from({ length: 24 }, (_, i) => FOOD[(i + offset) % FOOD.length]);
    return `<div class="thumb-reel"><div class="thumb-reel-strip">${strip.map(f => `<span>${f}</span>`).join("")}</div></div>`;
  };
  return `<div class="thumb-art thumb-reels">${reel(0)}${reel(3)}${reel(5)}<span class="thumb-reels-line"></span></div>`;
}

// .oSimpson.sql: a three-leg parlay ticket the defense has to hit every leg of.
function parlay() {
  return `<div class="thumb-art thumb-slip">
    <span class="thumb-slip-head">parlay · 3 legs</span>
    <span class="thumb-slip-leg">field it <i class="is-ok">✓</i></span>
    <span class="thumb-slip-leg">throw it <i class="is-ok">✓</i></span>
    <span class="thumb-slip-leg">beat him <i class="is-no">✗</i></span>
    <span class="thumb-slip-result"><strong>safe</strong><span>+.110 on sure outs</span></span>
  </div>`;
}

const THUMBS = { waveform, heatmap, reels, parlay };

export function renderThumbArt(name) {
  return THUMBS[name] ? THUMBS[name]() : "";
}
