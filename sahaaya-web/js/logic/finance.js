function validateNonNegativeNumber(value, field, label, max = 100_000_000) {
  if (value === "" || value === null || value === undefined) {
    return { ok: false, field, reason: `${label} is required.` };
  }
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) {
    return { ok: false, field, reason: `${label} must be 0 or greater.` };
  }
  if (num > max) {
    return { ok: false, field, reason: `${label} exceeds the supported calculation limit.` };
  }
  return { ok: true, value: num };
}

function validatePositiveNumber(value, field, label, max = 100_000_000) {
  const check = validateNonNegativeNumber(value, field, label, max);
  if (!check.ok) return check;
  if (check.value <= 0) {
    return { ok: false, field, reason: `${label} must be greater than 0.` };
  }
  return check;
}

/**
 * 1. Monthly Budget Calculator (INR)
 */
export function calculateMonthlyBudget(input = {}) {
  const fields = [
    ["incomeInr", "Monthly household & farm income"],
    ["foodInr", "Food & household essentials"],
    ["housingInr", "Housing & utilities"],
    ["farmingInr", "Farming / livestock inputs"],
    ["otherInr", "Education, health & other expenses"],
  ];

  const values = {};
  for (const [key, label] of fields) {
    const res = validateNonNegativeNumber(input[key], key, label);
    if (!res.ok) return res;
    values[key] = res.value;
  }

  const totalExpensesInr =
    values.foodInr + values.housingInr + values.farmingInr + values.otherInr;
  const netBalanceInr = values.incomeInr - totalExpensesInr;
  const savingsRatePercent =
    values.incomeInr > 0
      ? Math.round((netBalanceInr / values.incomeInr) * 1000) / 10
      : 0;

  return {
    ok: true,
    isIllustrative: true,
    incomeInr: values.incomeInr,
    totalExpensesInr,
    netBalanceInr,
    savingsRatePercent,
    status: netBalanceInr >= 0 ? "surplus" : "deficit",
  };
}

/**
 * 2. Income & Expense Tracker Summary (INR)
 */
export function summarizeIncomeExpense(entries = []) {
  const list = Array.isArray(entries) ? entries : [];
  let totalIncomeInr = 0;
  let totalExpenseInr = 0;

  for (const entry of list) {
    const amount = Number(entry?.amountInr);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    if (entry.type === "income") totalIncomeInr += amount;
    else if (entry.type === "expense") totalExpenseInr += amount;
  }

  return {
    ok: true,
    isIllustrative: true,
    count: list.length,
    totalIncomeInr,
    totalExpenseInr,
    netBalanceInr: totalIncomeInr - totalExpenseInr,
  };
}

export function validateLedgerEntry(input = {}) {
  const type = input.type === "income" || input.type === "expense" ? input.type : "";
  if (!type) {
    return { ok: false, field: "type", reason: "Select either Income or Expense." };
  }
  const category = String(input.category || "").trim();
  if (!category || category.length > 60) {
    return { ok: false, field: "category", reason: "Enter a category name (up to 60 characters)." };
  }
  const amountCheck = validatePositiveNumber(input.amountInr, "amountInr", "Amount (INR)");
  if (!amountCheck.ok) return amountCheck;

  return {
    ok: true,
    entry: {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      category,
      amountInr: amountCheck.value,
      note: String(input.note || "").trim().slice(0, 120),
      createdAt: new Date().toISOString(),
    },
  };
}

/**
 * 3. Savings Goal Calculator (INR)
 */
