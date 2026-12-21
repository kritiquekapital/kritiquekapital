import { escapeHTML } from "../utils.js";
import { track }      from "../analytics.js";
import { renderThumbArt } from "./systems-thumbs.js";

// ── Titles ────────────────────────────────────────────────────────────────────
// A title that starts with ".o" (the .o series) gets its prefix styled on its own.

function renderTitle(title = "") {
  const text = String(title);
  if (text.startsWith(".o")) {
    const rest = text.slice(2);
    return `<span class="systems-o-mark">.o</span>${rest ? `<span class="systems-o-name">${escapeHTML(rest)}</span>` : ""}`;
  }
  return escapeHTML(text);
}

function renderStatus(status, extraClass = "") {
  if (!status?.label) return "";
  const tone = status.tone === "wip" ? "wip" : "live";
  return `<span class="systems-status systems-status--${tone} ${extraClass}">${escapeHTML(status.label)}</span>`;
}

// ── Card ──────────────────────────────────────────────────────────────────────

function renderSeriesNo(seriesPos) {
  if (!seriesPos) return "";
  const pad = n => String(n).padStart(2, "0");
  return `<span class="systems-card-series-no" aria-hidden="true">${pad(seriesPos.n)}<span>/${pad(seriesPos.of)}</span></span>`;
}

function renderSystemsThumb(entry, seriesPos = null) {
  const art = entry.thumbArt ? renderThumbArt(entry.thumbArt) : "";
  if (art) {
    return `<div class="systems-card-thumb systems-card-thumb--art" aria-hidden="true">
         ${art}
       </div>`;
  }
  if (entry.image) {
    return `<div class="systems-card-thumb">
         <img src="${escapeHTML(entry.image)}" alt="" loading="lazy" />
         ${renderSeriesNo(seriesPos)}
       </div>`;
  }
  if (entry.glyph || seriesPos) {
    return `<div class="systems-card-thumb systems-card-thumb--placeholder systems-card-thumb--glyph" aria-hidden="true">
         ${entry.glyph ? `<span class="systems-card-glyph">${escapeHTML(entry.glyph)}</span>` : ""}
         ${renderSeriesNo(seriesPos)}
       </div>`;
  }
  return `<div class="systems-card-thumb systems-card-thumb--placeholder"></div>`;
}

function renderSystemsCard(entry, index, seriesPos = null) {
  const isFeatured = entry.variant === "featured";
  const isSeries   = seriesPos !== null;

  return `
    <article
      class="systems-card systems-card--${escapeHTML(entry.variant)}${isSeries ? " systems-card--series" : ""}"
      data-systems-index="${index}"
      data-systems-variant="${escapeHTML(entry.variant)}"
      tabindex="0"
      role="button"
      aria-expanded="false"
    >
      <div class="systems-card-content">
        <div class="systems-card-text">
          ${entry.cardEyebrow ?? entry.eyebrow
            ? `<div class="systems-card-eyebrow-row">
                 <p class="systems-card-eyebrow">${escapeHTML(entry.cardEyebrow ?? entry.eyebrow)}</p>
                 ${entry.thumbArt ? renderSeriesNo(seriesPos) : ""}
               </div>`
            : ""}
          <h3 class="systems-card-title">${renderTitle(entry.title ?? "")}</h3>
          ${entry.tagline
            ? `<p class="systems-card-tagline">${escapeHTML(entry.tagline)}</p>`
            : ""}
          <p class="systems-card-hook">${escapeHTML(entry.cardHook ?? entry.hook ?? "")}</p>
          <div class="systems-card-foot">
            ${isFeatured
              ? `<span class="systems-card-cta">view project →</span>`
              : `<span class="systems-card-cta systems-card-cta--mini">details ▾</span>`}
            ${renderStatus(entry.status)}
          </div>
        </div>
        ${renderSystemsThumb(entry, seriesPos)}
      </div>

      ${!isFeatured
        ? `
          <div class="systems-card-expand">
            <ul class="systems-card-expand-list">
              ${(entry.expandBullets ?? [])
                .map(b => `<li>${escapeHTML(b)}</li>`)
                .join("")}
            </ul>
          </div>
        `
        : ""}
    </article>
  `;
}

// ── Groups (the .o series shelf, then everything else) ───────────────────────

