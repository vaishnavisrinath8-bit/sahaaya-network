import { App } from "./app.js";
import { renderLandingView } from "./views/landing.js";
import { renderDashboardView } from "./views/dashboard.js";
import { renderAgricultureView } from "./views/agriculture.js";
import { renderSchemesView } from "./views/schemes.js";
import { renderFinanceView } from "./views/finance.js";
import { renderDocumentsView } from "./views/documents.js";

const appRoot = document.querySelector("#app-view");
const navButtons = document.querySelectorAll("[data-nav-top]");

let lastDashboardResults = null;

function render() {
  const view = App.page.state.activeView;

  navButtons.forEach((btn) => {
    const isCurrent = btn.getAttribute("data-nav-top") === view;
    if (isCurrent) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  if (view === "landing") appRoot.innerHTML = renderLandingView();
  else if (view === "dashboard") appRoot.innerHTML = renderDashboardView(App.page, lastDashboardResults);
  else if (view === "agriculture") appRoot.innerHTML = renderAgricultureView(App.page);
  else if (view === "schemes") appRoot.innerHTML = renderSchemesView(App.page);
  else if (view === "finance") appRoot.innerHTML = renderFinanceView(App.page);
  else if (view === "documents") appRoot.innerHTML = renderDocumentsView(App.page);
}

function navigate(view) {
  const res = App.page.setActiveView(view);
  if (res.ok) {
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function showFinanceError(message) {
  const box = document.querySelector("#finance-error");
  if (!box) return;
  box.textContent = message;
  box.hidden = false;
}

document.addEventListener("click", (event) => {
  const navBtn = event.target.closest("[data-nav], [data-nav-top]");
  if (navBtn) {
    const target = navBtn.getAttribute("data-nav") || navBtn.getAttribute("data-nav-top");
    navigate(target);
    return;
  }

  const agriCatBtn = event.target.closest("[data-agri-cat]");
  if (agriCatBtn) {
    App.page.searchAgriculture({ category: agriCatBtn.getAttribute("data-agri-cat") });
    render();
    return;
  }

  const schemeCatBtn = event.target.closest("[data-scheme-cat]");
  if (schemeCatBtn) {
    App.page.searchSchemes({ category: schemeCatBtn.getAttribute("data-scheme-cat") });
    render();
    return;
  }

  const openSchemeBtn = event.target.closest("[data-open-scheme]");
  if (openSchemeBtn) {
    const id = openSchemeBtn.getAttribute("data-open-scheme");
    App.page.setActiveView("schemes");
    App.page.selectScheme(id);
    render();
    return;
  }

  if (event.target.id === "close-scheme-dialog") {
    App.page.selectScheme(null);
    render();
    return;
  }

  const financeToolBtn = event.target.closest("[data-finance-tool]");
  if (financeToolBtn) {
    App.page.state.finance.activeTool = financeToolBtn.getAttribute("data-finance-tool");
    render();
    return;
  }

  const removeLedgerBtn = event.target.closest("[data-remove-ledger]");
  if (removeLedgerBtn) {
    App.page.removeLedgerEntry(removeLedgerBtn.getAttribute("data-remove-ledger"));
    render();
    return;
  }

  const docCatBtn = event.target.closest("[data-doc-cat], [data-open-doc-cat]");
  if (docCatBtn) {
    const catId = docCatBtn.getAttribute("data-doc-cat") || docCatBtn.getAttribute("data-open-doc-cat");
    App.page.setActiveView("documents");
    App.page.selectDocumentCategory(catId);
    render();
    return;
  }

  if (event.target.id === "reset-checklist-btn") {
    App.page.resetChecklistCategory(App.page.state.documents.selectedCategoryId);
    render();
    return;
  }

  if (event.target.id === "dashboard-search-clear") {
    lastDashboardResults = null;
    App.page.state.dashboardSearch = "";
    render();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "agri-search-input") {
    App.page.searchAgriculture({ query: event.target.value });
    render();
    const input = document.querySelector("#agri-search-input");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  } else if (event.target.id === "schemes-search-input") {
    App.page.searchSchemes({ query: event.target.value });
    render();
    const input = document.querySelector("#schemes-search-input");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
});

document.addEventListener("change", (event) => {
  const docCheckbox = event.target.closest("[data-doc-item]");
  if (docCheckbox) {
    App.page.toggleDocumentItem(docCheckbox.getAttribute("data-doc-item"));
    render();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  if (form.id === "dashboard-search-form") {
    event.preventDefault();
    const q = document.querySelector("#dashboard-search-input")?.value || "";
    lastDashboardResults = App.page.searchAll(q);
    render();
    return;
  }

  if (form.id === "budget-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = App.page.runBudgetCalculator(data);
    if (!res.ok) showFinanceError(res.reason);
    else render();
    return;
  }

  if (form.id === "ledger-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = App.page.addLedgerEntry(data);
    if (!res.ok) showFinanceError(res.reason);
    else render();
    return;
  }

  if (form.id === "savings-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = App.page.runSavingsCalculator(data);
    if (!res.ok) showFinanceError(res.reason);
    else render();
    return;
  }

  if (form.id === "dairy-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = App.page.runDairyEstimator(data);
    if (!res.ok) showFinanceError(res.reason);
    else render();
  }
});

async function bootstrap() {
  try {
    await App.page.init("./data/");
    render();
  } catch (err) {
    appRoot.innerHTML = `
      <div class="notice notice-error" role="alert">
        <strong>Could not load Sahaaya datasets.</strong>
        Please serve this folder over HTTP (e.g., <code>npm run serve</code>) rather than opening <code>index.html</code> via <code>file://</code>.
      </div>
    `;
    console.error("Failed to initialize Sahaaya Network:", err);
  }
}

bootstrap();
