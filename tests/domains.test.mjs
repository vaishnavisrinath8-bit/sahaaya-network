import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { filterAgricultureItems } from "../sahaaya-web/js/logic/agriculture.js";
import { filterSchemes, findSchemeById } from "../sahaaya-web/js/logic/schemes.js";
import { computeChecklistProgress } from "../sahaaya-web/js/logic/documents.js";

const dataDir = path.resolve("sahaaya-web/data");
const agriData = JSON.parse(fs.readFileSync(path.join(dataDir, "agriculture.json"), "utf8"));
const schemesData = JSON.parse(fs.readFileSync(path.join(dataDir, "schemes.json"), "utf8"));
const docsData = JSON.parse(fs.readFileSync(path.join(dataDir, "documents.json"), "utf8"));

test("agriculture filtering works by category and query", () => {
  const dairy = filterAgricultureItems(agriData.items, { category: "Dairy Farming" });
  assert.ok(dairy.length >= 2);
  assert.ok(dairy.every((item) => item.category === "Dairy Farming"));

  const wheat = filterAgricultureItems(agriData.items, { query: "wheat" });
  assert.equal(wheat.length, 1);
  assert.equal(wheat[0].id, "agri-crop-wheat");
});

test("government scheme filtering and lookup work accurately", () => {
  const insurance = filterSchemes(schemesData.schemes, { category: "Crop Insurance" });
  assert.equal(insurance.length, 1);
  assert.equal(insurance[0].id, "scheme-pmfby");

  const kcc = findSchemeById(schemesData.schemes, "scheme-kcc");
  assert.ok(kcc);
  assert.ok(kcc.sourceUrl.startsWith("https://"));
});

test("document checklist progress calculation is accurate", () => {
  const dairyCat = docsData.categories.find((c) => c.id === "doc-cat-dairy");
  assert.ok(dairyCat);

  const empty = computeChecklistProgress(dairyCat, {});
  assert.equal(empty.completed, 0);
  assert.equal(empty.percent, 0);

  const partial = computeChecklistProgress(dairyCat, {
    [dairyCat.items[0].id]: true,
    [dairyCat.items[1].id]: true,
  });
  assert.equal(partial.completed, 2);
  assert.equal(partial.total, dairyCat.items.length);
  assert.equal(partial.percent, Math.round((2 / dairyCat.items.length) * 100));
});
