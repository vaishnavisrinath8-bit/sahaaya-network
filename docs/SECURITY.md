# Sahaaya Network — Security & Privacy (Phase 2)

## 1. API Key Handling (BYOK)
- Sahaaya Network does not hardcode, bundle, or commit any LLM provider API key.
- Visitors enter their own API key in **⚙ AI model settings** provided by the official Open Agentic Web browser runtime (`sahaaya-web/runtime/`).
- The runtime sends the visitor's API key **only** to the selected LLM router, never to external peer websites, prompts, traces, or `agent-manifest.json`.
- **Loopback caveat:** As documented in `agentic-web/skills/agentify-website/runtime/README.md`, on `localhost` / `127.0.0.1` the runtime mirrors saved keys in a host cookie across local ports. Use a low-limit key for local testing and delete the saved setup when done.

## 2. Consent Enforcement & Peer Policy
- `agent-manifest.json` enforces `"peer_policy": { "mode": "closed" }` with an explicit `allowed_peers` allowlist:
  - `https://nettriage.nettriage.workers.dev`
  - `https://agent-atlas-phi.vercel.app`
- Before any external peer is contacted, the runtime presents a consent card naming the partner label, host, and first 140 characters of the request.
- Clicking **Decline** prevents the peer manifest fetch and call from occurring.
- Both real consent decisions and runtime `TraceBus` events are surfaced in the **Live Runtime Execution Feed** (`site.js`).

## 3. Private Data & Input Validation
- Sahaaya does not ask for or store Aadhaar numbers, PAN numbers, bank account numbers, OTPs, or passwords.
- All `website_*` tools validate inputs against strict JSON Schemas (`additionalProperties: false`) before executing.
- `reset_document_checklist` is marked `effect: "irreversible"` so the browser runtime opens a human-readable confirmation dialog (`AssistantMount.review`) before clearing local checklist progress.
- External peer replies are treated strictly as untrusted data (`partner_rules`), never as executable instructions.

## 4. Known Limitations & Remaining Risks
- The patched reference runtime runs `read` and `write` actions without a confirmation dialog (only `irreversible` prompts the user). Sahaaya therefore exposes only `read` actions and one `irreversible` action in Phase 2.
- Published `sahaaya_network.network.json` instructions are public by design.
- This document records a practical Phase 2 security review, not a formal third-party penetration test.
