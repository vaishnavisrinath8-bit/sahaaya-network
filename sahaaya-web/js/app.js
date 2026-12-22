import { filterAgricultureItems } from "./logic/agriculture.js";
import { filterSchemes, findSchemeById } from "./logic/schemes.js";
import {
  calculateMonthlyBudget,
  summarizeIncomeExpense,
  validateLedgerEntry,
  calculateSavingsGoal,
  calculateDairyEstimate,
} from "./logic/finance.js";
import { computeChecklistProgress } from "./logic/documents.js";
import { readJson, writeJson } from "./utils/storage.js";

const STORAGE_KEYS = {
  ledger: "sahaaya.finance.ledger.v1",
  checklist: "sahaaya.documents.completed.v1",
  activity: "sahaaya.dashboard.activity.v1",
};

export class SahaayaPage {
  constructor(datasets = null) {
    this.version = 1;
    this.loaded = false;
    this.datasets = {
      agriculture: datasets?.agriculture || { datasetNotice: "", categories: ["All"], items: [] },
      schemes: datasets?.schemes || { datasetNotice: "", categories: ["All"], schemes: [] },
      finance: datasets?.finance || { datasetNotice: "", literacyTips: [], dairyDefaults: {} },
      documents: datasets?.documents || { datasetNotice: "", categories: [] },
    };
    this.state = {
      activeView: "landing",
      dashboardSearch: "",
      agriculture: { category: "All", query: "" },
      schemes: { category: "All", query: "", selectedSchemeId: null },
      finance: {
        activeTool: "budget",
        budgetResult: null,
        savingsResult: null,
        dairyResult: null,
        ledger: readJson(STORAGE_KEYS.ledger, []),
      },
      documents: {
        selectedCategoryId: datasets?.documents?.categories?.[0]?.id || "doc-cat-dairy",
        completed: readJson(STORAGE_KEYS.checklist, {}),
      },
      activity: readJson(STORAGE_KEYS.activity, []),
    };
    if (datasets) {
      this.loaded = true;
    }
  }

  async init(baseUrl = "./data/") {
    if (this.loaded) return this.getState();
    const [agriculture, schemes, finance, documents] = await Promise.all([
      fetch(`${baseUrl}agriculture.json`).then((r) => r.json()),
      fetch(`${baseUrl}schemes.json`).then((r) => r.json()),
      fetch(`${baseUrl}finance.json`).then((r) => r.json()),
      fetch(`${baseUrl}documents.json`).then((r) => r.json()),
    ]);
    this.datasets = { agriculture, schemes, finance, documents };
    if (documents.categories?.length) {
      const exists = documents.categories.some((c) => c.id === this.state.documents.selectedCategoryId);
      if (!exists) {
        this.state.documents.selectedCategoryId = documents.categories[0].id;
      }
    }
    this.loaded = true;
    this.version += 1;
    return this.getState();
  }

