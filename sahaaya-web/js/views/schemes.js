import { filterSchemes, findSchemeById } from "../logic/schemes.js";
import { escapeHtml } from "../utils/formatters.js";

export function renderSchemesView(page) {
  const { datasetNotice, categories = ["All"], schemes = [] } = page.datasets.schemes;
  const { category, query, selectedSchemeId } = page.state.schemes;
  const filtered = filterSchemes(schemes, { category, query });
  const selected = selectedSchemeId ? findSchemeById(schemes, selectedSchemeId) : null;

  return `
    <section class="section" aria-labelledby="schemes-title">
      <div style="margin-bottom: 1.25rem;">
        <span class="pill">Official Portal References</span>
        <h1 id="schemes-title">Government Schemes</h1>
        <p class="muted">Explore rural welfare, crop insurance, credit, and dairy support programs.</p>
      </div>

      <div class="notice notice-warning" role="note">
        <strong>Verification Notice:</strong> ${escapeHtml(datasetNotice)}
      </div>

      <div class="toolbar">
        <label for="schemes-search-input" class="sr-only">Search government schemes</label>
        <input
          id="schemes-search-input"
          class="input"
          type="search"
          value="${escapeHtml(query)}"
          placeholder="Search PM-KISAN, PMFBY, KCC, dairy, MGNREGA..."
        />
      </div>

      <div class="chip-row" role="group" aria-label="Scheme categories">
        ${categories
          .map(
            (cat) => `
          <button
            type="button"
            class="chip"
            data-scheme-cat="${escapeHtml(cat)}"
            aria-pressed="${cat === category ? "true" : "false"}"
          >${escapeHtml(cat)}</button>
        `
          )
          .join("")}
      </div>

      ${
        filtered.length
          ? `<div class="grid-2">
              ${filtered
                .map(
                  (scheme) => `
                <article class="card">
                  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
                    <span class="pill">${escapeHtml(scheme.category)}</span>
                    <span class="muted" style="font-size:0.82rem;">${escapeHtml(scheme.ministry)}</span>
                  </div>
                  <h3>${escapeHtml(scheme.name)}</h3>
                  <p class="muted">${escapeHtml(scheme.summary)}</p>
                  <p style="font-size:0.88rem;margin:0;"><strong>Status:</strong> ${escapeHtml(scheme.statusNote)}</p>
                  <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:auto;padding-top:0.5rem;">
                    <button type="button" class="btn btn-primary btn-sm" data-open-scheme="${escapeHtml(scheme.id)}">
                      View Eligibility &amp; Documents
                    </button>
                    <a class="btn btn-secondary btn-sm" href="${escapeHtml(scheme.sourceUrl)}" target="_blank" rel="noopener noreferrer">
                      Official Portal
                    </a>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>`
          : `<div class="card"><p class="muted" style="margin:0;">No schemes match your search. Try another keyword or reset to "All".</p></div>`
      }

      ${
        selected
          ? `
        <dialog id="scheme-detail-dialog" class="detail-dialog" open aria-labelledby="scheme-dialog-title">
          <span class="pill">${escapeHtml(selected.category)}</span>
          <h2 id="scheme-dialog-title" style="margin-top:0.5rem;">${escapeHtml(selected.name)}</h2>
          <p class="muted">${escapeHtml(selected.ministry)} · ${escapeHtml(selected.lastVerifiedLabel)}</p>
          <p><strong>Benefit Summary:</strong> ${escapeHtml(selected.benefitSummary)}</p>
          <p><strong>Deadline / Window:</strong> ${escapeHtml(selected.deadline)}</p>
          <h3>General Eligibility Notes</h3>
          <ul style="padding-left:1.2rem;">
            ${(selected.eligibility || []).map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
          </ul>
          <h3>Typical Documents Needed</h3>
          <ul style="padding-left:1.2rem;">
            ${(selected.documents || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.25rem;">
            <a class="btn btn-primary" href="${escapeHtml(selected.sourceUrl)}" target="_blank" rel="noopener noreferrer">
              Visit ${escapeHtml(selected.sourceName)}
            </a>
            <button type="button" id="close-scheme-dialog" class="btn btn-secondary">Close</button>
          </div>
        </dialog>
      `
          : ""
      }
    </section>
  `;
}
