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

## 3. Phase 2 Readiness (Open Agentic Web)
In Phase 2, `sahaaya-web/` will be agentified following `agentic-web/skills/agentify-website/SKILL.md`:
- `agentic-web/skills/agentify-website/runtime/` will be copied into `sahaaya-web/runtime/` unchanged.
- `site-actions.js` will wrap `App.page` methods as `website_*` tools (`read`, `write`, `irreversible`).
- `sahaaya_network.hocon` will be compiled via `build_network.mjs` into `sahaaya_network.network.json`, `agent-manifest.json`, `.well-known/`, and `bridge/`.
- `site.js` will boot the runtime, manage `onConsent` / `onActionConfirm`, and wire `TraceBus` into the Network Explorer.
