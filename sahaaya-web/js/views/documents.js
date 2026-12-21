import { computeChecklistProgress } from "../logic/documents.js";
import { escapeHtml } from "../utils/formatters.js";

export function renderDocumentsView(page) {
  const { datasetNotice, categories = [] } = page.datasets.documents;
  const { selectedCategoryId, completed } = page.state.documents;
  const activeCategory = categories.find((c) => c.id === selectedCategoryId) || categories[0] || null;
  const progress = computeChecklistProgress(activeCategory, completed);

  return `
    <section class="section" aria-labelledby="docs-title">
      <div style="margin-bottom: 1.25rem;">
        <span class="pill">Privacy-Safe Preparation</span>
        <h1 id="docs-title">Document Assistance</h1>
        <p class="muted">Select a rural service category to prepare your paperwork checklist locally.</p>
      </div>

      <div class="notice notice-warning" role="note">
        <strong>Privacy Notice:</strong> ${escapeHtml(datasetNotice)}
      </div>

      <div class="chip-row" role="group" aria-label="Document checklist categories">
        ${categories
          .map(
            (cat) => `
          <button
            type="button"
            class="chip"
            data-doc-cat="${escapeHtml(cat.id)}"
            aria-pressed="${cat.id === activeCategory?.id ? "true" : "false"}"
          >${escapeHtml(cat.name)}</button>
        `
          )
          .join("")}
      </div>

      ${
        activeCategory
          ? `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
            <div>
              <h2>${escapeHtml(activeCategory.name)}</h2>
              <p class="muted" style="margin:0;">${escapeHtml(activeCategory.description)}</p>
            </div>
            <button type="button" id="reset-checklist-btn" class="btn btn-secondary btn-sm">Reset Checklist</button>
          </div>

          <div style="margin: 1rem 0;">
            <div style="display:flex;justify-content:space-between;font-size:0.9rem;margin-bottom:0.35rem;">
              <strong>Checklist Progress</strong>
              <span class="tabular">${progress.completed} of ${progress.total} ready (${progress.percent}%)</span>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${progress.percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill" style="width:${progress.percent}%;"></div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${activeCategory.items
              .map((item) => {
                const checked = Boolean(completed[item.id]);
                return `
                  <label class="checklist-item">
                    <input type="checkbox" data-doc-item="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                    <div>
                      <strong>${escapeHtml(item.label)}</strong>
                      <p class="muted" style="font-size:0.88rem;margin:0.2rem 0 0;">${escapeHtml(item.guidance)}</p>
                    </div>
                  </label>
                `;
              })
              .join("")}
          </div>
        </div>
      `
          : `<div class="card"><p class="muted" style="margin:0;">No document checklists available.</p></div>`
      }
    </section>
  `;
}
