# Sahaaya Network — Implementation Roadmap

## Phase 1: Foundation & Core Website (Completed)
- Modular static-first web application in `sahaaya-web/`.
- Landing page, User Dashboard with unified search and real local activity log.
- Agriculture Assistance module (search, category chips, sample guidance + official references).
- Government Schemes module (search, category filters, eligibility/document detail dialog, official links).
- Financial Intelligence module (Monthly Budget, Income/Expense Tracker, Savings Goal, Dairy Cost Estimator in INR).
- Document Assistance module (privacy-safe checklists with progress indicator and `localStorage` persistence).
- `App.page` shared state controller prepared for Phase 2 `site-actions.js` wrapping.
- Node 22 unit tests (`tests/*.test.mjs`).

## Phase 2: Open Agentic Web Integration (Planned)
- Copy official `skills/agentify-website/runtime/` into `sahaaya-web/runtime/` unchanged.
- Implement `site-actions.js`, `site.js`, `sahaaya_network.hocon`, and `agent-manifest.json`.
- Build `.network.json`, `bridge/`, and `.well-known/` via `build_network.mjs`.
- Pass `conformance/check_site.mjs` Stage 1 validation.

## Phase 3: Cross-Website Peer Collaboration & Explorer (Planned)
- Verify and link live external agentic websites from `agentic-web/docs/agentic_websites.md` via `check_partner.mjs`.
- Expose read-only Sahaaya lookups via `bridge/bridge-actions.js`.
- Build Network Explorer (`TraceBus`), Trust & Consent summary panel, and Developer Toolkit.

## Phase 4: Production Deployment & Final Conformance (Planned)
- Deploy to Cloudflare Pages / Netlify with `_headers` (CORS `*` + `sandbox-worker.js` CSP).
- Run final `conformance/check_site.mjs` against production HTTPS URL.
