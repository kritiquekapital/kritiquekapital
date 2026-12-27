import { escapeHTML }             from "../utils.js";
import { track, bindScrollDepth } from "../analytics.js";
import { filmInfo }               from "../data/film-info.js";
import { filmSection }            from "../sections/film-section.js";

// ── Tabs ──────────────────────────────────────────────────────────────────────

function renderWritingTabs(entries = [], activeIndex = 0) {
  if (entries.length <= 1) return "";

  return `
    <div class="writing-tabs" role="tablist" aria-label="writings">
      ${entries
        .map(
          (entry, index) => `
          <button
            class="writing-tab ${index === activeIndex ? "is-active" : ""}"
            type="button"
            role="tab"
            aria-selected="${index === activeIndex ? "true" : "false"}"
            data-writing-index="${index}"
            ${entry.group ? `data-group="${escapeHTML(entry.group)}"` : ""}
          >
            ${escapeHTML(entry.label ?? entry.title ?? `writing ${index + 1}`)}
          </button>
        `
        )
        .join("")}
    </div>
  `;
}

function renderWritingSubTabs(entry = {}, activeSubIndex = 0) {
  const subEntries = Array.isArray(entry.entries) ? entry.entries : [];

  if (subEntries.length <= 1) return "";

  return `
    <div class="writing-subtabs" role="tablist" aria-label="writing series entries">
      ${subEntries
        .map(
          (subEntry, index) => `
            <button
              class="writing-subtab ${index === activeSubIndex ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${index === activeSubIndex ? "true" : "false"}"
              data-writing-subindex="${index}"
            >
              <span class="writing-subtab-roman">
                ${escapeHTML(subEntry.label ?? `${index + 1}.`)}
              </span>

              ${JSON.stringify(subEntry)
                ? `
                  <span class="writing-subtab-title">
                    ${escapeHTML(subEntry.fullLabel)}
                  </span>
                `
                : ""}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}
// ── Text entry ────────────────────────────────────────────────────────────────

// body items: a string is a paragraph; an object is a quote set apart; a list is one
// paragraph broken up by quotes or line breaks (it still counts as one for cues).
// quote: { quote, by?, lead?, plain? } – quote can be a list of lines, and a line
// can be { speaker, text }; lead = large opening quote, plain = quieter, for long extracts
// [[double brackets]] in a paragraph mark a short quote that stays in the sentence
function renderWritingText(text) {
  return escapeHTML(text).replace(/\[\[(.+?)\]\]/g, '<q class="writing-voice">$1</q>');
}

function renderQuoteLine(line) {
  if (typeof line === "string") return `<p>${escapeHTML(line)}</p>`;
  return `
    <p class="writing-quote-turn">
      <span class="writing-quote-speaker">${escapeHTML(line.speaker)}</span>
      <span>${escapeHTML(line.text)}</span>
    </p>
  `;
}

function renderWritingBlock(part) {
  if (typeof part === "string") return `<p class="writing-paragraph">${renderWritingText(part)}</p>`;

  const kind = part.lead ? " is-lead" : part.plain ? " is-plain" : "";
  return `
    <figure class="writing-quote${kind}">
      <blockquote class="writing-quote-text">
        ${[part.quote].flat().map(renderQuoteLine).join("")}
      </blockquote>
      ${part.by ? `<figcaption class="writing-quote-by">${escapeHTML(part.by)}</figcaption>` : ""}
    </figure>
  `;
}

// ── Film cards ───────────────────────────────────────────────────────────────
// films (optional): [{ slug, title, year, group?, piece? }] – the films an essay
// leans on. They sit in the details, just above works cited (the side card on
// desktop, the end note on phones). Each is a small upright tile with the poster
// and credit from the film section's data, and jumps to that film there: to its
// full write-up (piece) or its small card.
const FILM_POSTERS = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/posters";

function renderFilmCards(films) {
  const list = Array.isArray(films) ? films.filter(f => f && f.slug && f.title) : [];
  if (!list.length) return "";
  return `
    <div class="writing-films">
      <p class="writing-meta-label">in the film section</p>
      <div class="writing-films-row">
      ${list.map(f => {
        const director = (filmInfo[f.slug]?.director ?? []).slice(0, 2).join(" & ");
        const meta = [director, f.year].filter(Boolean).map(escapeHTML).join(" · ");
        return `
          <button type="button" class="writing-film" data-writing-film="${escapeHTML(f.slug)}"
            data-film-group="${escapeHTML(f.group ?? "world-cinema")}" ${f.piece ? `data-film-piece="${escapeHTML(f.piece)}"` : ""}>
            <span class="writing-film-poster">
              <img src="${escapeHTML(`${FILM_POSTERS}/${f.slug}.jpg`)}" alt="" loading="lazy" decoding="async" data-writing-film-poster>
              <span class="writing-film-poster-blank" aria-hidden="true">${escapeHTML(f.title)}</span>
            </span>
            <span class="writing-film-text">
              <span class="writing-film-title">${escapeHTML(f.title)}</span>
              ${meta ? `<span class="writing-film-meta">${meta}</span>` : ""}
              <span class="writing-film-go">see it in film →</span>
            </span>
          </button>`;
      }).join("")}
      </div>
    </div>
  `;
}

// one listener for every film card: open the film section, then jump to the film
if (typeof document !== "undefined") {
  document.addEventListener("click", event => {
    const card = event.target instanceof Element ? event.target.closest("[data-writing-film]") : null;
    if (!card) return;
    const detail = { group: card.dataset.filmGroup, piece: card.dataset.filmPiece, card: card.dataset.writingFilm };
    document.dispatchEvent(new CustomEvent("kk:open-section", { detail: { section: "film", via: "film-card" } }));
    setTimeout(() => document.dispatchEvent(new CustomEvent("film:goto", { detail })), 450);
    track("writing_film_open", { film: detail.card });
  });
  // a poster that isn't on r2 yet: drop it so the title card underneath shows
  document.addEventListener("error", event => {
    if (event.target instanceof HTMLImageElement && event.target.hasAttribute("data-writing-film-poster")) event.target.remove();
  }, true);
}

function renderWritingBody(entry = {}) {
  const paragraphs = Array.isArray(entry.body) ? entry.body : [];

  return `
    <div class="writing-body-card">
      <div class="writing-body-scroll">
        ${entry.title
          ? `<h2 class="writing-body-title">${escapeHTML(entry.title)}</h2>`
          : ""}
        ${entry.dek
          ? `<p class="writing-body-dek">${escapeHTML(entry.dek)}</p>`
          : ""}
        <div class="writing-body-rule"></div>
        <div class="writing-body-text">
          ${paragraphs
            .map(item => `<div class="writing-block">${[item].flat().map(renderWritingBlock).join("")}</div>`)
            .join("")}
        </div>
        ${renderWritingEndCard(entry)}
      </div>
    </div>
  `;
}

// ── Short takes entry ─────────────────────────────────────────────────────────

// type "writing-takes": one scroll of short pieces in theme groups, with chips that
// jump to a group. Each take: era line, a card per work it reads (styled like the
// film section's title cards), an optional title, then the text.
// take: { id, title?, era, works: [{ work, by, form, year, link }], body }
// figure (optional): { src, alt, caption?, after? } – a picture set into the text,
// after paragraph `after` (default 1, so it follows the opening paragraph)
function renderTakeWork(work = {}) {
  const meta = [work.by, work.form, work.year].filter(Boolean).map(escapeHTML).join(" · ");
  return `
    <div class="take-work">
      <span class="take-work-rule" aria-hidden="true"></span>
      <span class="take-work-title">${escapeHTML(work.work ?? "")}</span>
      ${meta ? `<span class="take-work-meta">${meta}</span>` : ""}
      ${work.link
        ? `<a class="take-work-link" href="${escapeHTML(work.link)}" target="_blank" rel="noopener noreferrer" data-take-link>${/film/.test(work.form ?? "") ? "watch it free" : "read it free"} ↗</a>`
        : ""}
    </div>
  `;
}

const FOLDOUT_ORDER = [["front", 2], ["back", 0], ["back", 1], ["back", 2], ["front", 0], ["front", 1]];

function renderFoldout(figure, caption) {
  const sides = { front: figure, back: figure.back };
  return `
    <figure class="take-figure take-foldout" data-foldout>
      <button class="foldout-card" type="button" data-foldout-zoom aria-label="see the brochure full screen">
        <span class="foldout-faces">
          <img class="foldout-front" src="${escapeHTML(figure.src)}" alt="${escapeHTML(figure.alt ?? "")}" loading="lazy" decoding="async">
          <img class="foldout-back" src="${escapeHTML(figure.back.src)}" alt="${escapeHTML(figure.back.alt ?? "")}" loading="lazy" decoding="async">
        </span>
      </button>
      <div class="foldout-strip" tabindex="0" role="group" aria-label="the brochure, panel by panel" hidden>
        ${FOLDOUT_ORDER.map(([side, column], i) => `
          <div class="foldout-panel" role="img" aria-label="panel ${i + 1} of ${FOLDOUT_ORDER.length}">
            <img src="${escapeHTML(sides[side].src)}" alt="" loading="lazy" decoding="async" style="--column:${column}">
          </div>`).join("")}
      </div>
      ${caption ? `<figcaption class="take-figure-caption">${caption}</figcaption>` : ""}
      <div class="foldout-buttons">
        <button class="writing-pres-link foldout-turn" type="button" data-foldout-turn>turn it over</button>
        <button class="writing-pres-link foldout-read" type="button" data-foldout-read aria-expanded="false">read it panel by panel</button>
      </div>
    </figure>
  `;
}

