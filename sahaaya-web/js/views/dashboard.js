import { escapeHtml, formatShortTime } from "../utils/formatters.js";

export function renderDashboardView(page, searchResults = null) {
  const state = page.getState();
  const q = page.state.dashboardSearch || "";
  const activity = state.recentActivity || [];

  const searchResultsHtml = searchResults && q
    ? `
      <div class="card" style="margin-bottom: 1.5rem;">
        <h3>Search Results for "${escapeHtml(q)}"</h3>
        <p class="muted">
          Found ${searchResults.agriculture.length} agriculture item(s),
          ${searchResults.schemes.length} scheme(s), and
          ${searchResults.documents.length} document checklist(s).
        </p>
        <div class="grid-3">
          ${searchResults.agriculture.slice(0, 3).map((item) => `
            <div class="stat-box">
              <span>Agriculture · ${escapeHtml(item.category)}</span>
              <strong>${escapeHtml(item.title)}</strong>
              <p class="muted" style="font-size:0.85rem;margin-top:0.35rem;">${escapeHtml(item.summary)}</p>
              <button type="button" class="btn btn-secondary btn-sm" data-nav="agriculture">View in Agriculture</button>
            </div>
          `).join("")}
          ${searchResults.schemes.slice(0, 3).map((scheme) => `
            <div class="stat-box">
              <span>Scheme · ${escapeHtml(scheme.category)}</span>
              <strong>${escapeHtml(scheme.name)}</strong>
              <p class="muted" style="font-size:0.85rem;margin-top:0.35rem;">${escapeHtml(scheme.summary)}</p>
              <button type="button" class="btn btn-secondary btn-sm" data-open-scheme="${escapeHtml(scheme.id)}">View Scheme</button>
            </div>
          `).join("")}
          ${searchResults.documents.slice(0, 3).map((cat) => `
            <div class="stat-box">
              <span>Document Checklist</span>
              <strong>${escapeHtml(cat.name)}</strong>
              <p class="muted" style="font-size:0.85rem;margin-top:0.35rem;">${escapeHtml(cat.description)}</p>
              <button type="button" class="btn btn-secondary btn-sm" data-open-doc-cat="${escapeHtml(cat.id)}">Open Checklist</button>
            </div>
          `).join("")}
        </div>
        ${
          searchResults.agriculture.length === 0 &&
          searchResults.schemes.length === 0 &&
          searchResults.documents.length === 0
            ? `<p class="muted">No matching local entries found. Try keywords like "dairy", "wheat", "KCC", or "insurance".</p>`
            : ""
        }
      </div>
    `
    : "";

  return `
    <section class="section" aria-labelledby="dashboard-title">
      <div class="card" style="margin-bottom: 1.5rem;">
        <span class="pill">Rural Assistance Workspace</span>
        <h1 id="dashboard-title">Welcome to Sahaaya Dashboard</h1>
        <p class="muted">
          Search across crops, government schemes, and document checklists, or open any module below.
          All tools run locally in your browser in Phase 1.
        </p>
        <form id="dashboard-search-form" class="toolbar" style="margin-bottom:0;">
          <label for="dashboard-search-input" class="sr-only">Search rural assistance</label>
          <input
            id="dashboard-search-input"
            class="input"
            type="search"
            value="${escapeHtml(q)}"
            placeholder="Search e.g. dairy, wheat, PM-KISAN, KCC, insurance..."
          />
          <button type="submit" class="btn btn-primary">Search</button>
          ${q ? `<button type="button" id="dashboard-search-clear" class="btn btn-secondary">Clear</button>` : ""}
        </form>
      </div>

      ${searchResultsHtml}

      <h2>Assistance Modules</h2>
      <div class="grid-4" style="margin-bottom: 2rem;">
        <article class="card card-interactive">
          <span class="pill">${state.agricultureCount} Guides</span>
          <h3>Agriculture</h3>
          <p class="muted">Crops, soil health, livestock &amp; dairy farming guidance.</p>
          <button type="button" class="btn btn-primary btn-sm" data-nav="agriculture">Open Module</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">${state.schemesCount} Schemes</span>
          <h3>Government Schemes</h3>
          <p class="muted">Eligibility summaries, required documents &amp; official links.</p>
          <button type="button" class="btn btn-primary btn-sm" data-nav="schemes">Open Module</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">4 INR Tools</span>
          <h3>Financial Intelligence</h3>
          <p class="muted">Budget, income/expense tracker, savings &amp; dairy cost estimator.</p>
          <button type="button" class="btn btn-primary btn-sm" data-nav="finance">Open Module</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">${state.documentCategoriesCount} Checklists</span>
          <h3>Document Assistance</h3>
          <p class="muted">Interactive readiness checklists with local progress tracking.</p>
          <button type="button" class="btn btn-primary btn-sm" data-nav="documents">Open Module</button>
        </article>
      </div>

      <div class="card">
        <h3>Recent Local Activity</h3>
        ${
          activity.length
            ? `<ul style="margin:0;padding-left:1.2rem;">
                ${activity
                  .slice(0, 6)
                  .map(
                    (a) =>
                      `<li style="margin-bottom:0.4rem;"><strong>${escapeHtml(a.domain)}:</strong> ${escapeHtml(a.summary)} <span class="muted" style="font-size:0.82rem;">(${escapeHtml(formatShortTime(a.timestamp))})</span></li>`
                  )
                  .join("")}
              </ul>`
            : `<p class="muted" style="margin:0;">No activity recorded in this browser yet. Open a scheme, run a calculator, or check off a document to see real local activity here.</p>`
        }
      </div>
    </section>
  `;
}
