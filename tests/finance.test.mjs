import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateMonthlyBudget,
  summarizeIncomeExpense,
  validateLedgerEntry,
  calculateSavingsGoal,
  calculateDairyEstimate,
} from "../sahaaya-web/js/logic/finance.js";

test("calculateMonthlyBudget computes surplus and savings rate accurately", () => {
  const res = calculateMonthlyBudget({
    incomeInr: 20000,
    foodInr: 6000,
    housingInr: 3000,
    farmingInr: 4000,
    otherInr: 2000,
  });
  assert.equal(res.ok, true);
  assert.equal(res.totalExpensesInr, 15000);
  assert.equal(res.netBalanceInr, 5000);
  assert.equal(res.savingsRatePercent, 25);
  assert.equal(res.status, "surplus");
});

test("calculateMonthlyBudget detects deficit and rejects negative input", () => {
  const deficit = calculateMonthlyBudget({
    incomeInr: 10000,
    foodInr: 6000,
    housingInr: 3000,
    farmingInr: 2500,
    otherInr: 1000,
  });
  assert.equal(deficit.ok, true);
  assert.equal(deficit.netBalanceInr, -2500);
  assert.equal(deficit.status, "deficit");

  const invalid = calculateMonthlyBudget({
    incomeInr: -500,
    foodInr: 100,
    housingInr: 100,
    farmingInr: 100,
    otherInr: 100,
  });
  assert.equal(invalid.ok, false);
  assert.equal(invalid.field, "incomeInr");
});

test("validateLedgerEntry and summarizeIncomeExpense handle valid and invalid entries", () => {
  const bad = validateLedgerEntry({ type: "income", category: "", amountInr: 500 });
  assert.equal(bad.ok, false);

  const e1 = validateLedgerEntry({ type: "income", category: "Milk Sale", amountInr: 1800 });
  const e2 = validateLedgerEntry({ type: "expense", category: "Fodder", amountInr: 650 });
  assert.equal(e1.ok, true);
  assert.equal(e2.ok, true);

  const summary = summarizeIncomeExpense([e1.entry, e2.entry]);
  assert.equal(summary.totalIncomeInr, 1800);
  assert.equal(summary.totalExpenseInr, 650);
  assert.equal(summary.netBalanceInr, 1150);
});

test("calculateSavingsGoal returns 0 months when target already met and computes positive timeline", () => {
  const met = calculateSavingsGoal({
    targetInr: 10000,
    currentSavedInr: 12000,
    monthlyContributionInr: 1000,
    annualRatePercent: 4,
  });
  assert.equal(met.ok, true);
  assert.equal(met.monthsNeeded, 0);

  const plan = calculateSavingsGoal({
    targetInr: 50000,
    currentSavedInr: 5000,
    monthlyContributionInr: 2500,
    annualRatePercent: 0,
  });
  assert.equal(plan.ok, true);
  assert.equal(plan.monthsNeeded, 18);
  assert.equal(plan.projectedFinalInr, 50000);
});

test("calculateDairyEstimate computes capital, operating cost, revenue, and payback", () => {
  const res = calculateDairyEstimate({
    animalCount: 2,
    animalCostPerUnitInr: 60000,
    shedAndEquipmentInr: 30000,
    monthlyFeedPerAnimalInr: 4000,
    monthlyMiscInr: 2000,
    dailyMilkLitresPerAnimal: 10,
    milkPricePerLitreInr: 40,
    milkingDaysPerMonth: 30,
  });
  assert.equal(res.ok, true);
  assert.equal(res.initialCapitalInr, 150000);
  assert.equal(res.monthlyFeedCostInr, 8000);
  assert.equal(res.monthlyOperatingCostInr, 10000);
  assert.equal(res.monthlyMilkLitres, 600);
  assert.equal(res.monthlyGrossRevenueInr, 24000);
  assert.equal(res.estimatedMonthlySurplusInr, 14000);
  assert.equal(res.estimatedPaybackMonths, 11);
});