function renderTakeFigure(figure = {}, work = null) {
  if (!figure.src) return "";
  const caption = work
    ? `<span class="take-figure-title">${escapeHTML(work.work)}</span>${[work.by, work.form, work.year].filter(Boolean).map(escapeHTML).join(" · ")}`
    : figure.caption ? escapeHTML(figure.caption) : "";
  if (figure.back?.src) return renderFoldout(figure, caption);
  return `
    <figure class="take-figure">
      <img src="${escapeHTML(figure.src)}" alt="${escapeHTML(figure.alt ?? "")}" loading="lazy" decoding="async">
      ${caption ? `<figcaption class="take-figure-caption${work ? " is-work" : ""}">${caption}</figcaption>` : ""}
    </figure>
  `;
}

function renderTake(take = {}) {
  const works = Array.isArray(take.works) ? take.works : [];
  const body  = Array.isArray(take.body) ? take.body : [];
  const figure   = take.figure?.src ? take.figure : null;
  const figureAt = Number.isInteger(take.figure?.after) ? take.figure.after : 1;
  const shown    = figure && works.length === 1 && !works[0].link && figure.caption?.includes(works[0].work) ? works[0] : null;

  return `
    <article class="take" ${take.id ? `id="${escapeHTML(take.id)}"` : ""}>
      ${take.era ? `<p class="take-era">${escapeHTML(take.era)}</p>` : ""}
      ${take.title ? `<h4 class="take-title">${escapeHTML(take.title)}</h4>` : ""}
      ${works.length && !shown
        ? `<div class="take-works${works.length > 1 ? " is-several" : ""}">${works.map(renderTakeWork).join("")}</div>`
        : ""}
      ${body.map((item, i) => `
        ${figure && i === figureAt ? renderTakeFigure(figure, shown) : ""}
        <div class="writing-block">${[item].flat().map(renderWritingBlock).join("")}</div>`).join("")}
      ${figure && figureAt >= body.length ? renderTakeFigure(figure, shown) : ""}
    </article>
  `;
}

function renderPinnedPicture(pinned) {
  if (!pinned?.src) return "";
  const meta = [pinned.by, pinned.form, pinned.year].filter(Boolean).map(escapeHTML).join(" · ");
  return `
    <figure class="takes-pin">
      <button class="takes-pin-open" type="button" data-takes-pin aria-label="see ${escapeHTML(pinned.work ?? "the picture")} full screen">
        <img src="${escapeHTML(pinned.src)}" alt="${escapeHTML(pinned.alt ?? "")}" decoding="async">
      </button>
      <figcaption class="takes-pin-caption"><em>${escapeHTML(pinned.work ?? "")}</em>${meta ? `<span>${meta}</span>` : ""}</figcaption>
    </figure>
  `;
}

function renderTakesBody(entry = {}) {
  const groups = Array.isArray(entry.groups) ? entry.groups : [];

  return `
    <div class="writing-body-card writing-takes">
      <div class="writing-body-scroll">
        ${entry.title
          ? `<h2 class="writing-body-title">${escapeHTML(entry.title)}</h2>`
          : ""}
        ${entry.dek
          ? `<p class="writing-body-dek">${escapeHTML(entry.dek)}</p>`
          : ""}
        ${groups.length > 1
          ? `<nav class="takes-jump" aria-label="groups">
               ${groups
                 .map((group, i) => `
                   <button class="takes-jump-chip" type="button" data-takes-jump="${i}">
                     ${escapeHTML(group.label ?? "")}
                     <span class="takes-jump-count">${(group.takes ?? []).length}</span>
                   </button>`)
                 .join("")}
             </nav>`
          : ""}
        ${renderPinnedPicture(entry.pinned)}
        <div class="writing-body-rule"></div>
        <div class="writing-body-text takes-groups">
          ${groups
            .map((group, i) => `
              <section class="takes-group" data-takes-group="${i}">
                ${group.label ? `<h3 class="takes-group-label">${escapeHTML(group.label)}</h3>` : ""}
                ${(group.takes ?? []).map(renderTake).join("")}
              </section>`)
            .join("")}
        </div>
        ${renderWritingEndCard(entry)}
      </div>
    </div>
  `;
}

function bindTakes(scope = document) {
  const card = scope.querySelector(".writing-takes");
  if (!card) return;

  card.querySelectorAll("[data-takes-jump]").forEach(chip => {
    chip.addEventListener("click", event => {
      event.preventDefault();
      const target = card.querySelector(`[data-takes-group="${chip.dataset.takesJump}"]`);
      if (!target) return;

      const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      const scroller = card.querySelector(".writing-body-scroll");
      // Desktop scrolls inside the card; phones scroll the page, so fall back to that
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4 && getComputedStyle(scroller).overflowY !== "visible") {
        const top = scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12;
        scroller.scrollTo({ top, behavior: smooth });
      } else {
        target.scrollIntoView({ block: "start", behavior: smooth });
      }
      track("writing_takes_jump", { group: Number(chip.dataset.takesJump) });
    });
  });

  card.querySelector("[data-takes-pin]")?.addEventListener("click", async event => {
    const picture = event.currentTarget.querySelector("img");
    if (!picture?.naturalWidth) return;
    let viewer;
    try { viewer = await import("../viewer.js"); } catch { return; }
    viewer.openGallery(
      [{ src: picture.getAttribute("src"), alt: picture.alt, caption: escapeHTML(picture.alt) }],
      0,
      { label: `${picture.alt} viewer`, ratio: picture.naturalWidth / picture.naturalHeight, stackInfo: false }
    );
    track("writing_takes_pin_open");
  });

  card.querySelectorAll("[data-foldout]").forEach(figure => {
    const take = figure.closest(".take")?.id ?? "";
    const turn = figure.querySelector("[data-foldout-turn]");
    const read = figure.querySelector("[data-foldout-read]");
    const zoom = figure.querySelector("[data-foldout-zoom]");
    const strip = figure.querySelector(".foldout-strip");

    turn.addEventListener("click", () => {
      const turned = figure.classList.toggle("is-turned");
      turn.textContent = turned ? "turn it back" : "turn it over";
      if (turned) track("writing_take_flipbook", { take, view: "turn" });
    });

    read.addEventListener("click", () => {
      const open = strip.hidden;
      strip.hidden = !open;
      zoom.hidden = open;
      read.textContent = open ? "back to the whole thing" : "read it panel by panel";
      read.setAttribute("aria-expanded", String(open));
      if (open) {
        strip.scrollLeft = 0;
        track("writing_take_flipbook", { take, view: "panels" });
      }
    });

    zoom.addEventListener("click", async () => {
      const sides = [...figure.querySelectorAll(".foldout-faces img")];
      let viewer;
      try { viewer = await import("../viewer.js"); } catch { return; }
      viewer.openGallery(
        sides.map(img => ({ src: img.getAttribute("src"), alt: img.alt, caption: escapeHTML(img.alt) })),
        figure.classList.contains("is-turned") ? 1 : 0,
        { label: "brochure viewer", ratio: 4 / 3, stackInfo: false }
      );
      track("writing_take_flipbook", { take, view: "fullscreen" });
    });
  });

  card.querySelectorAll("[data-take-link]").forEach(link => {
    link.addEventListener("click", () => {
      track("writing_take_link", { take: link.closest(".take")?.id ?? "" });
    });
  });
}