function groupEntries(module, entries) {
  const groups = Array.isArray(module.groups) ? module.groups : [];
  if (!groups.length) return [{ group: null, items: entries.map((entry, index) => ({ entry, index })) }];

  const out = groups.map(group => ({ group, items: [] }));
  const leftovers = [];
  entries.forEach((entry, index) => {
    const slot = out.find(g => g.group.key === entry.group);
    (slot ? slot.items : leftovers).push({ entry, index });
  });
  if (leftovers.length) out.push({ group: null, items: leftovers });
  return out.filter(g => g.items.length);
}

function renderGroup({ group, items }) {
  const isSeries = Boolean(group?.series);
  const cards = items
    .map(({ entry, index }, i) =>
      renderSystemsCard(entry, index, isSeries ? { n: i + 1, of: items.length } : null))
    .join("");

  if (!group) return `<div class="systems-grid">${cards}</div>`;

  return `
    <div class="systems-group${isSeries ? " systems-group--series" : ""}">
      <header class="systems-group-head">
        <h3 class="systems-group-label">${renderTitle(group.label ?? "")}</h3>
        ${group.note ? `<p class="systems-group-note">${escapeHTML(group.note)}</p>` : ""}
      </header>
      <div class="systems-grid${isSeries ? " systems-grid--series" : ""}">${cards}</div>
    </div>
  `;
}

// ── Featured detail stage ────────────────────────────────────────────────────

function renderLink(link, extraClass = "") {
  if (!link?.href) return "";
  return `<a class="systems-detail-inline-link ${extraClass}" href="${escapeHTML(link.href)}" target="_blank" rel="noopener">
       ${escapeHTML(link.label ?? "read more")} ↗
     </a>`;
}

function renderSeriesNav(nav, entries) {
  if (!nav) return "";
  const prev = nav.prev !== null ? entries[nav.prev] : null;
  const next = nav.next !== null ? entries[nav.next] : null;
  return `
    <nav class="systems-series-nav" aria-label="more in the .o series">
      ${prev
        ? `<button class="systems-series-step" type="button" data-systems-goto="${nav.prev}">
             <span class="systems-series-step-dir">‹ previous</span>
             <span class="systems-series-step-title">${renderTitle(prev.title)}</span>
           </button>`
        : `<span></span>`}
      ${next
        ? `<button class="systems-series-step systems-series-step--next" type="button" data-systems-goto="${nav.next}">
             <span class="systems-series-step-dir">next ›</span>
             <span class="systems-series-step-title">${renderTitle(next.title)}</span>
           </button>`
        : `<span></span>`}
    </nav>
  `;
}