export function calculateSavingsGoal(input = {}) {
  const target = validatePositiveNumber(input.targetInr, "targetInr", "Savings target (INR)");
  if (!target.ok) return target;

  const current = validateNonNegativeNumber(input.currentSavedInr ?? 0, "currentSavedInr", "Current savings (INR)");
  if (!current.ok) return current;

  const monthly = validatePositiveNumber(input.monthlyContributionInr, "monthlyContributionInr", "Monthly saving amount (INR)");
  if (!monthly.ok) return monthly;

  const rate = validateNonNegativeNumber(input.annualRatePercent ?? 0, "annualRatePercent", "Expected annual interest (%)", 25);
  if (!rate.ok) return rate;

  if (current.value >= target.value) {
    return {
      ok: true,
      isIllustrative: true,
      monthsNeeded: 0,
      totalContributedInr: current.value,
      estimatedInterestInr: 0,
      projectedFinalInr: current.value,
    };
  }

  const monthlyRate = rate.value / 100 / 12;
  let balance = current.value;
  let months = 0;
  let contributed = current.value;
  const maxMonths = 600; // 50-year cap

  while (balance < target.value && months < maxMonths) {
    balance = balance * (1 + monthlyRate) + monthly.value;
    contributed += monthly.value;
    months += 1;
  }

  return {
    ok: true,
    isIllustrative: true,
    monthsNeeded: months,
    reachedTarget: balance >= target.value,
    totalContributedInr: Math.round(contributed),
    estimatedInterestInr: Math.max(0, Math.round(balance - contributed)),
    projectedFinalInr: Math.round(balance),
  };
}

/**
 * 4. Dairy Business Cost Estimator (INR, Illustrative)
 */
export function calculateDairyEstimate(input = {}) {
  const animals = validatePositiveNumber(input.animalCount, "animalCount", "Number of milch animals", 100);
  if (!animals.ok) return animals;

  const unitCost = validateNonNegativeNumber(input.animalCostPerUnitInr, "animalCostPerUnitInr", "Cost per animal (INR)");
  if (!unitCost.ok) return unitCost;

  const shedCost = validateNonNegativeNumber(input.shedAndEquipmentInr, "shedAndEquipmentInr", "Shed & equipment setup (INR)");
  if (!shedCost.ok) return shedCost;

  const feedPerAnimal = validateNonNegativeNumber(input.monthlyFeedPerAnimalInr, "monthlyFeedPerAnimalInr", "Monthly feed cost per animal (INR)");
  if (!feedPerAnimal.ok) return feedPerAnimal;

  const miscMonthly = validateNonNegativeNumber(input.monthlyMiscInr, "monthlyMiscInr", "Monthly veterinary, labour & utility cost (INR)");
  if (!miscMonthly.ok) return miscMonthly;

  const dailyLitres = validatePositiveNumber(input.dailyMilkLitresPerAnimal, "dailyMilkLitresPerAnimal", "Daily milk yield per animal (litres)", 60);
  if (!dailyLitres.ok) return dailyLitres;

  const pricePerLitre = validatePositiveNumber(input.milkPricePerLitreInr, "milkPricePerLitreInr", "Milk procurement price per litre (INR)", 500);
  if (!pricePerLitre.ok) return pricePerLitre;

  const milkingDays = validatePositiveNumber(input.milkingDaysPerMonth ?? 30, "milkingDaysPerMonth", "Milking days per month", 31);
  if (!milkingDays.ok) return milkingDays;

  const initialCapitalInr = animals.value * unitCost.value + shedCost.value;
  const monthlyFeedCostInr = animals.value * feedPerAnimal.value;
  const monthlyOperatingCostInr = monthlyFeedCostInr + miscMonthly.value;
  const monthlyMilkLitres = animals.value * dailyLitres.value * milkingDays.value;
  const monthlyGrossRevenueInr = monthlyMilkLitres * pricePerLitre.value;
  const estimatedMonthlySurplusInr = monthlyGrossRevenueInr - monthlyOperatingCostInr;
  const estimatedPaybackMonths =
    estimatedMonthlySurplusInr > 0 && initialCapitalInr > 0
      ? Math.ceil(initialCapitalInr / estimatedMonthlySurplusInr)
      : null;

  return {
    ok: true,
    isIllustrative: true,
    initialCapitalInr: Math.round(initialCapitalInr),
    monthlyFeedCostInr: Math.round(monthlyFeedCostInr),
    monthlyOperatingCostInr: Math.round(monthlyOperatingCostInr),
    monthlyMilkLitres: Math.round(monthlyMilkLitres),
    monthlyGrossRevenueInr: Math.round(monthlyGrossRevenueInr),
    estimatedMonthlySurplusInr: Math.round(estimatedMonthlySurplusInr),
    estimatedPaybackMonths,
  };
}
