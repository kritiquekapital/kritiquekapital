// Season colors for kritiquekapital.
// "auto" follows the time of year; a visitor can also pick one, and the choice is remembered.
(() => {
  const SEASONS = {
    winter: { rgb: "143, 214, 255", hex: "#8fd6ff" },
    spring: { rgb: "142, 223, 192", hex: "#8edfc0" },
    summer: { rgb: "239, 196, 136", hex: "#efc488" },
    autumn: { rgb: "255, 184, 157", hex: "#ffb89d" },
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

  apply(saved()); // runs in <head>, so the page paints in the right color

  document.addEventListener("DOMContentLoaded", () => {
    apply(saved());
    const picker = document.getElementById("seasonPicker");
    if (!picker) return;
    picker.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-season]");
      if (!b) return;
      try { localStorage.setItem(KEY, b.dataset.season); } catch {}
      apply(b.dataset.season);
    });
  });
})();
