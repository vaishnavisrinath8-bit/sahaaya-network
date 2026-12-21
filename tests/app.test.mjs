import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SahaayaPage } from "../sahaaya-web/js/app.js";

const dataDir = path.resolve("sahaaya-web/data");
const datasets = {
  agriculture: JSON.parse(fs.readFileSync(path.join(dataDir, "agriculture.json"), "utf8")),
  schemes: JSON.parse(fs.readFileSync(path.join(dataDir, "schemes.json"), "utf8")),
  finance: JSON.parse(fs.readFileSync(path.join(dataDir, "finance.json"), "utf8")),
  documents: JSON.parse(fs.readFileSync(path.join(dataDir, "documents.json"), "utf8")),
};

test("SahaayaPage initializes cleanly and updates state deterministically", () => {
  const page = new SahaayaPage(datasets);
  const initial = page.getState();
  assert.equal(initial.loaded, true);
  assert.equal(initial.activeView, "landing");
  assert.ok(initial.agricultureCount > 0);
  assert.ok(initial.schemesCount > 0);

  const nav = page.setActiveView("dashboard");
  assert.equal(nav.ok, true);
  assert.equal(page.getState().activeView, "dashboard");

  const badNav = page.setActiveView("nonexistent");
  assert.equal(badNav.ok, false);
});

test("SahaayaPage unified search and checklist toggle record real local activity", () => {
  const page = new SahaayaPage(datasets);
  const search = page.searchAll("dairy");
  assert.equal(search.ok, true);
  assert.ok(search.agriculture.length >= 1);
  assert.ok(search.schemes.length >= 1);
  assert.ok(search.documents.length >= 1);

  const toggle = page.toggleDocumentItem("doc-dairy-1");
  assert.equal(toggle.ok, true);
  assert.equal(toggle.completed, true);
  assert.equal(toggle.progress.completed, 1);

  const state = page.getState();
  assert.ok(state.recentActivity.length >= 2);
});
