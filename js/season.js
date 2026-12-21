// Season colors for kritiquekapital.
// "auto" follows the time of year; a visitor can also pick one, and the choice is remembered.
// Tapping the photo in the center (js/radial.js) steps to the next season for this visit only,
// so the site always opens on the current season unless someone picked one in the picker.
(() => {
  const SEASONS = {
    winter: { rgb: "143, 214, 255", hex: "#8fd6ff" },
    spring: { rgb: "142, 223, 192", hex: "#8edfc0" },
    summer: { rgb: "252, 179, 207", hex: "#fcb3cf" },
    autumn: { rgb: "239, 196, 136", hex: "#efc488" },
  };
  const KEY = "kkSeason";

  function byDate(d = new Date()) {
    const m = d.getMonth(); // 0 = January
    if (m === 11 || m <= 1) return "winter";
    if (m <= 4) return "spring";
    if (m <= 7) return "summer";
    return "autumn";
  }
  function saved() {
    try { const v = localStorage.getItem(KEY); return v && (v === "auto" || SEASONS[v]) ? v : "auto"; }
    catch { return "auto"; }
  }
  function apply(choice) {
    const season = choice === "auto" ? byDate() : choice;
    const root = document.documentElement;
    root.style.setProperty("--accent-rgb", SEASONS[season].rgb);
    root.dataset.season = season;
    const icon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
    if (icon) icon.href = season === "winter" ? "/assets/icons/favicon.svg" : "/assets/brand/seasons/favicon-" + season + ".svg";
    document.querySelectorAll("#seasonPicker button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.season === choice));
    });
  }

  const ORDER = ["winter", "spring", "summer", "autumn"];
  let current = saved();

  // step to the next season for this visit (not remembered)
  function cycle() {
    const now = current === "auto" ? byDate() : current;
    current = ORDER[(ORDER.indexOf(now) + 1) % ORDER.length];
    apply(current);
    return current;
  }
  window.kkSeason = { cycle };

  apply(current); // runs in <head>, so the page paints in the right color

  document.addEventListener("DOMContentLoaded", () => {
    apply(current);
    const picker = document.getElementById("seasonPicker");
    if (!picker) return;
    picker.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-season]");
      if (!b) return;
      try { localStorage.setItem(KEY, b.dataset.season); } catch {}
      current = b.dataset.season;
      apply(current);
    });
  });
})();
