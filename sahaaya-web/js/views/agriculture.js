import { filterAgricultureItems } from "../logic/agriculture.js";
import { escapeHtml } from "../utils/formatters.js";

export function renderAgricultureView(page) {
  const { datasetNotice, categories = ["All"], items = [] } = page.datasets.agriculture;
  const { category, query } = page.state.agriculture;
  const filtered = filterAgricultureItems(items, { category, query });

  return `
    <section class="section" aria-labelledby="agri-title">
      <div style="margin-bottom: 1.25rem;">
        <span class="pill pill-sample">Sample Reference Dataset</span>
        <h1 id="agri-title">Agriculture &amp; Dairy Assistance</h1>
        <p class="muted">General crop, soil, livestock, and dairy farming guidance.</p>
      </div>

      <div class="notice notice-warning" role="note">
        <strong>Advisory Notice:</strong> ${escapeHtml(datasetNotice)}
      </div>

      <div class="toolbar">
        <label for="agri-search-input" class="sr-only">Search agriculture topics</label>
        <input
          id="agri-search-input"
          class="input"
          type="search"
          value="${escapeHtml(query)}"
          placeholder="Search crops, soil, fodder, vaccination, dairy..."
        />
      </div>

      <div class="chip-row" role="group" aria-label="Agriculture categories">
        ${categories
          .map(
            (cat) => `
          <button
            type="button"
            class="chip"
            data-agri-cat="${escapeHtml(cat)}"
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
                  (item) => `
                <article class="card">
                  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
                    <span class="pill">${escapeHtml(item.category)}</span>
                    ${item.isSample ? `<span class="pill pill-sample">Sample Guidance</span>` : ""}
                    <span class="muted" style="font-size:0.82rem;">${escapeHtml(item.season)}</span>
                  </div>
                  <h3>${escapeHtml(item.title)}</h3>
                  <p class="muted">${escapeHtml(item.summary)}</p>
                  <ul style="margin:0 0 0.5rem;padding-left:1.2rem;">
                    ${(item.guidance || []).map((g) => `<li style="margin-bottom:0.3rem;">${escapeHtml(g)}</li>`).join("")}
                  </ul>
                  <p class="muted" style="font-size:0.85rem;margin:0;">
                    <strong>Caution:</strong> ${escapeHtml(item.caution)}
                  </p>
                  <p style="font-size:0.85rem;margin:0.35rem 0 0;">
                    Reference: <a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceName)}</a>
                  </p>
                </article>
              `
                )
                .join("")}
            </div>`
          : `<div class="card"><p class="muted" style="margin:0;">No agriculture guides match your current filter. Try clearing the search or choosing "All".</p></div>`
      }
    </section>
  `;
}
