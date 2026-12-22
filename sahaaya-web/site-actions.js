// Registers Sahaaya Network's local website actions with the official browser runtime.
// Only names listed in agent-manifest.json -> actions.agentTools become website_<name> tools.
import { App } from "./js/app.js";

class SahaayaSiteActions {
  static registerActions(actions) {
    actions.register(SahaayaSiteActions.getStateAction());
    actions.register(SahaayaSiteActions.searchAgricultureAction());
    actions.register(SahaayaSiteActions.searchSchemesAction());
    actions.register(SahaayaSiteActions.calculateBudgetAction());
    actions.register(SahaayaSiteActions.calculateSavingsAction());
    actions.register(SahaayaSiteActions.estimateDairyAction());
    actions.register(SahaayaSiteActions.retrieveChecklistAction());
    actions.register(SahaayaSiteActions.resetChecklistAction());
  }

  static getStateAction() {
    return {
      name: "get_sahaaya_state",
      description:
        "Read Sahaaya Network's current state, available categories, dataset counts, ledger summary, external peer page links, and state version. Call this before answering questions about available categories or current browser state.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.getState(),
    };
  }

  static searchAgricultureAction() {
    return {
      name: "search_agriculture_guidance",
      description:
        "Search Sahaaya's sample local agriculture, crop, soil, livestock, and dairy farming guidance dataset. Returns matching items with cautions and official reference URLs.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: {
            type: "string",
            enum: ["All", "Crops", "Farming Guidance", "Livestock", "Dairy Farming"],
            description: "Agriculture category filter.",
          },
          query: {
            type: "string",
            maxLength: 80,
            description: "Keyword to search in agriculture guides (e.g. wheat, dairy, fodder, soil).",
          },
        },
      },
      execute: (args) => App.page.searchAgriculture({ category: args.category, query: args.query }),
    };
  }

  static searchSchemesAction() {
    return {
      name: "search_government_schemes",
      description:
        "Search Sahaaya's reference summaries of Indian rural government schemes (eligibility notes, documents, deadlines, and official portal URLs). Does not submit applications or guarantee eligibility.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: {
            type: "string",
            enum: [
              "All",
              "Farmer Income Support",
              "Crop Insurance",
              "Agricultural Credit",
              "Dairy & Livestock",
              "Rural Employment",
            ],
            description: "Scheme category filter.",
          },
          query: {
            type: "string",
            maxLength: 80,
            description: "Keyword to search (e.g. PM-KISAN, KCC, dairy, insurance, MGNREGA).",
          },
        },
      },
      execute: (args) => App.page.searchSchemes({ category: args.category, query: args.query }),
    };
  }

  static calculateBudgetAction() {
    return {
      name: "calculate_monthly_budget",
      description:
        "Run Sahaaya's illustrative Monthly Budget Calculator in INR. Computes total expenses, net surplus/deficit, and estimated savings rate. Does not guarantee financial outcomes.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["incomeInr", "foodInr", "housingInr", "farmingInr", "otherInr"],
        properties: {
          incomeInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly income in INR." },
          foodInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly food & household spend in INR." },
          housingInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly housing & utilities spend in INR." },
          farmingInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly farming/livestock input spend in INR." },
          otherInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly health, education & other spend in INR." },
        },
      },
      execute: (args) => App.page.runBudgetCalculator(args),
    };
  }

  static calculateSavingsAction() {
    return {
      name: "calculate_savings_goal",
      description:
        "Run Sahaaya's illustrative Savings Goal Calculator in INR. Estimates months needed, total contributed, and projected balance.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["targetInr", "monthlyContributionInr"],
        properties: {
          targetInr: { type: "number", minimum: 1, maximum: 100000000, description: "Target savings goal in INR." },
          currentSavedInr: { type: "number", minimum: 0, maximum: 100000000, description: "Amount already saved in INR." },
          monthlyContributionInr: { type: "number", minimum: 1, maximum: 100000000, description: "Monthly saving contribution in INR." },
          annualRatePercent: { type: "number", minimum: 0, maximum: 25, description: "Illustrative annual interest rate (%)." },
        },
      },
      execute: (args) => App.page.runSavingsCalculator(args),
    };
  }

  static estimateDairyAction() {
    return {
      name: "estimate_dairy_business_cost",
      description:
        "Run Sahaaya's illustrative Dairy Business Cost Estimator in INR. Computes initial capital, monthly operating cost, milk output, gross revenue, estimated monthly surplus, and illustrative payback months. Never guarantees profits or loan approvals.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: [
          "animalCount",
          "animalCostPerUnitInr",
          "shedAndEquipmentInr",
          "monthlyFeedPerAnimalInr",
          "monthlyMiscInr",
          "dailyMilkLitresPerAnimal",
          "milkPricePerLitreInr",
        ],
        properties: {
          animalCount: { type: "number", minimum: 1, maximum: 100, description: "Number of milch animals." },
          animalCostPerUnitInr: { type: "number", minimum: 0, maximum: 100000000, description: "Cost per animal in INR." },
          shedAndEquipmentInr: { type: "number", minimum: 0, maximum: 100000000, description: "Shed and equipment setup cost in INR." },
          monthlyFeedPerAnimalInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly feed cost per animal in INR." },
          monthlyMiscInr: { type: "number", minimum: 0, maximum: 100000000, description: "Monthly vet, labour & utility cost in INR." },
          dailyMilkLitresPerAnimal: { type: "number", minimum: 1, maximum: 60, description: "Expected daily milk yield per animal in litres." },
          milkPricePerLitreInr: { type: "number", minimum: 1, maximum: 500, description: "Expected milk price per litre in INR." },
          milkingDaysPerMonth: { type: "number", minimum: 1, maximum: 31, description: "Milking days per month (default 30)." },
        },
      },
      execute: (args) => App.page.runDairyEstimator(args),
    };
  }

  static retrieveChecklistAction() {
    return {
      name: "retrieve_document_checklist",
      description:
        "Retrieve a privacy-safe rural service document checklist and current browser completion progress. Never asks for or stores Aadhaar numbers, PAN, bank account numbers, or passwords.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          categoryId: {
            type: "string",
            enum: ["doc-cat-dairy", "doc-cat-kcc", "doc-cat-pmfby"],
            description: "Checklist category identifier.",
          },
        },
      },
      execute: (args) => App.page.getDocumentChecklist(args.categoryId),
    };
  }

  static resetChecklistAction() {
    return {
      name: "reset_document_checklist",
      description:
        "Clear all checked items for a document checklist category in this browser. This cannot be undone, so the browser asks the visitor to confirm before resetting.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["categoryId"],
        properties: {
          categoryId: {
            type: "string",
            enum: ["doc-cat-dairy", "doc-cat-kcc", "doc-cat-pmfby"],
            description: "Checklist category identifier to reset.",
          },
        },
      },
      execute: (args) => App.page.resetChecklistCategory(args.categoryId),
    };
  }
}

export const registerActions = SahaayaSiteActions.registerActions;