// The piece that plays beside a writing entry (song, clip, etc.). On phones it is
// the now-playing bar every entry has; without a companion the bar only expands.
// companion: { title, by, year, why?, src, aspectRatio, cue? } – why = a line or two on the choice
// cue: same fields plus `paragraph` – swaps in when the reader gets there. Use a
// list for several, in reading order; { paragraph, opener: true } brings the first song back
function companionSrc(src = "") {
  return `${src}${src.includes("?") ? "&" : "?"}playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
}

function companionCredit(media = {}) {
  return [media.by, media.year].filter(Boolean).join(", ");
}

function companionLabel(media = {}) {
  return [media.title, media.by].filter(Boolean).join("\u00a0– ");
}

function renderWritingCompanion(entry = {}) {
  const media = entry.companion?.src ? entry.companion : null;

  return `
    <div class="writing-companion ${media ? "" : "is-bare"}">
      <div class="writing-companion-bar">
        ${media
          ? `<button class="writing-companion-play" type="button" aria-label="play"></button>`
          : ""}
        <button class="writing-companion-expand" type="button" aria-expanded="false" aria-label="show details">
          <span class="writing-companion-bar-text">
            <span class="writing-companion-bar-title">${escapeHTML(media ? media.title ?? "" : entry.title ?? "")}</span>
            <span class="writing-companion-bar-by">${escapeHTML(media ? media.by ?? "" : "details")}</span>
          </span>
          <span class="writing-companion-chevron" aria-hidden="true"></span>
        </button>
      </div>
      ${media
        ? `
          <div
            class="writing-companion-frame"
            style="aspect-ratio: ${escapeHTML(media.aspectRatio ?? "16 / 9")};"
          >
            <iframe
              src="${escapeHTML(companionSrc(media.src))}"
              title="${escapeHTML(companionLabel(media))}"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
              loading="lazy"
            ></iframe>
            <button class="writing-companion-sound" type="button">turn sound on</button>
          </div>
          <div class="writing-companion-caption">
            <p class="writing-meta-label">companion piece</p>
            <p class="writing-companion-title">${escapeHTML(media.title ?? "")}</p>
            <p class="writing-companion-credit">${escapeHTML(companionCredit(media))}</p>
          </div>
          <p class="writing-companion-why">${escapeHTML(media.why ?? "")}</p>
        `
        : ""}
    </div>
  `;
}

function renderWritingSources(sources) {
  const list = Array.isArray(sources) ? sources.filter(s => s && s.text) : [];
  if (!list.length) return "";

  return `
    <details class="writing-meta-sources">
      <summary class="writing-meta-sources-toggle">
        <span class="writing-meta-label">works cited</span>
        <span class="writing-meta-sources-count">${list.length}</span>
      </summary>
      <ol class="writing-meta-sources-list">
        ${list
          .map(s => `
            <li class="writing-meta-source">
              <span class="writing-meta-source-text">${escapeHTML(s.text)}</span>
              ${s.url
                ? `<a class="writing-meta-source-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(sourceHost(s.url))} ↗</a>`
                : ""}
            </li>`)
          .join("")}
      </ol>
    </details>
  `;
}

function sourceHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "link";
  }
}

// The eyebrow only earns its place when it isn't repeating the active tab
function showEyebrow(entry, seriesLabel = "") {
  const clean = text => String(text ?? "").trim().toLowerCase();
  return Boolean(entry.eyebrow) && clean(entry.eyebrow) !== clean(seriesLabel);
}

// Phones: the piece's details sit under its last paragraph (or last slide) as an
// end note, so the song pill can stay small. Desktop keeps them in the side card.
// every song a piece plays, in order, once each (a cue can bring back the opener)
function companionSongs(media) {
  if (!media?.src) return [];
  const songs = [media];
  [media.cue ?? []].flat().forEach(cue => {
    if (!cue.opener && cue.src && !songs.some(s => s.src === cue.src)) songs.push(cue);
  });
  return songs;
}

function renderWritingEndCard(entry = {}) {
  const media  = entry.companion?.src ? entry.companion : null;
  const tags   = Array.isArray(entry.tags) ? entry.tags : [];
  const fields = [
    { label: "author",      value: entry.author      ?? null },
    { label: "form",        value: entry.form        ?? null },
    { label: "subject",     value: entry.subject     ?? null },
    { label: "publication", value: entry.publication ?? null },
    { label: "year",        value: entry.year        ?? null },
  ].filter(f => f.value);
  if (!fields.length && !tags.length && !entry.note && !entry.sources?.length && !entry.links?.length && !entry.films?.length && !media) return "";

  return `
    <footer class="writing-end-card">
      ${renderPresentationLinks(entry.links)}
      ${media
        ? (() => {
            const songs = companionSongs(media);
            const many  = songs.length > 1;
            return `
              <div class="writing-end-songs" data-song-count="${songs.length}">
                <button class="writing-end-song" type="button" data-end-play aria-label="play">
                  <span class="writing-end-video" aria-hidden="true"></span>
                  <span class="writing-end-song-play" aria-hidden="true"></span>
                  <span class="writing-meta-label">${many ? `companion piece <span class="writing-end-song-count">1 of ${songs.length}</span>` : "companion piece"}</span>
                  <span class="writing-end-song-title">${escapeHTML(media.title ?? "")}</span>
                  <span class="writing-end-song-by">${escapeHTML(companionCredit(media))}</span>
                </button>
                ${media.why ? `<p class="writing-end-song-why">${escapeHTML(media.why)}</p>` : `<p class="writing-end-song-why" hidden></p>`}
                ${many
                  ? `<div class="writing-end-song-nav">
                       <button class="writing-end-song-step" type="button" data-song-step="-1" aria-label="previous song">‹</button>
                       ${songs.map((s, i) => `<button class="writing-end-song-dot${i ? "" : " is-current"}" type="button" data-song-pick="${i}" aria-label="${escapeHTML(s.title ?? `song ${i + 1}`)}"></button>`).join("")}
                       <button class="writing-end-song-step" type="button" data-song-step="1" aria-label="next song">›</button>
                     </div>`
                  : ""}
              </div>`;
          })()
        : ""}
      ${fields.length
        ? `<dl class="writing-end-fields">
             ${fields
               .map(f => `
                 <div class="writing-end-field">
                   <dt class="writing-meta-label">${escapeHTML(f.label)}</dt>
                   <dd class="writing-meta-value">${escapeHTML(f.value)}</dd>
                 </div>`)
               .join("")}
           </dl>`
        : ""}
      ${entry.note ? `<p class="writing-end-note">${escapeHTML(entry.note)}</p>` : ""}
      ${tags.length
        ? `<div class="writing-meta-tags">${tags.map(tag => `<span class="writing-meta-tag">${escapeHTML(tag)}</span>`).join("")}</div>`
        : ""}
      ${renderFilmCards(entry.films)}
      ${renderWritingSources(entry.sources)}
    </footer>
  `;
}