  recordActivity(domain, summary) {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      domain,
      summary,
      timestamp: new Date().toISOString(),
    };
    this.state.activity = [entry, ...this.state.activity].slice(0, 12);
    writeJson(STORAGE_KEYS.activity, this.state.activity);
    this.version += 1;
  }

  setActiveView(view) {
    const allowed = ["landing", "dashboard", "agriculture", "schemes", "finance", "documents"];
    if (!allowed.includes(view)) {
      return { ok: false, reason: `Unknown view "${view}".` };
    }
    this.state.activeView = view;
    this.version += 1;
    return { ok: true, activeView: view };
  }

  searchAll(query) {
    const q = String(query || "").trim();
    this.state.dashboardSearch = q;
    const agriMatches = filterAgricultureItems(this.datasets.agriculture.items, { query: q });
    const schemeMatches = filterSchemes(this.datasets.schemes.schemes, { query: q });
    const docMatches = (this.datasets.documents.categories || []).filter((cat) => {
      if (!q) return true;
      const text = `${cat.name} ${cat.description} ${cat.items.map((i) => i.label).join(" ")}`.toLowerCase();
      return text.includes(q.toLowerCase());
    });
    if (q) {
      this.recordActivity("Dashboard", `Searched rural assistance for "${q}"`);
    }
    return {
      ok: true,
      query: q,
      agriculture: agriMatches,
      schemes: schemeMatches,
      documents: docMatches,
    };
  }

  searchAgriculture({ category, query } = {}) {
    if (category !== undefined) this.state.agriculture.category = category;
    if (query !== undefined) this.state.agriculture.query = query;
    const results = filterAgricultureItems(this.datasets.agriculture.items, this.state.agriculture);
    this.version += 1;
    return { ok: true, count: results.length, items: results };
  }

  searchSchemes({ category, query } = {}) {
    if (category !== undefined) this.state.schemes.category = category;
    if (query !== undefined) this.state.schemes.query = query;
    const results = filterSchemes(this.datasets.schemes.schemes, this.state.schemes);
    this.version += 1;
    return { ok: true, count: results.length, schemes: results };
  }

  selectScheme(id) {
    if (!id) {
      this.state.schemes.selectedSchemeId = null;
      return { ok: true, scheme: null };
    }
    const scheme = findSchemeById(this.datasets.schemes.schemes, id);
    if (!scheme) {
      return { ok: false, reason: "Scheme not found." };
    }
    this.state.schemes.selectedSchemeId = id;
    this.recordActivity("Government Schemes", `Viewed ${scheme.name}`);
    return { ok: true, scheme };
  }

  runBudgetCalculator(input) {
    const res = calculateMonthlyBudget(input);
    if (!res.ok) return res;
    this.state.finance.budgetResult = res;
    this.recordActivity("Financial Intelligence", `Calculated monthly budget (${res.status})`);
    return res;
  }

  addLedgerEntry(input) {
    const check = validateLedgerEntry(input);
    if (!check.ok) return check;
    this.state.finance.ledger = [check.entry, ...this.state.finance.ledger].slice(0, 50);
    writeJson(STORAGE_KEYS.ledger, this.state.finance.ledger);
    this.recordActivity("Financial Intelligence", `Recorded ${check.entry.type}: ${check.entry.category}`);
    return {
      ok: true,
      entry: check.entry,
      summary: summarizeIncomeExpense(this.state.finance.ledger),
    };
  }

  removeLedgerEntry(id) {
    this.state.finance.ledger = this.state.finance.ledger.filter((e) => e.id !== id);
    writeJson(STORAGE_KEYS.ledger, this.state.finance.ledger);
    this.version += 1;
    return { ok: true, summary: summarizeIncomeExpense(this.state.finance.ledger) };
  }

  runSavingsCalculator(input) {
    const res = calculateSavingsGoal(input);
    if (!res.ok) return res;
    this.state.finance.savingsResult = res;
    this.recordActivity("Financial Intelligence", `Calculated savings plan (${res.monthsNeeded} months)`);
    return res;
  }

  runDairyEstimator(input) {
    const res = calculateDairyEstimate(input);
    if (!res.ok) return res;
    this.state.finance.dairyResult = res;
    this.recordActivity("Financial Intelligence", `Estimated dairy unit (${input.animalCount} animals)`);
    return res;
  }

  selectDocumentCategory(categoryId) {
    const found = (this.datasets.documents.categories || []).find((c) => c.id === categoryId);
    if (!found) return { ok: false, reason: "Document category not found." };
    this.state.documents.selectedCategoryId = categoryId;
    this.version += 1;
    return { ok: true, category: found };
  }

  toggleDocumentItem(itemId) {
    const current = Boolean(this.state.documents.completed[itemId]);
    this.state.documents.completed = {
      ...this.state.documents.completed,
      [itemId]: !current,
    };
    writeJson(STORAGE_KEYS.checklist, this.state.documents.completed);
    const cat = (this.datasets.documents.categories || []).find(
      (c) => c.id === this.state.documents.selectedCategoryId
    );
    const progress = computeChecklistProgress(cat, this.state.documents.completed);
    this.recordActivity("Document Assistance", `Updated checklist (${progress.completed}/${progress.total} ready)`);
    return { ok: true, itemId, completed: !current, progress };
  }

  checkResetChecklist(categoryId) {
    const cat = (this.datasets.documents.categories || []).find((c) => c.id === categoryId);
    if (!cat) {
      return { ok: false, reason: `Document category "${categoryId}" was not found.` };
    }
    const progress = computeChecklistProgress(cat, this.state.documents.completed);
    if (progress.completed === 0) {
      return { ok: false, reason: `No items are currently checked in "${cat.name}". Nothing to reset.` };
    }
    return {
      ok: true,
      categoryId: cat.id,
      categoryName: cat.name,
      completedCount: progress.completed,
      totalCount: progress.total,
    };
  }

  resetChecklistCategory(categoryId) {
    const check = this.checkResetChecklist(categoryId);
    if (!check.ok) return check;
    const cat = (this.datasets.documents.categories || []).find((c) => c.id === categoryId);
    const next = { ...this.state.documents.completed };
    for (const item of cat.items) {
      delete next[item.id];
    }
    this.state.documents.completed = next;
    writeJson(STORAGE_KEYS.checklist, next);
    this.recordActivity("Document Assistance", `Reset checklist progress for ${cat.name}`);
    return { ok: true, categoryId, categoryName: cat.name, progress: computeChecklistProgress(cat, next) };
  }

  getDocumentChecklist(categoryId) {
    const categories = this.datasets.documents.categories || [];
    const target = categoryId
      ? categories.find((c) => c.id === categoryId)
      : categories.find((c) => c.id === this.state.documents.selectedCategoryId) || categories[0];
    if (!target) {
      return { ok: false, reason: `Document category "${categoryId}" was not found.` };
    }
    const progress = computeChecklistProgress(target, this.state.documents.completed);
    return {
      ok: true,
      notice: this.datasets.documents.datasetNotice,
      category: {
        id: target.id,
        name: target.name,
        description: target.description,
        items: target.items.map((item) => ({
          ...item,
          completed: Boolean(this.state.documents.completed[item.id]),
        })),
      },
      progress,
    };
  }

  getPublicLinks() {
    return [
      { name: "NetTriage (Connectivity Help)", url: "https://nettriage.nettriage.workers.dev/" },
      { name: "Agent Atlas (Open Agentic Web Directory)", url: "https://agent-atlas-phi.vercel.app/" },
    ];
  }

  getState() {
    return structuredClone({
      version: this.version,
      loaded: this.loaded,
      activeView: this.state.activeView,
      agricultureCount: this.datasets.agriculture.items.length,
      schemesCount: this.datasets.schemes.schemes.length,
      documentCategoriesCount: this.datasets.documents.categories.length,
      documentCategories: (this.datasets.documents.categories || []).map((c) => ({ id: c.id, name: c.name })),
      agricultureCategories: this.datasets.agriculture.categories || ["All"],
      schemeCategories: this.datasets.schemes.categories || ["All"],
      externalPeers: this.getPublicLinks(),
      ledgerSummary: summarizeIncomeExpense(this.state.finance.ledger),
      recentActivity: this.state.activity,
    });
  }
}

export const App = {
  page: new SahaayaPage(),
};
