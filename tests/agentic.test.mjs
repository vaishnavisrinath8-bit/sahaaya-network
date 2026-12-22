import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ActionRegistry } from "../sahaaya-web/runtime/actions.js";
import { App } from "../sahaaya-web/js/app.js";
import { registerActions } from "../sahaaya-web/site-actions.js";
import { registerActions as registerBridgeActions } from "../sahaaya-web/bridge/bridge-actions.js";
import { AssistantMount } from "../sahaaya-web/site.js";

const webDir = path.resolve("sahaaya-web");
const dataDir = path.join(webDir, "data");

const manifest = JSON.parse(fs.readFileSync(path.join(webDir, "agent-manifest.json"), "utf8"));
const network = JSON.parse(fs.readFileSync(path.join(webDir, "sahaaya_network.network.json"), "utf8"));

// Hydrate App.page with local datasets for deterministic action tests
const agriData = JSON.parse(fs.readFileSync(path.join(dataDir, "agriculture.json"), "utf8"));
const schemesData = JSON.parse(fs.readFileSync(path.join(dataDir, "schemes.json"), "utf8"));
const financeData = JSON.parse(fs.readFileSync(path.join(dataDir, "finance.json"), "utf8"));
const docsData = JSON.parse(fs.readFileSync(path.join(dataDir, "documents.json"), "utf8"));
App.page.datasets = {
  agriculture: agriData,
  schemes: schemesData,
  finance: financeData,
  documents: docsData,
};
App.page.loaded = true;

test("agent-manifest.json and runtime files satisfy Open Agentic Web structure", () => {
  assert.equal(manifest.deployment.mode, "static");
  assert.equal(manifest.peer_policy.mode, "closed");
  assert.equal(manifest.networks[0].name, "sahaaya_network");
  assert.equal(manifest.networks[0].front_man, "sahaaya_orchestrator");
  assert.ok(manifest.allowed_peers.includes("https://nettriage.nettriage.workers.dev"));
  assert.ok(manifest.allowed_peers.includes("https://agent-atlas-phi.vercel.app"));
  assert.ok(fs.existsSync(path.join(webDir, "runtime", "index.js")));
  assert.ok(fs.existsSync(path.join(webDir, "runtime", "LICENSE.txt")));
  assert.ok(fs.existsSync(path.join(webDir, "runtime", "sandbox-worker.js")));
  assert.ok(fs.existsSync(path.join(webDir, "bridge", "action-bridge.html")));
  assert.ok(fs.existsSync(path.join(webDir, "bridge", "agent-manifest.json")));
  assert.ok(fs.existsSync(path.join(webDir, ".well-known", "nsdeploy.json")));
});

test("generated sahaaya_network.network.json contains 5 agents, link_labels, and no unresolved substitutions", () => {
  const raw = JSON.stringify(network);
  assert.equal(raw.includes("${"), false);
  const agents = network.tools.filter((t) => !t.toolbox);
  assert.equal(agents.length, 5);
  assert.ok(network.link_labels["https://nettriage.nettriage.workers.dev/net_triage"]);
  assert.ok(network.link_labels["https://agent-atlas-phi.vercel.app/agent_atlas"]);
});

test("site-actions.js registers every manifest agentTool with accurate effects", () => {
  const registered = [];
  const facade = {
    register(def) {
      registered.push(def);
    },
  };
  registerActions(facade);

  const names = registered.map((r) => r.name);
  for (const expected of manifest.actions.agentTools) {
    assert.ok(names.includes(expected), `Missing registered action: ${expected}`);
  }

  const resetDef = registered.find((r) => r.name === "reset_document_checklist");
  assert.equal(resetDef.effect, "irreversible");

  const budgetDef = registered.find((r) => r.name === "calculate_monthly_budget");
  const budgetRes = budgetDef.execute({
    incomeInr: 20000,
    foodInr: 6000,
    housingInr: 2500,
    farmingInr: 4000,
    otherInr: 2500,
  });
  assert.equal(budgetRes.ok, true);
  assert.equal(budgetRes.netBalanceInr, 5000);

  const agriDef = registered.find((r) => r.name === "search_agriculture_guidance");
  const agriRes = agriDef.execute({ category: "Dairy Farming", query: "" });
  assert.equal(agriRes.ok, true);
  assert.ok(agriRes.count >= 2);
});

test("bridge-actions.js shares only read-only actions", () => {
  const registered = [];
  registerBridgeActions({
    register(def) {
      registered.push(def);
    },
  });
  assert.ok(registered.length >= 2);
  for (const action of registered) {
    assert.equal(action.effect, "read");
    assert.equal(action.availability, "bridge");
  }
});

test("ActionRegistry validates registered actions and blocks irreversible action without confirmation", async () => {
  const registry = new ActionRegistry();
  const scope = { base: "http://127.0.0.1:8080", network: "sahaaya_network" };
  registerActions({
    register: (def) => registry.register(scope, def),
  });
  const catalog = registry.catalog(scope);
  assert.equal(catalog.length, manifest.actions.agentTools.length);

  // Empty checklist cannot be reset — reviewDetails returns refusal
  App.page.state.documents.completed = {};
  const refused = AssistantMount.reviewDetails("reset_document_checklist", { categoryId: "doc-cat-dairy" });
  assert.ok(refused.refusal);

  // Checked item produces review details for confirmation dialog
  App.page.toggleDocumentItem("doc-dairy-1");
  const details = AssistantMount.reviewDetails("reset_document_checklist", { categoryId: "doc-cat-dairy" });
  assert.equal(details.refusal, undefined);
  assert.ok(details["Checked items to clear"].startsWith("1 of "));
});
