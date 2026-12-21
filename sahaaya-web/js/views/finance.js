import { summarizeIncomeExpense } from "../logic/finance.js";
import { escapeHtml, formatInr } from "../utils/formatters.js";

export function renderFinanceView(page) {
  const { datasetNotice, literacyTips = [], dairyDefaults = {} } = page.datasets.finance;
  const { activeTool, budgetResult, savingsResult, dairyResult, ledger } = page.state.finance;
  const ledgerSummary = summarizeIncomeExpense(ledger);

  const tools = [
    { id: "budget", label: "1. Monthly Budget" },
    { id: "ledger", label: "2. Income & Expense" },
    { id: "savings", label: "3. Savings Goal" },
    { id: "dairy", label: "4. Dairy Cost Estimator" },
  ];

  return `
    <section class="section" aria-labelledby="finance-title">
      <div style="margin-bottom: 1.25rem;">
        <span class="pill pill-sample">Illustrative INR Estimates</span>
        <h1 id="finance-title">Financial Intelligence</h1>
        <p class="muted">Plan household budgets, track income &amp; expenses, calculate savings timelines, and estimate dairy unit costs in INR.</p>
      </div>

      <div class="notice notice-warning" role="note">
        <strong>Illustrative Disclaimer:</strong> ${escapeHtml(datasetNotice)}
      </div>

      <div class="chip-row" role="tablist" aria-label="Financial calculators">
        ${tools
          .map(
            (t) => `
          <button
            type="button"
            role="tab"
            class="chip"
            data-finance-tool="${escapeHtml(t.id)}"
            aria-selected="${t.id === activeTool ? "true" : "false"}"
            aria-pressed="${t.id === activeTool ? "true" : "false"}"
          >${escapeHtml(t.label)}</button>
        `
          )
          .join("")}
      </div>

      <div id="finance-error" class="notice notice-error" role="alert" hidden></div>

      ${activeTool === "budget" ? renderBudgetTool(budgetResult) : ""}
      ${activeTool === "ledger" ? renderLedgerTool(ledger, ledgerSummary) : ""}
      ${activeTool === "savings" ? renderSavingsTool(savingsResult) : ""}
      ${activeTool === "dairy" ? renderDairyTool(dairyDefaults, dairyResult) : ""}

      <section style="margin-top: 2rem;" aria-labelledby="tips-heading">
        <h2 id="tips-heading">Practical Financial Literacy Notes</h2>
        <div class="grid-3">
          ${literacyTips
            .map(
              (tip) => `
            <article class="card">
              <h3>${escapeHtml(tip.title)}</h3>
              <p class="muted" style="margin:0;">${escapeHtml(tip.summary)}</p>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    </section>
  `;
}

function renderBudgetTool(res) {
  return `
    <div class="card">
      <h2>Monthly Budget Calculator (INR)</h2>
      <p class="muted">Enter your estimated monthly inflows and household/farm expenses.</p>
      <form id="budget-form">
        <div class="form-grid">
          <div class="field">
            <label for="b-income">Monthly Income (₹)</label>
            <input id="b-income" name="incomeInr" class="input" type="number" min="0" step="1" value="${res ? res.incomeInr : 18000}" required />
          </div>
          <div class="field">
            <label for="b-food">Food &amp; Household (₹)</label>
            <input id="b-food" name="foodInr" class="input" type="number" min="0" step="1" value="6500" required />
          </div>
          <div class="field">
            <label for="b-housing">Housing &amp; Utilities (₹)</label>
            <input id="b-housing" name="housingInr" class="input" type="number" min="0" step="1" value="2500" required />
          </div>
          <div class="field">
            <label for="b-farming">Farming / Livestock Inputs (₹)</label>
            <input id="b-farming" name="farmingInr" class="input" type="number" min="0" step="1" value="4000" required />
          </div>
          <div class="field">
            <label for="b-other">Health, Education &amp; Other (₹)</label>
            <input id="b-other" name="otherInr" class="input" type="number" min="0" step="1" value="2000" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Calculate Monthly Budget</button>
      </form>
      ${
        res
          ? `
        <div class="stat-grid" aria-live="polite">
          <div class="stat-box"><span>Monthly Income</span><strong>${escapeHtml(formatInr(res.incomeInr))}</strong></div>
          <div class="stat-box"><span>Total Expenses</span><strong>${escapeHtml(formatInr(res.totalExpensesInr))}</strong></div>
          <div class="stat-box"><span>Net Monthly ${res.status === "surplus" ? "Surplus" : "Deficit"}</span><strong>${escapeHtml(formatInr(res.netBalanceInr))}</strong></div>
          <div class="stat-box"><span>Estimated Savings Rate</span><strong>${escapeHtml(res.savingsRatePercent)}%</strong></div>
        </div>
      `
          : ""
      }
    </div>
  `;
}

function renderLedgerTool(ledger, summary) {
  return `
    <div class="card">
      <h2>Income &amp; Expense Tracker (INR)</h2>
      <p class="muted">Entries are saved locally in your browser only.</p>
      <form id="ledger-form">
        <div class="form-grid">
          <div class="field">
            <label for="l-type">Entry Type</label>
            <select id="l-type" name="type" class="select">
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div class="field">
            <label for="l-category">Category</label>
            <input id="l-category" name="category" class="input" type="text" maxlength="60" placeholder="e.g. Milk Sale, Fodder, Seeds" required />
          </div>
          <div class="field">
            <label for="l-amount">Amount (₹)</label>
            <input id="l-amount" name="amountInr" class="input" type="number" min="1" step="1" placeholder="e.g. 1200" required />
          </div>
          <div class="field">
            <label for="l-note">Note (Optional)</label>
            <input id="l-note" name="note" class="input" type="text" maxlength="120" placeholder="Short description" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Add Entry</button>
      </form>

      <div class="stat-grid" aria-live="polite">
        <div class="stat-box"><span>Total Income</span><strong>${escapeHtml(formatInr(summary.totalIncomeInr))}</strong></div>
        <div class="stat-box"><span>Total Expenses</span><strong>${escapeHtml(formatInr(summary.totalExpenseInr))}</strong></div>
        <div class="stat-box"><span>Net Balance</span><strong>${escapeHtml(formatInr(summary.netBalanceInr))}</strong></div>
      </div>

      <div style="margin-top: 1.25rem;">
        <h3>Recorded Entries (${ledger.length})</h3>
        ${
          ledger.length
            ? `<div style="display:flex;flex-direction:column;gap:0.5rem;">
                ${ledger
                  .map(
                    (e) => `
                  <div class="checklist-item" style="justify-content:space-between;align-items:center;">
                    <div>
                      <span class="pill">${e.type === "income" ? "Income" : "Expense"}</span>
                      <strong style="margin-left:0.4rem;">${escapeHtml(e.category)}</strong>
                      ${e.note ? `<span class="muted"> — ${escapeHtml(e.note)}</span>` : ""}
                    </div>
                    <div style="display:flex;align-items:center;gap:0.65rem;">
                      <strong class="tabular">${escapeHtml(formatInr(e.amountInr))}</strong>
                      <button type="button" class="btn btn-secondary btn-sm" data-remove-ledger="${escapeHtml(e.id)}">Remove</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : `<p class="muted">No income or expense entries recorded yet.</p>`
        }
      </div>
    </div>
  `;
}

function renderSavingsTool(res) {
  return `
    <div class="card">
      <h2>Savings Goal Calculator (INR)</h2>
      <p class="muted">Estimate how many months it may take to reach a farm equipment or emergency savings goal.</p>
      <form id="savings-form">
        <div class="form-grid">
          <div class="field">
            <label for="s-target">Target Goal Amount (₹)</label>
            <input id="s-target" name="targetInr" class="input" type="number" min="1" step="1" value="50000" required />
          </div>
          <div class="field">
            <label for="s-current">Current Savings (₹)</label>
            <input id="s-current" name="currentSavedInr" class="input" type="number" min="0" step="1" value="5000" required />
          </div>
          <div class="field">
            <label for="s-monthly">Monthly Saving Contribution (₹)</label>
            <input id="s-monthly" name="monthlyContributionInr" class="input" type="number" min="1" step="1" value="2500" required />
          </div>
          <div class="field">
            <label for="s-rate">Illustrative Annual Interest (%)</label>
            <input id="s-rate" name="annualRatePercent" class="input" type="number" min="0" max="25" step="0.1" value="4" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Calculate Savings Timeline</button>
      </form>
      ${
        res
          ? `
        <div class="stat-grid" aria-live="polite">
          <div class="stat-box"><span>Estimated Months Needed</span><strong>${escapeHtml(res.monthsNeeded)} months</strong></div>
          <div class="stat-box"><span>Total Contributed</span><strong>${escapeHtml(formatInr(res.totalContributedInr))}</strong></div>
          <div class="stat-box"><span>Illustrative Interest</span><strong>${escapeHtml(formatInr(res.estimatedInterestInr))}</strong></div>
          <div class="stat-box"><span>Projected Balance</span><strong>${escapeHtml(formatInr(res.projectedFinalInr))}</strong></div>
        </div>
      `
          : ""
      }
    </div>
  `;
}

function renderDairyTool(defaults, res) {
  return `
    <div class="card">
      <h2>Dairy Business Cost Estimator (INR · Illustrative)</h2>
      <p class="muted">Pre-filled with sample figures for a 2-animal dairy unit. Adjust values to match your local market.</p>
      <form id="dairy-form">
        <div class="form-grid">
          <div class="field">
            <label for="d-count">Milch Animals (count)</label>
            <input id="d-count" name="animalCount" class="input" type="number" min="1" max="100" value="${defaults.animalCount ?? 2}" required />
          </div>
          <div class="field">
            <label for="d-unit">Cost per Animal (₹)</label>
            <input id="d-unit" name="animalCostPerUnitInr" class="input" type="number" min="0" value="${defaults.animalCostPerUnitInr ?? 65000}" required />
          </div>
          <div class="field">
            <label for="d-shed">Shed &amp; Equipment Setup (₹)</label>
            <input id="d-shed" name="shedAndEquipmentInr" class="input" type="number" min="0" value="${defaults.shedAndEquipmentInr ?? 35000}" required />
          </div>
          <div class="field">
            <label for="d-feed">Monthly Feed per Animal (₹)</label>
            <input id="d-feed" name="monthlyFeedPerAnimalInr" class="input" type="number" min="0" value="${defaults.monthlyFeedPerAnimalInr ?? 4500}" required />
          </div>
          <div class="field">
            <label for="d-misc">Monthly Vet, Labour &amp; Utilities (₹)</label>
            <input id="d-misc" name="monthlyMiscInr" class="input" type="number" min="0" value="${defaults.monthlyMiscInr ?? 2500}" required />
          </div>
          <div class="field">
            <label for="d-yield">Daily Milk per Animal (Litres)</label>
            <input id="d-yield" name="dailyMilkLitresPerAnimal" class="input" type="number" min="1" max="60" step="0.5" value="${defaults.dailyMilkLitresPerAnimal ?? 10}" required />
          </div>
          <div class="field">
            <label for="d-price">Milk Price per Litre (₹)</label>
            <input id="d-price" name="milkPricePerLitreInr" class="input" type="number" min="1" max="500" step="0.5" value="${defaults.milkPricePerLitreInr ?? 42}" required />
          </div>
          <div class="field">
            <label for="d-days">Milking Days / Month</label>
            <input id="d-days" name="milkingDaysPerMonth" class="input" type="number" min="1" max="31" value="${defaults.milkingDaysPerMonth ?? 30}" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Estimate Dairy Costs</button>
      </form>
      ${
        res
          ? `
        <div class="stat-grid" aria-live="polite">
          <div class="stat-box"><span>Initial Capital Needed</span><strong>${escapeHtml(formatInr(res.initialCapitalInr))}</strong></div>
          <div class="stat-box"><span>Monthly Operating Cost</span><strong>${escapeHtml(formatInr(res.monthlyOperatingCostInr))}</strong></div>
          <div class="stat-box"><span>Monthly Milk Output</span><strong>${escapeHtml(res.monthlyMilkLitres)} L</strong></div>
          <div class="stat-box"><span>Est. Monthly Gross Revenue</span><strong>${escapeHtml(formatInr(res.monthlyGrossRevenueInr))}</strong></div>
          <div class="stat-box"><span>Est. Monthly Surplus</span><strong>${escapeHtml(formatInr(res.estimatedMonthlySurplusInr))}</strong></div>
          <div class="stat-box"><span>Illustrative Payback</span><strong>${res.estimatedPaybackMonths ? `${escapeHtml(res.estimatedPaybackMonths)} months` : "Not positive"}</strong></div>
        </div>
      `
          : ""
      }
    </div>
  `;
}
