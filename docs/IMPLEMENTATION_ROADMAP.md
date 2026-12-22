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

## Phase 2: Open Agentic Web Integration (Completed Locally)
- Official `skills/agentify-website/runtime/` copied into `sahaaya-web/runtime/` unchanged (`LICENSE.txt` preserved).
- Implemented `site-actions.js`, `site.js`, `css/assistant.css`, `sahaaya_network.hocon`, `agent-manifest.json`, `links.json`, `bridge/bridge-actions.js`, and `_headers`.
- Built `sahaaya_network.network.json`, `agent-mcp.json`, `.well-known/`, and `bridge/` via official `build_network.mjs`.
- Verified live external peer compatibility for NetTriage (`https://nettriage.nettriage.workers.dev/net_triage`) and Agent Atlas (`https://agent-atlas-phi.vercel.app/agent_atlas`) via `check_partner.mjs`.
- Added Phase 2 unit & integration tests (`tests/agentic.test.mjs`) and `docs/SECURITY.md`.
- Pending external steps (require user API key / hosting approval): real-model BYOK chat run and public HTTPS deployment.

## Phase 3: Cross-Website Peer Collaboration & Explorer (Planned)
- Verify and link live external agentic websites from `agentic-web/docs/agentic_websites.md` via `check_partner.mjs`.
- Expose read-only Sahaaya lookups via `bridge/bridge-actions.js`.
- Build Network Explorer (`TraceBus`), Trust & Consent summary panel, and Developer Toolkit.

## Phase 4: Production Deployment & Final Conformance (Planned)
- Deploy to Cloudflare Pages / Netlify with `_headers` (CORS `*` + `sandbox-worker.js` CSP).
- Run final `conformance/check_site.mjs` against production HTTPS URL.
