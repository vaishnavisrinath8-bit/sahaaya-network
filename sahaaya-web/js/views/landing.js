export function renderLandingView() {
  return `
    <section class="hero" aria-labelledby="hero-title">
      <span class="hero-badge">Open Agentic Web Challenge 2026–27 · Phase 1 Foundation</span>
      <h1 id="hero-title">Sahaaya Network</h1>
      <p class="hero-tagline">Intelligence that connects. Assistance that empowers.</p>
      <p class="muted" style="max-width: 68ch;">
        An open, consent-first rural assistance platform built to connect specialized domains—agriculture,
        government welfare schemes, financial literacy, and document readiness—into one clear, accessible workspace.
      </p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" data-nav="dashboard">Get Started</button>
        <button type="button" class="btn btn-secondary" data-nav="schemes">Explore Government Schemes</button>
      </div>
    </section>

    <section class="section" aria-labelledby="problem-solution-heading">
      <h2 id="problem-solution-heading">Why Sahaaya Network?</h2>
      <div class="grid-2">
        <article class="card">
          <span class="pill">The Challenge</span>
          <h3>Fragmented Rural Information</h3>
          <p class="muted">
            A farmer or rural entrepreneur planning a dairy unit often has to search separate portals for
            livestock care, government subsidies, bank credit estimates, and paperwork checklists.
          </p>
        </article>
        <article class="card">
          <span class="pill">The Sahaaya Approach</span>
          <h3>Coordinated Open Architecture</h3>
          <p class="muted">
            Sahaaya organizes local rural datasets and deterministic tools today while structuring every domain
            for Open Agentic Web interoperability in Phase 2—without locking users into a closed chatbot.
          </p>
        </article>
      </div>
    </section>

    <section class="section" aria-labelledby="domains-heading">
      <h2 id="domains-heading">Four Core Assistance Domains</h2>
      <div class="grid-4">
        <article class="card card-interactive">
          <span class="pill">Domain 01</span>
          <h3>Agriculture Assistance</h3>
          <p class="muted">Crop overviews, soil &amp; water guidance, livestock care, and dairy farming basics.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-nav="agriculture">Open Agriculture</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">Domain 02</span>
          <h3>Government Schemes</h3>
          <p class="muted">Structured summaries of central schemes, eligibility notes, and official portal links.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-nav="schemes">Open Schemes</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">Domain 03</span>
          <h3>Financial Intelligence</h3>
          <p class="muted">INR budget, income/expense tracker, savings goal, and dairy cost estimator.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-nav="finance">Open Calculators</button>
        </article>
        <article class="card card-interactive">
          <span class="pill">Domain 04</span>
          <h3>Document Assistance</h3>
          <p class="muted">Interactive preparation checklists with progress tracking—without collecting sensitive IDs.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-nav="documents">Open Checklists</button>
        </article>
      </div>
    </section>

    <section class="section" aria-labelledby="how-it-works-heading">
      <h2 id="how-it-works-heading">How It Works</h2>
      <div class="grid-3">
        <article class="card">
          <h3>1. Explore Domains Locally</h3>
          <p class="muted">Use deterministic calculators, verified reference links, and local checklists directly in your browser.</p>
        </article>
        <article class="card">
          <h3>2. Prepare Without Sharing PII</h3>
          <p class="muted">Your budgets, ledger entries, and checklist progress stay in your own browser storage.</p>
        </article>
        <article class="card">
          <h3>3. Ready for Open Agents (Phase 2)</h3>
          <p class="muted">All domain operations are structured on <code>App.page</code> for future Open Agentic Web browser runtime integration.</p>
        </article>
      </div>
    </section>

    <section class="section" aria-labelledby="ecosystem-heading">
      <h2 id="ecosystem-heading">Agent Ecosystem &amp; Trust Principles</h2>
      <div class="grid-2">
        <article class="card">
          <span class="pill pill-phase2">Planned for Phase 2</span>
          <h3>Open Agentic Web Integration</h3>
          <p class="muted">
            In Phase 1, Sahaaya operates strictly with local datasets and deterministic tools. External agent
            discovery, browser runtime execution, and cross-site peer communication will be integrated in Phase 2
            using the official Open Agentic Web specification.
          </p>
        </article>
        <article class="card">
          <span class="pill">Privacy &amp; Trust</span>
          <h3>Consent-First &amp; Data-Minimal</h3>
          <p class="muted">
            Sahaaya never asks for Aadhaar numbers, bank passwords, or OTPs. All financial outputs are clearly labeled
            as illustrative estimates, and scheme details link directly to official government portals.
          </p>
        </article>
      </div>
    </section>
  `;
}
