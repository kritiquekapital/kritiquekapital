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
    return `<i style="height:${Math.min(96, Math.round(h))}%;background:${color};animation-delay:-${((i % 9) * 0.19).toFixed(2)}s"></i>`;
  }).join("");
  return `<div class="thumb-art thumb-wave"><div class="thumb-wave-bars">${bars}</div><span class="thumb-wave-head"></span></div>`;
}

// .oRotation: a market heatmap of the sample market's artists that keeps trading.
// Tickers follow the app's own rule (first four letters of the name).
// [ticker, genre, change now, change next, size]  size: 3 = big, 2 = wide, 1 = small
const TILES = [
  ["SWFT", "pop",       "+4.2", "+1.1", 3], ["DRAK", "hip-hop",   "-1.8", "+2.6", 3],
  ["BADB", "latin",     "+6.1", "-0.7", 3], ["BTS",  "k-pop",     "+2.3", "+3.9", 2],
  ["SZA",  "r&amp;b",   "-0.6", "+1.4", 2], ["COLD", "rock",      "+0.9", "-1.2", 2],
  ["BURN", "afrobeats", "+3.4", "+0.8", 2], ["KEND", "hip-hop",   "+5.0", "-2.1", 1],
  ["SABR", "pop",       "-2.4", "+0.5", 1], ["BILL", "pop",       "+1.2", "+2.0", 1],
  ["KARO", "latin",     "-0.3", "-1.6", 1], ["DAFT", "electronic","+2.8", "+0.4", 1],
  ["MORG", "country",   "-1.1", "+0.9", 1], ["YOAS", "j-pop",     "+3.6", "+1.7", 1],
  ["THEW", "pop",       "+0.4", "-0.9", 1], ["BLAC", "k-pop",     "-1.4", "+2.2", 1],
  ["REMA", "afrobeats", "+2.1", "-0.4", 1], ["ARCT", "indie",     "-0.8", "+1.3", 1],
  ["QUEE", "rock",      "+1.5", "+0.2", 1], ["FRED", "electronic","-2.7", "+3.1", 1],
  ["PESO", "latin",     "+0.7", "-1.0", 1], ["LANA", "indie",     "+1.9", "-0.3", 1],
  ["ANIT", "brazilian", "-0.5", "+2.4", 1], ["TRAV", "hip-hop",   "+2.6", "+0.6", 1],
  ["ZACH", "country",   "+1.0", "-1.9", 1], ["BEYO", "r&amp;b",   "+0.3", "+1.8", 1],
  ["CALV", "electronic","-1.3", "-0.2", 1], ["TYLA", "afrobeats", "+4.4", "+0.9", 1]
];

function heatmap() {
  // a second pass over the list keeps wide boxes (cards on phones) full too
  const tiles = [...TILES, ...TILES.slice(7)].map(([sym, genre, a, b, size], i) => {
    const tone = v => (v.startsWith("-") ? "dn" : "up");
    const sizeClass = size === 3 ? "big" : size === 2 ? "wide" : "small";
    return `<b class="thumb-heat-tile thumb-heat-tile--${sizeClass} is-${tone(a)}-${tone(b)}" style="animation-delay:-${(i * 0.73 % 5.4).toFixed(2)}s">
      <span class="thumb-heat-sym">${sym}</span>
      <span class="thumb-heat-chg"><em>${a}%</em><em>${b}%</em></span>
      ${size === 3 ? `<span class="thumb-heat-genre">${genre}</span>` : ""}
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

// ideo.cam Analytics SQL: the site's own event log, scrolling past.
const EVENTS = [
  ["kiss_button_click", "mobile"], ["photo_click", "roll 2"], ["theme_change", "tennis rain"],
  ["outbound_link_click", "instagram"], ["spotify_goal", "scored"], ["photo_click", "roll 1"],
  ["kiss_button_click", "desktop"], ["minesweeper_open", ""], ["page_visit", "instagram"],
  ["video_player_open", ""], ["kiss_button_sink", ""], ["outbound_link_click", "twitter"]
];

function eventLog() {
  const rows = [...EVENTS, ...EVENTS].map(([e, d], i) =>
    `<span><i>${String(9 + Math.floor(i / 6)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}</i> ${e}${d ? ` <em>${d}</em>` : ""}</span>`
  ).join("");
  return `<div class="thumb-art thumb-log"><div class="thumb-log-rows">${rows}</div></div>`;
}

const THUMBS = { waveform, heatmap, reels, parlay, events: eventLog };

export function renderThumbArt(name) {
  return THUMBS[name] ? THUMBS[name]() : "";
}
