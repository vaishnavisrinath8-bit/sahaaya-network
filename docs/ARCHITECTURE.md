# Sahaaya Network — Architecture (Phase 1)

## 1. Overview
Sahaaya Network is structured as a modular, static-first web application inside `sahaaya-web/` with zero external npm runtime dependencies. Phase 1 establishes the rural assistance UI, structured local datasets, deterministic domain logic, and a shared `App.page` controller designed for direct integration with the official Open Agentic Web browser runtime in Phase 2.

## 2. Directory & Layer Separation
- **`sahaaya-web/index.html`**: Semantic shell, primary navigation, and footer.
- **`sahaaya-web/css/`**:
  - `tokens.css`: Design system variables (palette, typography, radii, shadows).
  - `base.css`: Reset, focus-visible accessibility, layout container.
  - `components.css`: Cards, toolbars, chips, dialogs, forms, progress bars.
- **`sahaaya-web/data/`**: Static JSON datasets (`agriculture.json`, `schemes.json`, `finance.json`, `documents.json`) kept separate from UI and logic.
- **`sahaaya-web/js/logic/`**: Pure, testable domain functions (`agriculture.js`, `schemes.js`, `finance.js`, `documents.js`).
- **`sahaaya-web/js/utils/`**: Formatting (`formatters.js`) and safe `localStorage` persistence (`storage.js`).
- **`sahaaya-web/js/app.js`**: Exports `App.page` (`SahaayaPage`), the single source of truth for application state, version tracking, and deterministic operations.
- **`sahaaya-web/js/views/`**: Pure view renderers for Landing, Dashboard, Agriculture, Schemes, Finance, and Documents.
- **`sahaaya-web/js/main.js`**: Event delegation, form handling, and rendering loop.

## 3. Phase 2 Open Agentic Web Integration (Implemented)
- **`sahaaya-web/runtime/`**: Official browser runtime copied unchanged from `agentic-web/skills/agentify-website/runtime/` (commit `0cd82ff6903be79df42efb6abe1b42741f71594b`, Apache 2.0 `LICENSE.txt` preserved).
- **`sahaaya-web/site-actions.js`**: Registers 8 local `website_*` tools wrapping `App.page` (`7` `read` actions and `1` `irreversible` action: `reset_document_checklist`).
- **`sahaaya-web/site.js`**: Boots the runtime into `#agent-app`, wires `onActionConfirm` (`AssistantMount.review`), `onConsent` (`AssistantMount.consent`), and subscribes to `TraceBus` for the real-time execution feed.
- **`sahaaya-web/sahaaya_network.hocon` → `sahaaya_network.network.json`**: 5-agent network (`sahaaya_orchestrator` + `agriculture_agent`, `schemes_agent`, `finance_agent`, `documents_agent`) plus 8 auto-generated toolbox agents, linked to two verified external peers (NetTriage and Agent Atlas).
- **`sahaaya-web/agent-manifest.json` & `links.json`**: Public manifest with `peer_policy.mode: "closed"`, `allowed_peers`, and BYOK router defaults (`https://api.otari.ai/api/v1`).
- **`sahaaya-web/bridge/`**: Generated `action-bridge.html` and `bridge/agent-manifest.json`, plus `bridge/bridge-actions.js` sharing two read-only public lookups (`callerOrigins: ["*"]`).
- **`sahaaya-web/_headers`**: CORS (`Access-Control-Allow-Origin: *`) and `sandbox-worker.js` CSP rules for static HTTPS hosting.
