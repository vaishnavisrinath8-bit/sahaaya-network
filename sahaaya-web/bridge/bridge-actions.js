// Read-only actions shared by Sahaaya Network with external Open Agentic Web callers via action-bridge.html.
// Runs in a hidden iframe on Sahaaya's origin without access to any visitor's page state or localStorage.
import { filterAgricultureItems } from "../js/logic/agriculture.js";
import { filterSchemes } from "../js/logic/schemes.js";

class SahaayaBridgeActions {
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register({
      name: "search_agriculture_guidance",
      description: "Search Sahaaya Network's public sample agriculture, crop, livestock, and dairy farming guidance dataset. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: SahaayaBridgeActions.EVERY_SITE,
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
            description: "Keyword to search.",
          },
        },
      },
      execute: async (args) => {
        const res = await fetch(new URL("../data/agriculture.json", import.meta.url).href);
        if (!res.ok) throw new Error(`Agriculture dataset answered ${res.status}.`);
        const data = await res.json();
        const items = filterAgricultureItems(data.items, { category: args.category, query: args.query });
        return { ok: true, count: items.length, notice: data.datasetNotice, items };
      },
    });

    actions.register({
      name: "search_government_schemes",
      description: "Search Sahaaya Network's public reference summaries of Indian rural government schemes and official portal URLs. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: SahaayaBridgeActions.EVERY_SITE,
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
            description: "Keyword to search.",
          },
        },
      },
      execute: async (args) => {
        const res = await fetch(new URL("../data/schemes.json", import.meta.url).href);
        if (!res.ok) throw new Error(`Schemes dataset answered ${res.status}.`);
        const data = await res.json();
        const schemes = filterSchemes(data.schemes, { category: args.category, query: args.query });
        return { ok: true, count: schemes.length, notice: data.datasetNotice, schemes };
      },
    });
  }
}

export const registerActions = SahaayaBridgeActions.registerActions;
