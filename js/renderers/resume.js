import { escapeHTML }        from "../utils.js";
import { renderHeaderActions, renderHomeButton } from "./text.js";
import { resumeLinks }       from "../data/resume-links.js";

// a list written as "a | b | c": items with work behind them (js/data/resume-links.js)
// become faint links that travel to it; the rest stay plain text
function renderLinkedList(text = "") {
  return String(text).split(" | ").map(item => {
    const to = resumeLinks[item.trim()];
    return to
      ? `<button type="button" class="resume-link" data-kk-travel="${escapeHTML(to)}">${escapeHTML(item)}</button>`
      : escapeHTML(item);
  }).join(" | ");
}

// ── Sub-renderers ─────────────────────────────────────────────────────────────

export function renderResumeIntroModule(module) {
  return `
    <div class="resume-main-copy">
      <article class="resume-intro-card">
        <div class="stack-card-inner">
          <h4 class="stack-card-title">${escapeHTML(module.profile.title)}</h4>
          <p class="module-copy">${escapeHTML(module.profile.copy)}</p>
        </div>
      </article>
    </div>
  `;
}

export function renderResumeSkillsCard(module) {
  return `
    <section class="resume-card resume-card-skills">
      <div class="module-inner">
        <h3 class="module-title">${escapeHTML(module.title)}</h3>
        <div class="resume-pill-list resume-skills-list">
          ${module.items
            .map(item => {
              const [label, ...rest] = item.split(":");
              const body = rest.join(":").trim();
              return `
                <div class="resume-pill-item">
                  <span><strong>${escapeHTML(label)}:</strong> ${renderLinkedList(body)}</span>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderResumeWorkCard(module) {
  return `
    <section class="resume-card resume-card-work">
      <div class="module-inner">
        <h3 class="module-title">${escapeHTML(module.title)}</h3>
      </div>
      <div class="stack-module-list">
        ${module.items
          .map(
            item => `
            <article class="stack-card resume-work-item">
              <div class="stack-card-inner">
                <h4 class="stack-card-title">${escapeHTML(item.title)}</h4>
                <p class="module-copy resume-work-summary">${escapeHTML(item.summary)}</p>
                <ul class="resume-bullet-list">
                  ${item.bullets.map(b => `<li>${escapeHTML(b)}</li>`).join("")}
                </ul>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

// projects: one line each, the name opens the project's page in systems
export function renderResumeProjectsCard(module) {
  if (!module?.items?.length) return "";
  return `
    <section class="resume-card resume-card-projects">
      <div class="module-inner">
        <h3 class="module-title">${escapeHTML(module.title ?? "projects")}</h3>
        <div class="resume-pill-list resume-project-list">
          ${module.items
            .map(item => `
              <div class="resume-pill-item resume-project">
                <span>
                  ${item.id
                    ? `<button type="button" class="resume-link resume-project-name" data-kk-travel="systems/${escapeHTML(item.id)}">${escapeHTML(item.name)}</button>`
                    : `<strong class="resume-project-name">${escapeHTML(item.name)}</strong>`}
                  – ${escapeHTML(item.line)}${item.stack ? ` <span class="resume-project-stack">${escapeHTML(item.stack)}</span>` : ""}
                </span>
              </div>
            `)
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderResumeEducationCard(module) {
  return `
    <section class="resume-card resume-card-education">
      <div class="module-inner">
        <h3 class="module-title">${escapeHTML(module.title)}</h3>
        <div class="paired-stacks-grid">
          ${module.items
            .map(
              item => `
              <article class="stack-card paired-stack-card">
                <div class="stack-card-inner">
                  ${item.logo
                    ? `<div class="school-head">
                         <div class="school-text">
                           <h4 class="stack-card-title">${escapeHTML(item.title)}</h4>
                           <p class="module-copy school-degree">${escapeHTML(item.copy)}</p>
                           ${item.honors ? `<p class="module-copy school-honors">${escapeHTML(item.honors)}</p>` : ""}
                         </div>
                         <img class="school-logo" src="${escapeHTML(item.logo)}" alt="" loading="lazy" decoding="async">
                       </div>`
                    : `<h4 class="stack-card-title">${escapeHTML(item.title)}</h4>
                       <p class="module-copy">${escapeHTML(item.copy)}</p>
                       ${item.honors ? `<p class="module-copy school-honors">${escapeHTML(item.honors)}</p>` : ""}`}
                  <div class="module-subsection">
                    <h4 class="module-subtitle">${escapeHTML(item.subTitle)}</h4>
                    <p class="module-copy">${renderLinkedList(item.subCopy)}</p>
                  </div>
                </div>
              </article>
            `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderResumeListCard(module, className) {
  return `
    <section class="resume-card ${className}">
      <div class="module-inner">
        <h3 class="module-title">${escapeHTML(module.title)}</h3>
        <div class="resume-pill-list">
          ${module.items
            .map(item => `<div class="resume-pill-item"><span>${escapeHTML(item)}</span></div>`)
            .join("")}
        </div>
      </div>
    </section>
  `;
}

// ── Panel builder ─────────────────────────────────────────────────────────────

export function buildResumePanel(panel, data, section) {
  // the projects card is found by its type, so it can sit anywhere in the data
  const projectsModule = data.modules.find(m => m.type === "resume-projects");
  const [
    introModule,
    workModule,
    skillsModule,
    educationModule,
    languagesModule,
    certsAwardsModule,
    interestsModule
  ] = data.modules.filter(m => m !== projectsModule);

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
    <div class="resume-layout">
      ${renderResumeWorkCard(workModule)}

      <div class="resume-center-stack">
        <section class="resume-card resume-card-main">
          ${renderResumeIntroModule(introModule)}
        </section>

        ${renderResumeProjectsCard(projectsModule)}

        ${renderResumeSkillsCard(skillsModule)}

        ${renderResumeEducationCard(educationModule)}
      </div>

      <div class="resume-right-stack">
        ${renderResumeListCard(languagesModule,   "resume-card-lang")}
        ${renderResumeListCard(certsAwardsModule, "resume-card-certs-awards")}
        ${renderResumeListCard(interestsModule,   "resume-card-interest")}
      </div>
    </div>
    </div>
  `;
}