function renderWritingMeta(entry = {}, seriesLabel = "") {
  const tags = Array.isArray(entry.tags) ? entry.tags : [];

  const fields = [
    { label: "author",      value: entry.author      ?? null },
    { label: "form",        value: entry.form        ?? null },
    { label: "subject",     value: entry.subject     ?? null },
    { label: "publication", value: entry.publication ?? null },
    { label: "year",        value: entry.year        ?? null },
  ].filter(f => f.value);

  return `
    <aside class="writing-meta-card">
      <div class="writing-meta-inner">
        ${showEyebrow(entry, seriesLabel)
          ? `<p class="writing-meta-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        ${renderWritingCompanion(entry)}

        ${fields.length
          ? `<div class="writing-meta-fields">
               ${fields
                 .map(f => `
                   <div class="writing-meta-field" data-field="${escapeHTML(f.label)}">
                     <p class="writing-meta-label">${escapeHTML(f.label)}</p>
                     <p class="writing-meta-value">${escapeHTML(f.value)}</p>
                   </div>`)
                 .join("")}
             </div>`
          : ""}

        ${tags.length
          ? `<div class="writing-meta-tags">
               ${tags.map(tag => `<span class="writing-meta-tag">${escapeHTML(tag)}</span>`).join("")}
             </div>`
          : ""}

        ${entry.note
          ? `<div class="writing-meta-note">
               <p class="writing-meta-note-text">${escapeHTML(entry.note)}</p>
             </div>`
          : ""}

        ${renderFilmCards(entry.films)}
        ${renderWritingSources(entry.sources)}
      </div>
    </aside>
  `;
}

// ── Presentation entry ────────────────────────────────────────────────────────

function renderSlide(slide, index) {
  const isActive = index === 0;
  const baseClass = `writing-pres-slide ${isActive ? "is-active" : ""}`;

  if (slide.type === "video") {
    return `
      <div
        class="${baseClass} writing-pres-slide--video"
        data-slide-index="${index}"
      >
        <iframe
          class="writing-pres-iframe"
          src=""
          data-src="https://www.youtube.com/embed/${escapeHTML(slide.videoId)}?rel=0"
          title="${escapeHTML(slide.alt ?? `video ${index + 1}`)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          frameborder="0"
        ></iframe>
      </div>
    `;
  }

  return `
    <img
      class="${baseClass}"
      src="${escapeHTML(slide.src)}"
      alt="${escapeHTML(slide.alt ?? `slide ${index + 1}`)}"
      loading="${isActive ? "eager" : "lazy"}"
      data-slide-index="${index}"
    />
  `;
}

function renderPresentationBody(entry = {}) {
  const slides = Array.isArray(entry.slides) ? entry.slides : [];

  return `
    <div class="writing-pres-viewer">
      <div class="writing-pres-track">
        ${slides.map((slide, index) => renderSlide(slide, index)).join("")}
        ${renderWritingEndCard(entry)}
      </div>

      <button class="writing-pres-arrow writing-pres-arrow-prev" type="button" aria-label="previous slide" disabled>
        <span>‹</span>
      </button>
      <button class="writing-pres-arrow writing-pres-arrow-next" type="button" aria-label="next slide" ${slides.length <= 1 ? "disabled" : ""}>
        <span>›</span>
      </button>

      ${slides.some(slide => slide.type !== "video" && slide.src) ? `
      <button class="writing-pres-zoom" type="button" aria-label="View full screen and zoom">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
      </button>` : ""}

      <div class="writing-pres-counter" aria-live="polite">
        <span class="writing-pres-counter-current">1</span>
        <span>/</span>
        <span>${slides.length}</span>
      </div>
    </div>
  `;
}

// links (optional): [{ label, url }] – buttons under the dek, e.g. a project site
function renderPresentationLinks(links) {
  const list = Array.isArray(links) ? links.filter(l => l && l.url && l.label) : [];
  if (!list.length) return "";
  return `
    <div class="writing-pres-links">
      ${list.map(l => `<a class="writing-pres-link" href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(l.label)} ↗</a>`).join("")}
    </div>
  `;
}

function renderPresentationMeta(entry = {}, seriesLabel = "") {
  const tags = Array.isArray(entry.tags) ? entry.tags : [];

  const fields = [
    { label: "author",  value: entry.author  ?? null },
    { label: "form",    value: entry.form    ?? null },
    { label: "subject", value: entry.subject ?? null },
    { label: "year",    value: entry.year    ?? null },
  ].filter(f => f.value);

  return `
    <aside class="writing-meta-card writing-pres-meta">
      <div class="writing-meta-inner">
        ${showEyebrow(entry, seriesLabel)
          ? `<p class="writing-meta-eyebrow">${escapeHTML(entry.eyebrow)}</p>`
          : ""}
        <h3 class="writing-meta-title">${escapeHTML(entry.title ?? "")}</h3>
        ${entry.dek
          ? `<p class="writing-pres-dek">${escapeHTML(entry.dek)}</p>`
          : ""}
        ${renderPresentationLinks(entry.links)}
        ${renderWritingCompanion(entry)}

        ${fields.length
          ? `<div class="writing-meta-fields">
               ${fields
                 .map(f => `
                   <div class="writing-meta-field" data-field="${escapeHTML(f.label)}">
                     <p class="writing-meta-label">${escapeHTML(f.label)}</p>
                     <p class="writing-meta-value">${escapeHTML(f.value)}</p>
                   </div>`)
                 .join("")}
             </div>`
          : ""}

        ${tags.length
          ? `<div class="writing-meta-tags">
               ${tags.map(tag => `<span class="writing-meta-tag">${escapeHTML(tag)}</span>`).join("")}
             </div>`
          : ""}

        ${entry.note
          ? `<div class="writing-meta-note">
               <p class="writing-meta-note-text">${escapeHTML(entry.note)}</p>
             </div>`
          : ""}
        ${renderWritingSources(entry.sources)}
      </div>
    </aside>
  `;
}

// ── Shelf entry ───────────────────────────────────────────────────────────────

// type "writing-shelf": books and textbooks laid out like the world cinema
// cards (a cover over the title, author and year), readings as smaller paper
// cards, each with links back to the pieces that cite it. A row of filters
// picks a kind and where it's cited.
// item: { id, kind, slug?, title, by, year?, form?, where?, line?, link?, cited }

// readable names for the places the shelf links to, for its "in" links
const placeNames   = new Map();   // writing ids → title
const placeParents = new Map();   // a take's own tab, like "marginalia"
const placeWorks   = new Map();   // a take's id → the titles of the works it reads

function rememberPlaceNames(entries = []) {
  const walk = list => (list ?? []).forEach(entry => {
    if (!entry) return;
    if (entry.id) placeNames.set(entry.id, entry.fullLabel ?? entry.title ?? entry.label ?? entry.id);
    (entry.groups ?? []).forEach(group => (group.takes ?? []).forEach(take => {
      if (!take?.id) return;
      placeNames.set(take.id, take.title ?? take.works?.[0]?.work ?? take.id);
      placeParents.set(take.id, entry.label ?? entry.title ?? "");
      placeWorks.set(take.id, (take.works ?? []).map(work => work?.work).filter(Boolean));
    }));
    walk(entry.entries);
  });
  walk(entries);
}

// film places: film/<group> (a whole film section), film/<group>/<piece or card>
const filmNames = new Map();
(filmSection.modules ?? []).forEach(module => (module.groups ?? []).forEach(group => {
  if (!group?.id) return;
  filmNames.set(`film/${group.id}`, group.label ?? group.id);
  (group.pieces ?? []).forEach(piece => piece?.id && filmNames.set(`film/${group.id}/${piece.id}`, piece.title ?? piece.id));
  (group.list ?? []).forEach(card => {
    const piece = card?.piece ? (group.pieces ?? []).find(p => p.id === card.piece) : null;
    const title = card?.title ?? piece?.title;
    if (card?.slug && title) filmNames.set(`film/${group.id}/${card.slug}`, title);
  });
}));

const SHELF_KINDS = [
  { kind: "book",     label: "books" },
  { kind: "textbook", label: "textbooks" },
  { kind: "reading",  label: "readings" }
];
const SHELF_PLACES = [
  { place: "writing", label: "in writing" },
  { place: "film",    label: "in film" },
  { place: "none",    label: "not cited yet" }
];

const shelfKind = item => SHELF_KINDS.some(k => k.kind === item?.kind) ? item.kind : "book";
const shelfPlaces = item => {
  const places = [...new Set((Array.isArray(item?.cited) ? item.cited : [])
    .map(coord => String(coord).split("/")[0]).filter(p => p === "writing" || p === "film"))];
  return places.length ? places : ["none"];
};

function shelfPlaceName(coord, item) {
  const parts = String(coord).split("/");
  if (parts[0] === "film") return filmNames.get(parts.join("/")) ?? parts[parts.length - 1].replace(/-/g, " ");
  const id = parts[parts.length - 1];
  const name = placeNames.get(id) ?? id.replace(/-/g, " ");
  // a take that reads this very work is named by its tab instead
  const readsIt = name === item.title || (placeWorks.get(id) ?? []).includes(item.title);
  return readsIt && placeParents.get(id) ? placeParents.get(id) : name;
}

function renderShelfCited(item) {
  const cited = (Array.isArray(item.cited) ? item.cited : []).filter(Boolean);
  if (!cited.length) return "";
  const bySection = ["writing", "film"].map(section => ({
    section,
    coords: [...new Set(cited.filter(coord => String(coord).startsWith(`${section}/`))
      .map(coord => [coord, shelfPlaceName(coord, item)]))]
  })).filter(group => group.coords.length);
  return bySection.map(group => `
    <p class="shelf-book-cited">
      <span class="shelf-book-cited-label">in ${group.section}</span>
      ${[...new Map(group.coords.map(([coord, name]) => [name, coord])).entries()].map(([name, coord]) =>
        `<button type="button" class="shelf-book-go" data-kk-travel="${escapeHTML(coord)}" title="${escapeHTML(name)}">${escapeHTML(name)}</button>`
      ).join("")}
    </p>`).join("");
}

function shelfItemAttrs(item) {
  return `${item.id ? `id="${escapeHTML(item.id)}"` : ""} data-shelf-kind="${shelfKind(item)}" data-shelf-places="${shelfPlaces(item).join(" ")}"`;
}

function renderShelfBook(item = {}, covers = "") {
  const cover = covers && item.slug ? `${covers}/${item.slug}.jpg` : "";
  const meta  = [item.by, item.year].filter(Boolean).map(escapeHTML).join(" · ");
  const isText = shelfKind(item) === "textbook";
  const tag   = isText ? ["textbook", item.form].filter(Boolean).map(escapeHTML).join(" · ") : "";
  return `
    <li class="shelf-book${isText ? " shelf-book--textbook" : ""}" ${shelfItemAttrs(item)}>
      <div class="shelf-cover${cover ? "" : " is-missing"}">
        ${cover ? `<img src="${escapeHTML(cover)}" alt="" loading="lazy" decoding="async" data-shelf-cover>` : ""}
        <span class="shelf-cover-blank" aria-hidden="true">
          <span class="shelf-cover-title">${escapeHTML(item.title ?? "")}</span>
          <span class="shelf-cover-by">${escapeHTML(item.by ?? "")}</span>
        </span>
      </div>
      <div class="shelf-book-body">
        ${tag ? `<p class="shelf-book-tag">${tag}</p>` : ""}
        <p class="shelf-book-title">${escapeHTML(item.title ?? "")}</p>
        ${meta ? `<p class="shelf-book-meta">${meta}</p>` : ""}
        ${item.line ? `<p class="shelf-book-line">${escapeHTML(item.line)}</p>` : ""}
        ${renderShelfCited(item)}
        ${item.link
          ? `<a class="shelf-book-link" href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer">read it free ↗</a>`
          : ""}
      </div>
    </li>
  `;
}

// a reading: a smaller paper card with what kind of piece it is and where it ran
function renderShelfReading(item = {}) {
  const meta = [item.by, item.year].filter(Boolean).map(escapeHTML).join(" · ");
  return `
    <li class="shelf-book shelf-reading" ${shelfItemAttrs(item)}>
      <div class="shelf-reading-card">
        ${item.form ? `<p class="shelf-book-tag">${escapeHTML(item.form)}</p>` : ""}
        <p class="shelf-reading-title">${escapeHTML(item.title ?? "")}</p>
        ${meta ? `<p class="shelf-book-meta">${meta}</p>` : ""}
        ${item.where ? `<p class="shelf-reading-where">${escapeHTML(item.where)}</p>` : ""}
        ${item.line ? `<p class="shelf-book-line">${escapeHTML(item.line)}</p>` : ""}
        ${renderShelfCited(item)}
        ${item.link
          ? `<a class="shelf-book-link" href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer">read it ↗</a>`
          : ""}
      </div>
    </li>
  `;
}

function renderShelfFilters(items = []) {
  const kindCount  = kind  => items.filter(item => shelfKind(item) === kind).length;
  const placeCount = place => items.filter(item => shelfPlaces(item).includes(place)).length;
  const chip = (group, value, label, count, on) =>
    `<button type="button" class="shelf-filter" data-shelf-filter="${group}" data-value="${value}" aria-pressed="${on}">${escapeHTML(label)}${count != null ? ` <span class="shelf-filter-count">${count}</span>` : ""}</button>`;
  const kinds  = SHELF_KINDS.filter(k => kindCount(k.kind));
  const places = SHELF_PLACES.filter(p => placeCount(p.place));
  return `
    <div class="shelf-filters">
      ${kinds.length > 1 ? `
        <div class="shelf-filter-row" role="group" aria-label="Show">
          ${chip("kind", "all", "all", items.length, true)}
          ${kinds.map(k => chip("kind", k.kind, k.label, kindCount(k.kind), false)).join("")}
        </div>` : ""}
      ${places.length > 1 ? `
        <div class="shelf-filter-row" role="group" aria-label="Cited">
          ${chip("place", "all", "anywhere", null, true)}
          ${places.map(p => chip("place", p.place, p.label, placeCount(p.place), false)).join("")}
        </div>` : ""}
    </div>
  `;
}

function renderShelfBody(entry = {}) {
  const items = Array.isArray(entry.books) ? entry.books : [];
  const shelves = SHELF_KINDS.map(({ kind, label }) => ({ kind, label, items: items.filter(item => shelfKind(item) === kind) }))
    .filter(shelf => shelf.items.length);
  return `
    <div class="writing-body-card writing-shelf">
      <div class="writing-body-scroll">
        ${entry.title ? `<h2 class="writing-body-title">${escapeHTML(entry.title)}</h2>` : ""}
        ${entry.dek ? `<p class="writing-body-dek">${escapeHTML(entry.dek)}</p>` : ""}
        <div class="writing-body-rule"></div>
        ${renderShelfFilters(items)}
        ${shelves.map(shelf => `
          <section class="shelf-group" data-shelf-group="${shelf.kind}">
            ${shelves.length > 1 ? `<h3 class="shelf-group-label">${escapeHTML(shelf.label)}</h3>` : ""}
            <ol class="shelf-row${shelf.kind === "reading" ? " shelf-row--readings" : ""}">
              ${shelf.items.map(item => shelf.kind === "reading" ? renderShelfReading(item) : renderShelfBook(item, entry.covers)).join("")}
            </ol>
          </section>`).join("")}
        <p class="shelf-empty" hidden>Nothing on the shelf fits both of those yet.</p>
        ${renderWritingEndCard(entry)}
      </div>
    </div>
  `;
}

// show only what the pressed filters ask for; a shelf left empty hides its label
function applyShelfFilters(root) {
  const value = group => root.querySelector(`.shelf-filter[data-shelf-filter="${group}"][aria-pressed="true"]`)?.dataset.value ?? "all";
  const kind = value("kind"), place = value("place");
  let shown = 0;
  root.querySelectorAll(".shelf-group").forEach(group => {
    let inGroup = 0;
    group.querySelectorAll(".shelf-book").forEach(item => {
      const fits = (kind === "all" || item.dataset.shelfKind === kind)
        && (place === "all" || (item.dataset.shelfPlaces ?? "").split(" ").includes(place));
      item.hidden = !fits;
      if (fits) inGroup++;
    });
    group.hidden = !inGroup;
    shown += inGroup;
  });
  const empty = root.querySelector(".shelf-empty");
  if (empty) empty.hidden = shown > 0;
}

if (typeof document !== "undefined") {
  // a cover that isn't uploaded yet shows the title on a blank cover instead
  document.addEventListener("error", event => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.hasAttribute("data-shelf-cover")) {
      img.closest(".shelf-cover")?.classList.add("is-missing");
    }
  }, true);

  // the shelf's filters: one choice per row
  document.addEventListener("click", event => {
    const chip = event.target instanceof Element ? event.target.closest(".shelf-filter") : null;
    const root = chip?.closest(".writing-shelf");
    if (!chip || !root) return;
    root.querySelectorAll(`.shelf-filter[data-shelf-filter="${chip.dataset.shelfFilter}"]`)
      .forEach(other => other.setAttribute("aria-pressed", String(other === chip)));
    applyShelfFilters(root);
    track("shelf_filter", { [chip.dataset.shelfFilter]: chip.dataset.value });
  });
}

// ── Stage (branches on entry type) ───────────────────────────────────────────

function renderWritingStage(entry = {}, seriesLabel = "") {
  if (entry.type === "writing-presentation") {
    return `
      <div class="writing-stage writing-stage--presentation">
        ${renderPresentationBody(entry)}
        ${renderPresentationMeta(entry, seriesLabel)}
      </div>
    `;
  }

  if (entry.type === "writing-shelf") {
    return `
      <div class="writing-stage writing-stage--shelf">
        ${renderShelfBody(entry)}
        ${renderWritingMeta(entry, seriesLabel)}
      </div>
    `;
  }

  if (entry.type === "writing-takes") {
    return `
      <div class="writing-stage writing-stage--takes">
        ${renderTakesBody(entry)}
        ${renderWritingMeta(entry, seriesLabel)}
      </div>
    `;
  }

  return `
    <div class="writing-stage">
      ${renderWritingBody(entry)}
      ${renderWritingMeta(entry, seriesLabel)}
    </div>
  `;
}

// ── Bind ──────────────────────────────────────────────────────────────────────

function bindPresentationArrows(scope = document) {
  scope.querySelectorAll(".writing-stage--presentation").forEach(stageEl => {
    if (stageEl.dataset.presBound === "true") return;

    const slideEls = [...stageEl.querySelectorAll(".writing-pres-slide")];
    const prevBtn  = stageEl.querySelector(".writing-pres-arrow-prev");
    const nextBtn  = stageEl.querySelector(".writing-pres-arrow-next");
    const counter  = stageEl.querySelector(".writing-pres-counter-current");

    if (!slideEls.length || !prevBtn || !nextBtn) return;

    let current = 0;

    const pauseVideo = el => {
      const iframe = el.querySelector(".writing-pres-iframe");
      if (iframe) iframe.src = "";
    };

    const resumeVideo = el => {
      const iframe = el.querySelector(".writing-pres-iframe");
      if (iframe) iframe.src = iframe.dataset.src;
    };

    const go = index => {
      pauseVideo(slideEls[current]);
      slideEls[current].classList.remove("is-active");
      current = Math.max(0, Math.min(index, slideEls.length - 1));
      slideEls[current].classList.add("is-active");
      resumeVideo(slideEls[current]);
      if (slideEls[current].classList.contains("writing-pres-slide--video")) {
        stageEl.dispatchEvent(new CustomEvent("writing:video-slide")); // pauses the companion
      }
      if (counter) counter.textContent = current + 1;
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current === slideEls.length - 1;
      track("writing_pres_slide_change", { slideIndex: current }); 
    };

    prevBtn.addEventListener("click", () => go(current - 1));
    nextBtn.addEventListener("click", () => go(current + 1));

    stageEl.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft")  { e.preventDefault(); go(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
    });

    // Full screen with zoom (the shared viewer, js/viewer.js), like the other
    // galleries: the ⤢ button, or a tap on the picture. Videos stay in the deck.
    const viewerEl = stageEl.querySelector(".writing-pres-viewer");
    // Phones show the deck as one column of slides to scroll (writing-section.css),
    // so every video gets its player, loaded only as it scrolls near.
    const phone = window.matchMedia("(max-width: 760px)");
    if (phone.matches) {
      slideEls.forEach(el => {
        const iframe = el.querySelector(".writing-pres-iframe");
        if (iframe && !iframe.getAttribute("src")) { iframe.loading = "lazy"; iframe.src = iframe.dataset.src; }
      });
    }

    const openFull = async (fromIndex = current) => {
      const pics = slideEls
        .map((el, index) => ({ el, index }))
        .filter(({ el }) => el.tagName === "IMG" && el.getAttribute("src"));
      if (!pics.length) return;
      let viewer;
      try { viewer = await import("../viewer.js"); } catch { return; }
      const shown = slideEls[fromIndex];
      const ratio = shown?.naturalWidth && shown?.naturalHeight ? shown.naturalWidth / shown.naturalHeight : 16 / 9;
      let start = pics.findIndex(({ index }) => index >= fromIndex);
      if (start < 0) start = pics.length - 1;
      const title = stageEl.querySelector(".writing-meta-title")?.textContent?.trim() ?? "";
      let shownIndex = pics[start].index;
      viewer.openGallery(
        pics.map(({ el }) => ({ src: el.getAttribute("src"), alt: el.alt ?? "", caption: escapeHTML(el.alt ?? "") })),
        start,
        {
          label: `${title || "slides"} viewer`,
          ratio,
          stackInfo: false,
          onChange: at => {
            if (phone.matches) {
              pics[at].el.scrollIntoView({ block: "nearest" });
              if (pics[at].index !== shownIndex) track("writing_pres_slide_change", { slideIndex: pics[at].index, view: "fullscreen" });
              shownIndex = pics[at].index;
            }
            else if (pics[at].index !== current) go(pics[at].index);
          }
        }
      );
      track("writing_pres_fullscreen", { slideIndex: current });
    };
    viewerEl?.addEventListener("click", event => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (target.closest(".writing-pres-zoom")) {
        event.preventDefault();
        openFull();
      } else if (target.matches("img.writing-pres-slide") && (phone.matches || target.classList.contains("is-active"))) {
        event.preventDefault();
        openFull(slideEls.indexOf(target));
      }
    });

    stageEl.dataset.presBound = "true";

    // load the first slide if it's a video
    if (!phone.matches) resumeVideo(slideEls[0]);
  });
}

// Drives the YouTube player beside an entry: play/pause from the phone bar, expand
// for details, and optional cues that swap the video at given paragraphs.
// Phones: the song is a pill in the bottom right corner that grows and shrinks.
// When it appears, when a new song comes in at a cue, after a quick flick or a
// tap on its tab, it widens to show the art, title and artist; a few seconds
// later it shrinks back to the art; while you read (about 3 seconds with no
// scrolling) it tucks into the screen edge, leaving a thin tab of the art.
// It steps aside once the end note, which names the song too, is in view.
const PILL_WIDE_MS     = 3500;
const PILL_TUCK_MS     = 3000;

function bindCompanionPill(scope = document) {
  if (!window.matchMedia("(max-width: 760px)").matches) return;
  const companion = scope.querySelector(".writing-companion:not(.is-bare)");
  const card      = companion?.closest(".writing-meta-card");
  if (!companion || !card) return;
  const scroller  = scope.querySelector(".writing-body-scroll, .writing-pres-viewer");
  const endCard   = scope.querySelector(".writing-end-card");

  let timer = 0, wideTimer = 0, wideUntil = 0;
  let home = false; // the video is sitting in the end note
  const isOpen = () => companion.classList.contains("is-open");
  const tuck   = () => { if (!isOpen() && !home) card.classList.remove("is-wide"), card.classList.add("is-tucked"); };
  const narrow = () => card.classList.remove("is-wide");
  const show   = () => {
    if (home) return;
    card.classList.remove("is-tucked");
    card.classList.add("is-wide");
    clearTimeout(timer);
    clearTimeout(wideTimer);
    wideUntil = performance.now() + PILL_WIDE_MS;
    wideTimer = setTimeout(narrow, PILL_WIDE_MS);
    timer = setTimeout(tuck, PILL_WIDE_MS + PILL_TUCK_MS);
  };
  // reading restarts the wait before it tucks, but never cuts the name short
  const waitToTuck = () => {
    clearTimeout(timer);
    const now = performance.now();
    timer = setTimeout(tuck, Math.max(PILL_TUCK_MS, wideUntil + PILL_TUCK_MS - now));
  };

  // a tap on the tucked tab brings the pill out instead of pressing what's under it
  card.addEventListener("click", event => {
    if (!card.classList.contains("is-tucked")) return;
    event.preventDefault();
    event.stopPropagation();
    show();
  }, true);

  // ---- the video's home in the end note ----
  // The video can't move into the end note for real (moving the player would
  // restart the song), so it stays in the pill and is drawn over its spot there.
  const frame = companion.querySelector(".writing-companion-frame");
  const slot  = endCard?.querySelector(".writing-end-video");
  let slotIn = false, offX = 0, offY = 0;

  const clearFrame = () => {
    frame.style.transform = frame.style.borderRadius = frame.style.clipPath = "";
  };
  // the video's untransformed spot, measured from the card's corner
  const measureBase = () => {
    const keep = frame.style.transform;
    frame.style.transform = "none";
    const f = frame.getBoundingClientRect(), c = card.getBoundingClientRect();
    frame.style.transform = keep;
    offX = f.left - c.left;
    offY = f.top - c.top;
  };
  const place = next => {
    const c = card.getBoundingClientRect();
    const s = next.w / frame.offsetWidth;
    frame.style.transform = `translate(${next.x - c.left - offX}px, ${next.y - c.top - offY}px) scale(${s})`;
    // keep it inside the reading area, so it never covers the tabs
    let clip = "";
    if (scroller) {
      const r = scroller.getBoundingClientRect(), h = next.w * frame.offsetHeight / frame.offsetWidth;
      const top = Math.max(0, r.top - next.y) / s, bottom = Math.max(0, next.y + h - r.bottom) / s;
      if (top || bottom) clip = `inset(${top}px 0 ${bottom}px 0)`;
    }
    frame.style.clipPath = clip;
    frame.style.borderRadius = `${next.r / s}px`;
  };
  const slotPose = () => {
    const r = slot.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, r: 10 };
  };
  // the video jumps straight into its spot, and straight back
  const goHome = () => {
    if (home || isOpen() || !slot || !frame) return;
    home = true;
    clearTimeout(timer);
    clearTimeout(wideTimer);
    card.classList.remove("is-wide", "is-tucked", "is-away");
    card.classList.add("is-home");
    measureBase();
    place(slotPose());
  };
  const dropHome = () => {
    home = false;
    if (frame) clearFrame();
    card.classList.remove("is-home");
  };
  const leaveHome = () => {
    if (!home) return;
    dropHome();
    waitToTuck();
  };

  // reading only resets the wait before it tucks; scrolling never brings it out
  let follow = 0;
  scroller?.addEventListener("scroll", () => {
    if (home) {
      cancelAnimationFrame(follow);
      follow = requestAnimationFrame(() => { if (home) place(slotPose()); });
      return;
    }
    if (!home) waitToTuck();
  }, { passive: true });
  window.addEventListener("resize", () => { if (home && card.isConnected) place(slotPose()); });
  // a new song can change the video's shape; keep it fitted to its spot
  companion.addEventListener("writing:song", () => { if (home) requestAnimationFrame(() => place(slotPose())); });

  // opening keeps it out; a new song at a cue shows its name for a moment
  let wasOpen = false, wasCue = false;
  new MutationObserver(() => {
    const open = isOpen(), cue = companion.classList.contains("is-cue");
    if (open) { dropHome(); clearTimeout(timer); clearTimeout(wideTimer); card.classList.remove("is-tucked", "is-wide"); }
    else if (wasOpen && slotIn) goHome();
    else if ((cue && !wasCue) || wasOpen) show();
    wasOpen = open;
    wasCue = cue;
  }).observe(companion, { attributes: true, attributeFilter: ["class"] });

  if (endCard && scroller && "IntersectionObserver" in window) {
    if (slot && frame) {
      // the video settles into its spot once the spot is mostly on screen,
      // and goes back to the pill once it's mostly gone
      new IntersectionObserver(([entry]) => {
        const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
        if (ratio >= 0.8) { slotIn = true; goHome(); }
        else if (ratio <= 0.35) { slotIn = false; leaveHome(); }
      }, { root: scroller, threshold: [0, 0.35, 0.8, 1] }).observe(slot);
    } else {
      new IntersectionObserver(([entry]) => {
        card.classList.toggle("is-away", entry.isIntersecting && !isOpen());
      }, { root: scroller, threshold: 0.15 }).observe(endCard);
    }
  }

  // the end note's song card plays and pauses, and does nothing else
  const endPlay = scope.querySelector("[data-end-play]");
  if (endPlay) {
    endPlay.addEventListener("click", () => companion.querySelector(".writing-companion-play")?.click());
    const sync = () => {
      const on = companion.classList.contains("is-playing") && !companion.classList.contains("is-muted");
      endPlay.classList.toggle("is-playing", on);
      endPlay.setAttribute("aria-label", on ? "pause" : "play");
    };
    new MutationObserver(sync).observe(companion, { attributes: true, attributeFilter: ["class"] });
    sync();
  }

  // start when the writing section is on screen (it's built before it opens),
  // and show the song again each time the section is opened
  const panel = scope.closest(".section-panel");
  if (!panel) { show(); return; }
  if (panel.classList.contains("is-active")) show();
  let wasActive = panel.classList.contains("is-active");
  new MutationObserver(() => {
    const active = panel.classList.contains("is-active");
    if (active && !wasActive && scope.contains(card)) show();
    wasActive = active;
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
}

function bindCompanion(scope = document, companionData = null) {
  const companion = scope.querySelector(".writing-companion");
  const expandBtn = companion?.querySelector(".writing-companion-expand");
  if (!companion || !expandBtn) return;

  const setOpen = next => {
    companion.classList.toggle("is-open", next);
    expandBtn.setAttribute("aria-expanded", String(next));
    if (!next) companion.closest(".writing-meta-card")?.scrollTo(0, 0);
  };

  expandBtn.addEventListener("click", () => setOpen(!companion.classList.contains("is-open")));

  const playBtn  = companion.querySelector(".writing-companion-play");
  const soundBtn = companion.querySelector(".writing-companion-sound");
  const frame    = companion.querySelector(".writing-companion-frame");
  const iframe   = frame?.querySelector("iframe");
  if (!playBtn || !iframe || !companionData) return;

  let playing = false;
  let ready   = false;
  let wanted  = false;
  let muted   = false; // only true when a cue started on its own, silently
  let settled = false; // the player has confirmed our last mute/unmute
  let time    = 0;
  let timer   = 0;
  let ended   = false; // the song ran out on its own, so the reader is still listening
  let queued  = null;

  const send    = message => iframe.contentWindow?.postMessage(JSON.stringify(message), "*");
  const command = (func, ...args) => send({ event: "command", func, args });
  const whenReady = action => { if (ready) action(); else queued = action; };

  const updateButton = () => {
    companion.classList.toggle("is-playing", playing);
    companion.classList.toggle("is-muted", muted);
    playBtn.setAttribute("aria-label", muted ? "turn sound on" : playing ? "pause" : "play");
  };

  const setMuted = next => {
    muted   = next;
    settled = false;
    command(next ? "mute" : "unMute");
    updateButton();
  };

  const onMessage = event => {
    if (!iframe.isConnected) { window.removeEventListener("message", onMessage); return; }
    if (event.source !== iframe.contentWindow) return;

    let data;
    try { data = JSON.parse(event.data); } catch { return; }

    if (!ready) {
      ready = true;
      queued?.();
      queued = null;
    }

    const info = data?.info;
    if (!info || typeof info !== "object") return;

    if (typeof info.currentTime === "number") time = info.currentTime;
    // Follow YouTube's own mute button too, so the next song matches it
    if (info.muted === muted) settled = true;
    else if (settled && typeof info.muted === "boolean") { muted = info.muted; updateButton(); }
    if (info.playerState === 1) { playing = true; wanted = false; ended = false; clearTimeout(timer); updateButton(); }
    if ([0, 2, 5].includes(info.playerState)) {
      if (info.playerState === 0) ended = true;
      playing = false;
      updateButton();
    }
  };

  window.addEventListener("message", onMessage);
  iframe.addEventListener("load", () => send({ event: "listening", id: "companion", channel: "widget" }));

  const turnSoundOn = () => {
    setMuted(false);
    command("seekTo", 0, true); // from the top, so nothing is missed
    command("playVideo");
  };

  playBtn.addEventListener("click", () => {
    clearTimeout(timer);

    if (muted) { turnSoundOn(); return; }

    if (playing || wanted) {
      wanted = false;
      queued = null;
      command("pauseVideo");
      return;
    }

    wanted = true;
    whenReady(() => command("playVideo"));
    // If the phone blocks remote play, open the video so it can be tapped directly
    timer = setTimeout(() => { wanted = false; if (iframe.isConnected && !playing) setOpen(true); }, 3000);
  });

  soundBtn?.addEventListener("click", turnSoundOn);

  // A slide with its own video takes over
  companion.closest(".writing-stage")?.addEventListener("writing:video-slide", () => {
    if (playing) command("pauseVideo");
  });

  // ── Cues ──
  const scrollEl   = scope.querySelector(".writing-body-scroll");
  const paragraphs = [...scope.querySelectorAll(".writing-block")];
  // steps[0] is the opening song; each later step starts at its own paragraph
  const steps = [{ media: companionData }];
  [companionData.cue ?? []].flat().forEach(cue => {
    const media  = cue.opener ? companionData : cue;
    const target = paragraphs.at(cue.paragraph ?? -1);
    if (media.src && target) steps.push({ media, target });
  });
  if (steps.length < 2 || !scrollEl) return;

  // the end note lists every song; it shows the one playing and can switch
  const songs    = companionSongs(companionData).map(s => s === companionData ? s : steps.find(st => st.media.src === s.src)?.media ?? s);
  const endSongs = scope.querySelector(".writing-end-songs");
  const showEnd  = media => {
    if (!endSongs) return;
    const i = Math.max(0, songs.findIndex(s => s.src === media.src));
    const why = endSongs.querySelector(".writing-end-song-why");
    endSongs.querySelector(".writing-end-song-title").textContent = media.title ?? "";
    endSongs.querySelector(".writing-end-song-by").textContent    = companionCredit(media);
    const count = endSongs.querySelector(".writing-end-song-count");
    if (count) count.textContent = `${i + 1} of ${songs.length}`;
    if (why) { why.textContent = media.why ?? ""; why.hidden = !media.why; }
    endSongs.querySelectorAll("[data-song-pick]").forEach(dot => dot.classList.toggle("is-current", Number(dot.dataset.songPick) === i));
  };

  const videoId = media => media.src.match(/embed\/([^?/]+)/)?.[1] ?? "";
  const show = media => {
    frame.style.aspectRatio = media.aspectRatio ?? "16 / 9";
    iframe.title = companionLabel(media);
    companion.querySelector(".writing-companion-bar-title").textContent = media.title ?? "";
    companion.querySelector(".writing-companion-bar-by").textContent    = media.by ?? "";
    companion.querySelector(".writing-companion-title").textContent     = media.title ?? "";
    companion.querySelector(".writing-companion-credit").textContent    = companionCredit(media);
    companion.querySelector(".writing-companion-why").textContent       = media.why ?? "";
    showEnd(media);
    companion.dispatchEvent(new CustomEvent("writing:song"));
  };

  let step    = 0;
  const times = new Map(); // where each song was left

  const goTo = (next, picked = false) => {
    const listening = (playing || wanted || ended) && !muted;
    const { media } = steps[next];
    times.set(steps[step].media, ended ? 0 : time);

    // The opening song, and anything scrolled back to, picks up where it left off
    const resumes = media === companionData || next < step;
    const start   = resumes ? times.get(media) ?? 0 : 0;

    step   = next;
    time   = start;
    ended  = false;
    wanted = listening;
    clearTimeout(timer);
    show(media);
    companion.classList.toggle("is-cue", next > 0);

    // Music already on: the next song takes over with sound. Reading in silence:
    // cues play muted, which is also all a browser allows without a tap.
    whenReady(() => {
      // a song picked in the end note waits for play unless music is already on
      const silentCue = !listening && next > 0 && !picked;
      setMuted(silentCue);
      command(listening || silentCue ? "loadVideoById" : "cueVideoById", videoId(media), start);
      if (!listening && !silentCue) { playing = false; updateButton(); }
    });
  };

  // picking a song in the end note holds it there until the end note is scrolled away
  let picked = false;
  const endCard = scope.querySelector(".writing-end-card");
  const pick = i => {
    const media = songs[(i + songs.length) % songs.length];
    const next  = media === companionData ? 0 : steps.findIndex(st => st.media === media);
    if (next < 0) return;
    picked = true;
    if (next !== step) goTo(next, true);
  };
  const current = () => Math.max(0, songs.findIndex(s => s.src === steps[step].media.src));
  endSongs?.addEventListener("click", event => {
    const dot  = event.target.closest("[data-song-pick]");
    const move = event.target.closest("[data-song-step]");
    if (dot)  pick(Number(dot.dataset.songPick));
    if (move) pick(current() + Number(move.dataset.songStep));
  });

  scrollEl.addEventListener("scroll", () => {
    const view  = scrollEl.getBoundingClientRect();
    if (picked) {
      if (endCard && endCard.getBoundingClientRect().top < view.bottom - 40) return;
      picked = false;
    }
    const depth = index => (steps[index].target.getBoundingClientRect().top - view.top) / view.height;
    const atEnd = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 4;

    let next = step;
    while (next + 1 < steps.length && (depth(next + 1) < 0.7 || (atEnd && depth(next + 1) < 1))) next++;
    if (next === step) while (next > 0 && depth(next) > 0.95) next--;
    if (next !== step) goTo(next);
  }, { passive: true });
}

// one part of an entry that fails to set up (a player, a pill) is logged and
// skipped, so the rest of the page keeps working
function safely(setup) {
  try { setup(); } catch (error) { console.error("writing:", error); }
}

function bindWritingTabs(scope = document) {
  scope.querySelectorAll(".writing-feature-module").forEach(moduleEl => {
    if (moduleEl.dataset.writingTabsBound === "true") return;

    let entries = [];
    try {
      entries = JSON.parse(moduleEl.dataset.writingEntries ?? "[]");
    } catch {
      entries = [];
    }

    const tabsShell  = moduleEl.querySelector(".writing-tabs-shell");
    const stageShell = moduleEl.querySelector(".writing-stage-shell");
    if (!tabsShell || !stageShell) return;

    const kickerEl      = moduleEl.closest(".section-panel")?.querySelector(".panel-kicker");
    const defaultKicker = kickerEl?.textContent ?? "";

const renderEntry = (index, subIndex = 0) => {
  const parentEntry = entries[index];
  if (!parentEntry) return;

  const activeEntry = parentEntry.entries
    ? parentEntry.entries[subIndex]
    : parentEntry;

  // The line beside the section title says what the open tab is for
  if (kickerEl) kickerEl.textContent = parentEntry.aim ?? defaultKicker;

  // The tab rows are rebuilt below, so keep where they were scrolled sideways
  const keepScroll = [".writing-tabs", ".writing-subtabs"]
    .map(sel => [sel, tabsShell.querySelector(sel)?.scrollLeft ?? 0]);

  tabsShell.innerHTML = `
    ${renderWritingTabs(entries, index)}
    ${parentEntry.entries
      ? renderWritingSubTabs(parentEntry, subIndex)
      : ""}
  `;

  keepScroll.forEach(([sel, left]) => {
    const row = tabsShell.querySelector(sel);
    if (row) row.scrollLeft = left;
  });
  // the tabs answer clicks first, so nothing that fails below can leave them dead
  attachTabListeners();
  safely(revealActiveTabs);
  safely(() => bindTabRows(tabsShell));

  stageShell.dataset.writingOpen = activeEntry.id ?? "";   // the copy link reads this
  stageShell.innerHTML = renderWritingStage(activeEntry, parentEntry.label);

  safely(() => bindPresentationArrows(stageShell));
  safely(() => bindTakes(stageShell));
  safely(() => bindCompanion(stageShell, activeEntry.companion));
  safely(() => bindCompanionPill(stageShell));

  const scrollEl = stageShell.querySelector(".writing-body-scroll");
  if (scrollEl) bindScrollDepth(scrollEl, "writing_scroll_depth", {
    entry: activeEntry.title ?? parentEntry.title ?? index,
    piece: activeEntry.id ? `writing/${activeEntry.id}` : ""
  });
};
    
// Desktop: a mouse wheel slides the main tab row sideways, and arrows at the
// ends show there's more and step through it (phones swipe, so they get
// neither). The part row under it is short enough to need no arrows.
const bindTabRows = shell => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  shell.classList.add("has-tab-arrows");
  const placers = [];
  shell.querySelectorAll(".writing-tabs").forEach(row => {
    const arrow = dir => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.tabIndex = -1;
      btn.className = `writing-tabs-arrow ${dir < 0 ? "is-left" : "is-right"}`;
      btn.setAttribute("aria-label", dir < 0 ? "earlier tabs" : "more tabs");
      btn.addEventListener("click", () => row.scrollBy({ left: dir * row.clientWidth * 0.7, behavior: "smooth" }));
      shell.appendChild(btn);
      return btn;
    };
    const left = arrow(-1), right = arrow(1);
    const place = () => {
      const top = row.offsetTop + row.offsetHeight / 2;
      left.style.top = right.style.top = `${top}px`;
      const max = row.scrollWidth - row.clientWidth;
      left.hidden  = row.scrollLeft <= 2;
      right.hidden = row.scrollLeft >= max - 2;
      row.classList.toggle("has-more-left", !left.hidden);
      row.classList.toggle("has-more-right", !right.hidden);
    };
    row.addEventListener("scroll", place, { passive: true });
    row.addEventListener("wheel", event => {
      if (row.scrollWidth <= row.clientWidth || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      event.preventDefault();
      row.scrollLeft += event.deltaY;
    }, { passive: false });
    placers.push(place);
    place();
  });
  requestAnimationFrame(() => placers.forEach(place => place()));
  shell.placeTabArrows = () => placers.forEach(place => place());
  if (!shell.dataset.arrowResize) {
    shell.dataset.arrowResize = "1";
    window.addEventListener("resize", () => shell.placeTabArrows?.());
  }
};

// Slide a tab row only as far as needed to show its active tab in full
const revealActiveTabs = () => {
  [[".writing-tabs", ".writing-tab.is-active"], [".writing-subtabs", ".writing-subtab.is-active"]].forEach(([rowSel, tabSel]) => {
    const row = tabsShell.querySelector(rowSel);
    const tab = row?.querySelector(tabSel);
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const pad = 16;
    const r = row.getBoundingClientRect(), t = tab.getBoundingClientRect();
    if (t.left < r.left + pad) row.scrollLeft -= (r.left + pad) - t.left;
    else if (t.right > r.right - pad) row.scrollLeft += t.right - (r.right - pad);
  });
};

const attachTabListeners = () => {
  tabsShell.querySelectorAll(".writing-tab").forEach(tab => {
    tab.addEventListener("click", event => {
      event.preventDefault();
      const idx = Number(tab.dataset.writingIndex);
      renderEntry(idx, 0);
      const opened = entries[idx]?.entries?.[0] ?? entries[idx];
      track("writing_tab_switch", {
        index: idx,
        tab: entries[idx]?.label ?? entries[idx]?.title ?? "",
        piece: opened?.id ? `writing/${opened.id}` : ""
      });
    });
  });

  tabsShell.querySelectorAll(".writing-subtab").forEach(tab => {
    tab.addEventListener("click", event => {
      event.preventDefault();

      const parentIndex =
        Number(
          tabsShell.querySelector(".writing-tab.is-active")
            ?.dataset.writingIndex ?? 0
        );

      const partIndex = Number(tab.dataset.writingSubindex);
      renderEntry(parentIndex, partIndex);

      const series = entries[parentIndex];
      const part = series?.entries?.[partIndex];
      track("writing_part_switch", {
        series: series?.label ?? series?.title ?? parentIndex,
        part: partIndex + 1,
        entry: part?.title ?? part?.id ?? "",
        piece: part?.id ? `writing/${part.id}` : ""
      });
    });
  });
};

    renderEntry(0);

    // another section can open a given essay: dispatch "writing:open" with { id }
    moduleEl.addEventListener("writing:open", event => {
      const id = event.detail?.id;
      if (!id) return;
      let found = null, take = null;
      const hasTake = piece => (piece?.groups ?? []).some(group => (group.takes ?? []).some(t => t.id === id))
        || (piece?.books ?? []).some(book => book.id === id);   // a book on the shelf
      entries.forEach((entry, i) => {
        if (entry.id === id) found = [i, 0];
        else if (!found && hasTake(entry)) { found = [i, 0]; take = id; }
        (entry.entries ?? []).forEach((sub, j) => {
          if (sub.id === id) found = [i, j];
          else if (!found && hasTake(sub)) { found = [i, j]; take = id; }
        });
      });
      if (!found) return;
      renderEntry(...found); // also brings the opened tab into view

      // one take (a marginalia take, a journal) or a book: scroll to it and light it up
      if (take) setTimeout(() => {
        const target = stageShell.querySelector(`.take[id="${CSS.escape(take)}"], .shelf-book[id="${CSS.escape(take)}"]`);
        if (!target) return;
        // a shelf item hidden by a filter: show everything again first
        const shelf = target.closest(".writing-shelf");
        if (shelf && (target.hidden || target.closest(".shelf-group")?.hidden)) {
          shelf.querySelectorAll('.shelf-filter[data-value="all"]').forEach(chip => chip.setAttribute("aria-pressed", "true"));
          shelf.querySelectorAll('.shelf-filter:not([data-value="all"])').forEach(chip => chip.setAttribute("aria-pressed", "false"));
          applyShelfFilters(shelf);
        }
        const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        const scroller = stageShell.querySelector(".writing-body-scroll");
        if (scroller && scroller.scrollHeight > scroller.clientHeight + 4 && getComputedStyle(scroller).overflowY !== "visible") {
          const pin = scroller.querySelector(".takes-pin")?.offsetHeight ?? 0;
          const top = scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - pin - 12;
          scroller.scrollTo({ top, behavior: smooth });
        } else {
          target.scrollIntoView({ block: "start", behavior: smooth });
        }
        target.classList.remove("is-found");
        void target.offsetWidth;
        target.classList.add("is-found");
      }, 120);
    });

    moduleEl.dataset.writingTabsBound = "true";
  });
}

// ── Export ────────────────────────────────────────────────────────────────────

export function renderWritingFeatureModule(module) {
  const entries = Array.isArray(module.entries) && module.entries.length
    ? module.entries
    : [];
  rememberPlaceNames(entries);

  queueMicrotask(() => bindWritingTabs(document));

  return `
    <section
      class="module writing-feature-module"
      data-writing-entries='${escapeHTML(JSON.stringify(entries))}'
    >
      <div class="writing-tabs-shell"></div>
      <div class="writing-stage-shell"></div>
    </section>
  `;
}
