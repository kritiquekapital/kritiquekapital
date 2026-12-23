// ── Under construction ──────────────────────────────────────────────────────
// A section in this list still opens from the wheel, but shows a faded preview
// behind construction tape, and nothing in it can be clicked. To open a
// section back up, take its line out of the list.

const UNDER_CONSTRUCTION = {
  music: "under construction"
};

function tapeBand(label, modifier) {
  const band = document.createElement("div");
  band.className = `construction-tape-band construction-tape-band--${modifier}`;
  band.textContent = Array(12).fill(label).join("  ·  ");
  return band;
}

for (const [section, label] of Object.entries(UNDER_CONSTRUCTION)) {
  const panel = document.querySelector(`.section-panel[data-section="${section}"]`);
  const content = panel?.querySelector(".panel-content");
  if (!panel || !content) continue;

  panel.classList.add("is-under-construction");
  [...content.children].forEach(child => {
    child.inert = true;
    child.setAttribute("aria-hidden", "true");
  });

  const tape = document.createElement("div");
  tape.className = "construction-tape";
  tape.setAttribute("role", "note");
  tape.setAttribute("aria-label", `${section} is ${label}`);
  tape.append(tapeBand(label, "a"), tapeBand(label, "b"));
  content.append(tape);
}