function renderSystemsDetail(entry, entries = [], nav = null) {
  const stats = Array.isArray(entry.stats) ? entry.stats : [];
  const takeaways = Array.isArray(entry.takeaways) ? entry.takeaways : [];
  const links = Array.isArray(entry.links) ? entry.links : [];

  return `
    <div class="systems-detail${nav ? " systems-detail--series" : ""}">
      <button class="systems-detail-back" type="button" aria-label="back to systems">
        <span>‹</span> systems
      </button>

      <div class="systems-detail-body">
        ${nav
          ? `<p class="systems-detail-series">${renderTitle(".o")}<span> series · ${String(nav.n).padStart(2, "0")} of ${String(nav.of).padStart(2, "0")}</span></p>`
          : ""}
        ${entry.eyebrow
          ? `<p class="systems-detail-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        <h2 class="systems-detail-title">${renderTitle(entry.title ?? "")}</h2>
        ${entry.tagline
          ? `<p class="systems-detail-tagline">${escapeHTML(entry.tagline)}</p>`
          : ""}

        ${entry.writeupLink || links.length || entry.status
          ? `<div class="systems-detail-links">
               ${renderLink(entry.writeupLink)}
               ${links.map(l => renderLink(l, "systems-detail-inline-link--quiet")).join("")}
               ${renderStatus(entry.status, "systems-status--detail")}
             </div>`
          : ""}

        <p class="systems-detail-hook">${escapeHTML(entry.hook ?? "")}</p>

        ${stats.length
          ? `
            <div class="systems-detail-stats">
              ${stats
                .map(s => `
                  <div class="systems-detail-stat">
                    <p class="systems-detail-stat-value">${escapeHTML(s.value ?? "")}</p>
                    <p class="systems-detail-stat-label">${escapeHTML(s.label ?? "")}</p>
                  </div>
                `)
                .join("")}
            </div>
          `
          : ""}

        ${entry.codeSnippet
          ? `
            <div class="systems-detail-code">
              <p class="systems-detail-section-label">${escapeHTML(entry.codeSnippet.label ?? "")}</p>
              <pre class="systems-detail-code-block"><code>${escapeHTML(entry.codeSnippet.code ?? "")}</code></pre>
              ${entry.codeSnippet.caption
                ? `<p class="systems-detail-code-caption">${escapeHTML(entry.codeSnippet.caption)}</p>`
                : ""}
            </div>
          `
          : ""}

        ${takeaways.length
          ? `
            <div class="systems-detail-takeaways">
              <p class="systems-detail-section-label">key takeaways</p>
              <ul class="systems-detail-takeaways-list">
                ${takeaways.map(t => `<li>${escapeHTML(t)}</li>`).join("")}
              </ul>
            </div>
          `
          : ""}

        ${renderSeriesNav(nav, entries)}
      </div>
    </div>
  `;
}

// ── Bind ──────────────────────────────────────────────────────────────────────

function bindSystemsGrid(scope = document) {
  scope.querySelectorAll(".systems-project-grid-module").forEach(moduleEl => {
    if (moduleEl.dataset.systemsBound === "true") return;

    let entries = [];
    let seriesKeys = [];
    try {
      entries = JSON.parse(moduleEl.dataset.systemsEntries ?? "[]");
      seriesKeys = JSON.parse(moduleEl.dataset.systemsSeries ?? "[]");
    } catch {
      entries = [];
      seriesKeys = [];
    }

    const gridShell   = moduleEl.querySelector(".systems-grid-shell");
    const detailShell = moduleEl.querySelector(".systems-detail-shell");
    if (!gridShell || !detailShell) return;

    // Where an entry sits in its series, for the "01 of 03" line and prev / next.
    const seriesNav = index => {
      const key = entries[index]?.group;
      if (!key || !seriesKeys.includes(key)) return null;
      const members = entries
        .map((e, i) => (e.group === key && e.variant === "featured" ? i : null))
        .filter(i => i !== null);
      const pos = members.indexOf(index);
      if (pos < 0) return null;
      return {
        n: pos + 1,
        of: members.length,
        prev: pos > 0 ? members[pos - 1] : null,
        next: pos < members.length - 1 ? members[pos + 1] : null
      };
    };

    const showGrid = () => {
      detailShell.classList.remove("is-active");
      gridShell.classList.remove("is-hidden");
    };

    const showDetail = (index, via = "grid") => {
      const entry = entries[index];
      if (!entry) return;

      detailShell.innerHTML = renderSystemsDetail(entry, entries, seriesNav(index));
      gridShell.classList.add("is-hidden");
      detailShell.classList.add("is-active");
      detailShell.scrollTop = 0; // keeps the top visible regardless of prior grid scroll

      detailShell.querySelector(".systems-detail-back")
        ?.addEventListener("click", showGrid);

      detailShell.querySelectorAll("[data-systems-goto]").forEach(btn => {
        btn.addEventListener("click", () => showDetail(Number(btn.dataset.systemsGoto), "series-nav"));
      });

      track("systems_project_open", { project: entry.id ?? index, via });
    };

    gridShell.querySelectorAll(".systems-card").forEach(card => {
      const index   = Number(card.dataset.systemsIndex);
      const variant = card.dataset.systemsVariant;

      const activate = () => {
        if (variant === "featured") {
          showDetail(index);
        } else {
          const wasExpanded = card.classList.toggle("is-expanded");
          card.setAttribute("aria-expanded", wasExpanded ? "true" : "false");
          track("systems_project_expand", {
            project: entries[index]?.id ?? index,
            expanded: wasExpanded
          });
        }
      };

      card.addEventListener("click", activate);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    moduleEl.dataset.systemsBound = "true";
  });
}

// ── Export ────────────────────────────────────────────────────────────────────

export function renderSystemsProjectGridModule(module) {
  const entries = Array.isArray(module.entries) ? module.entries : [];
  const seriesKeys = (Array.isArray(module.groups) ? module.groups : [])
    .filter(g => g.series)
    .map(g => g.key);

  queueMicrotask(() => bindSystemsGrid(document));

  return `
    <section
      class="module systems-project-grid-module"
      data-systems-entries='${escapeHTML(JSON.stringify(entries))}'
      data-systems-series='${escapeHTML(JSON.stringify(seriesKeys))}'
    >
      <div class="systems-grid-shell">
        ${groupEntries(module, entries).map(renderGroup).join("")}
      </div>
      <div class="systems-detail-shell"></div>
    </section>
  `;
}
