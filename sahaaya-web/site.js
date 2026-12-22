// Mounts the official Open Agentic Web browser runtime inside Sahaaya Network.
// Adapted from agentic-web/skills/agentify-website/templates/site.js.
import { App } from "./js/app.js";

export class AssistantMount {
  static GREETING =
    "I can coordinate Sahaaya's agriculture, government scheme, illustrative INR finance, and document checklist agents. I can also ask NetTriage (connectivity help) or Agent Atlas (directory) after you approve each request.";

  static DIALOGS = {
    reset_document_checklist: {
      title: "Reset this document checklist?",
      sentence: "This will clear all checked items for the selected checklist category in this browser. This cannot be undone.",
      confirm: "Reset checklist",
      decline: "Keep checked items",
    },
  };

  static traceEvents = [];

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      await App.page.init(new URL("data/", siteBase).href);
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      AssistantMount.engine = booted.engine;
      AssistantMount.trace = booted.trace;
      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      booted.engine.onActionConfirm = AssistantMount.review;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;

      if (booted.trace) {
        booted.trace.addEventListener("event", (ev) => {
          AssistantMount.recordTraceEvent(ev.detail);
        });
      }

      const needsKey = AssistantMount.needsKey(booted.engine);
      if (status) {
        status.textContent = needsKey
          ? "Runtime connected. Add your AI provider key in ⚙ AI model settings below to chat with Sahaaya's agents."
          : "Assistant connected to Sahaaya Network.";
      }
      if (!needsKey) {
        AssistantMount.greet();
      }
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "The agent runtime could not load. All Phase 1 rural tools above remain usable.";
      }
      console.error("Sahaaya runtime startup failed:", error);
      return null;
    }
  }

  static needsKey(engine) {
    return (
      !engine.mockLLM &&
      !engine.publisherFundedLLM &&
      (!engine.byokKey || engine.byokKey === "demo")
    );
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }

  static recordTraceEvent(detail) {
    if (!detail) return;
    const label = [
      detail.phase || "event",
      detail.kind || "",
      detail.name || detail.agent || detail.peerOrigin || "",
      detail.status ? `[${detail.status}]` : "",
      detail.error ? `— ${String(detail.error).slice(0, 120)}` : "",
    ]
      .filter(Boolean)
      .join(" ");

    AssistantMount.traceEvents.push({
      seq: detail.seq,
      wall: detail.wall || Date.now(),
      label,
    });
    if (AssistantMount.traceEvents.length > 60) {
      AssistantMount.traceEvents.shift();
    }
    AssistantMount.renderTraceFeed();
  }

  static renderTraceFeed() {
    const list = document.querySelector("#agent-trace-feed");
    const count = document.querySelector("#agent-trace-count");
    if (count) count.textContent = String(AssistantMount.traceEvents.length);
    if (!list) return;
    if (AssistantMount.traceEvents.length === 0) {
      list.innerHTML = `<li class="trace-item muted">No runtime execution events recorded yet.</li>`;
      return;
    }
    list.replaceChildren(
      ...AssistantMount.traceEvents
        .slice()
        .reverse()
        .map((item) => {
          const li = document.createElement("li");
          li.className = "trace-item";
          li.textContent = `${new Date(item.wall).toLocaleTimeString()} · ${item.label}`;
          return li;
        })
    );
  }

  static async review(items) {
    let confirmed = false;
    const pageOrigin = new URL(document.URL).origin;
    if (items.length > 1) {
      for (const item of items) {
        if (item.origin === pageOrigin && Object.hasOwn(AssistantMount.DIALOGS, item.action)) {
          throw new Error(
            `Nothing ran. "${AssistantMount.DIALOGS[item.action].confirm}" needs its own confirmation.`
          );
        }
      }
    }
    const own = items.length === 1 && items[0].origin === pageOrigin;
    if (own && Object.hasOwn(AssistantMount.DIALOGS, items[0].action)) {
      const content = AssistantMount.dialogContent(items[0]);
      if (content.refusal) {
        throw new Error(content.refusal);
      }
      confirmed = await new Promise((resolve) => AssistantMount.openDialog(content, resolve));
    } else {
      confirmed = await AssistantMount.defaultReview(items);
    }
    AssistantMount.keepFocusInChat();
    return confirmed;
  }

  static async consent(info) {
    const answer = AssistantMount.defaultConsent(info);
    AssistantMount.focusConsentCard();
    const decision = await answer;
    AssistantMount.recordTraceEvent({
      phase: "consent",
      kind: "peer",
      peerOrigin: `${info?.peerLabel || info?.peerOrigin || "external peer"} (${decision})`,
      status: decision === "decline" ? "declined" : "approved",
    });
    AssistantMount.keepFocusInChat();
    return decision;
  }

  static focusConsentCard() {
    const cards = document.querySelectorAll("#ns-msgs .ns-consent");
    const card = cards[cards.length - 1];
    const title = card ? card.querySelector(".ns-consent-title") : null;
    if (!title) return;
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", title.textContent);
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest("#agent-app")) {
      return;
    }
    title.tabIndex = -1;
    title.focus();
  }

  static dialogContent(item) {
    let details = {};
    try {
      details = AssistantMount.reviewDetails(item.action, item.arguments) || {};
    } catch (error) {
      console.error("Could not prepare review details:", error);
    }
    return {
      ...AssistantMount.DIALOGS[item.action],
      details,
      refusal: details.refusal,
      exact: `${item.action} on ${item.origin} (${item.effect})\n${JSON.stringify(item.arguments, null, 2)}`,
    };
  }

  static reviewDetails(action, args) {
    if (action === "reset_document_checklist") {
      const check = App.page.checkResetChecklist(args?.categoryId);
      if (!check.ok) {
        return { refusal: check.reason };
      }
      return {
        Checklist: check.categoryName,
        "Checked items to clear": `${check.completedCount} of ${check.totalCount}`,
        Storage: "Browser localStorage only",
      };
    }
    return {};
  }

  static openDialog(content, resolve) {
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";
    dialog.setAttribute("aria-labelledby", "assistant-review-title");

    const heading = document.createElement("h2");
    heading.id = "assistant-review-title";
    heading.textContent = content.title;
    heading.tabIndex = -1;
    heading.autofocus = true;

    const sentence = document.createElement("p");
    sentence.textContent = content.sentence;

    const detailsList = document.createElement("dl");
    for (const [label, value] of Object.entries(content.details)) {
      if (label === "refusal") continue;
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = String(value);
      detailsList.append(dt, dd);
    }

    const technical = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Technical details";
    const pre = document.createElement("pre");
    pre.textContent = content.exact;
    technical.append(summary, pre);

    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;";
    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "btn btn-primary";
    confirmBtn.textContent = content.confirm;
    const declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.className = "assistant-decline btn";
    declineBtn.textContent = content.decline;
    actions.append(confirmBtn, declineBtn);

    let settled = false;
    const finish = (choice) => {
      if (settled) return;
      settled = true;
      dialog.close();
      dialog.remove();
      resolve(choice);
    };

    confirmBtn.addEventListener("click", () => finish(true));
    declineBtn.addEventListener("click", () => finish(false));
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      finish(false);
    });

    dialog.append(heading, sentence, detailsList, technical, actions);
    document.body.append(dialog);
    dialog.showModal();
  }

  static keepFocusInChat() {
    const input = document.querySelector("#ns-input");
    if (input && typeof input.focus === "function") {
      try {
        input.focus();
      } catch {
        // Ignore focus failures in headless or restricted contexts.
      }
    }
  }
}

if (typeof document !== "undefined") {
  AssistantMount.start();
}
