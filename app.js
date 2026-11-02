"use strict";

const CATEGORIES = [
  { name: "Income", className: "income", colorVariable: "--category-income" },
  {
    name: "Investment",
    className: "investment",
    colorVariable: "--category-investment",
  },
  { name: "Expense", className: "expense", colorVariable: "--category-expense" },
];

const transactions = [];
let nextEntryOrder = 0;
let categoryChart = null;

const generationDate = document.getElementById("generation-date");
const balanceCard = document.getElementById("net-balance-card");
const balanceAmount = document.getElementById("net-balance-amount");
const balanceStatus = document.getElementById("net-balance-status");
const transactionForm = document.getElementById("transaction-form");
const nameInput = document.getElementById("transaction-name");
const categoryInput = document.getElementById("transaction-category");
const amountInput = document.getElementById("transaction-amount");
const formError = document.getElementById("form-error");
const transactionList = document.getElementById("transaction-list");
const listEmpty = document.getElementById("list-empty");
const chartCanvas = document.getElementById("category-chart");
const chartEmpty = document.getElementById("chart-empty");
const chartStatus = document.getElementById("chart-status");
const totalElements = new Map([
  ["Income", document.getElementById("total-income")],
  ["Investment", document.getElementById("total-investment")],
  ["Expense", document.getElementById("total-expense")],
]);

function getCategoryColor(category) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(category.colorVariable)
    .trim();

  if (!value) {
    throw new Error(`Missing CSS color variable: ${category.colorVariable}`);
  }

  return value;
}

function formatAmount(amount) {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 15,
  }).format(amount);
}

function getDecimalPlaces(value) {
  const [coefficient, exponentText = "0"] = value.toLowerCase().split("e");
  const decimalLength = coefficient.split(".")[1]?.length || 0;
  const decimalPlaces = decimalLength - Number(exponentText);

  return Math.min(15, Math.max(0, decimalPlaces));
}

function roundToDecimalPlaces(value, decimalPlaces) {
  return Number(value.toFixed(decimalPlaces));
}

function initializeGenerationDate() {
  const today = new Date();
  const year = String(today.getFullYear()).padStart(4, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  const formattedDate = `${year}-${month}-${day}`;

  generationDate.dateTime = formattedDate;
  generationDate.textContent = formattedDate;
}

function showValidationError(message, invalidInput) {
  formError.textContent = message;
  formError.hidden = false;
  invalidInput.setAttribute("aria-invalid", "true");
  invalidInput.focus();
}

function clearValidationError() {
  formError.textContent = "";
  formError.hidden = true;

  for (const input of [nameInput, categoryInput, amountInput]) {
    input.removeAttribute("aria-invalid");
  }
}

function getSortedTransactions() {
  const categoryOrder = new Map(
    CATEGORIES.map((category, index) => [category.name, index]),
  );

  return [...transactions].sort((first, second) => {
    const categoryDifference =
      categoryOrder.get(first.category) - categoryOrder.get(second.category);

    return categoryDifference || first.entryOrder - second.entryOrder;
  });
}

function renderTransactions() {
  transactionList.replaceChildren();

  const sortedTransactions = getSortedTransactions();
  const hasTransactions = sortedTransactions.length > 0;

  transactionList.hidden = !hasTransactions;
  listEmpty.hidden = hasTransactions;

  for (const transaction of sortedTransactions) {
    const category = CATEGORIES.find(
      (item) => item.name === transaction.category,
    );
    const item = document.createElement("li");
    const details = document.createElement("div");
    const name = document.createElement("span");
    const categoryLabel = document.createElement("span");
    const categoryDot = document.createElement("span");
    const amount = document.createElement("strong");

    item.className = `transaction-card transaction-card--${category.className}`;
    details.className = "transaction-card__details";
    name.className = "transaction-card__name";
    name.textContent = transaction.name;
    categoryLabel.className = `category-label category-label--${category.className}`;
    categoryDot.className = "category-dot";
    categoryDot.setAttribute("aria-hidden", "true");
    categoryLabel.append(categoryDot, document.createTextNode(category.name));
    amount.className = "transaction-card__amount";
    amount.textContent = formatAmount(transaction.amount);
    details.append(name, categoryLabel);
    item.append(details, amount);
    transactionList.append(item);
  }
}

function getCategoryTotals() {
  const totals = new Map(CATEGORIES.map((category) => [category.name, 0]));
  const decimalPlaces = transactions.reduce(
    (maximum, transaction) =>
      Math.max(maximum, transaction.decimalPlaces),
    0,
  );

  for (const transaction of transactions) {
    totals.set(
      transaction.category,
      totals.get(transaction.category) + transaction.amount,
    );
  }

  for (const category of CATEGORIES) {
    totals.set(
      category.name,
      roundToDecimalPlaces(totals.get(category.name), decimalPlaces),
    );
  }

  return totals;
}

function updateNetBalance(totals) {
  const income = totals.get("Income");
  const investments = totals.get("Investment");
  const expenses = totals.get("Expense");
  const decimalPlaces = transactions.reduce(
    (maximum, transaction) =>
      Math.max(maximum, transaction.decimalPlaces),
    0,
  );
  const netBalance = roundToDecimalPlaces(
    income - investments - expenses,
    decimalPlaces,
  );

  const isNegative = netBalance < 0;
  balanceCard.classList.toggle("balance-card--negative", isNegative);
  balanceCard.classList.toggle("balance-card--positive", !isNegative);
  balanceAmount.textContent = formatAmount(netBalance);
  balanceStatus.textContent = isNegative
    ? "Negative"
    : netBalance === 0
      ? "Balanced"
      : "Positive";
}

function updateTotalsAndChart() {
  const totals = getCategoryTotals();

  for (const category of CATEGORIES) {
    totalElements.get(category.name).textContent = formatAmount(
      totals.get(category.name),
    );
  }

  updateNetBalance(totals);

  const hasTransactions = transactions.length > 0;
  chartEmpty.hidden = hasTransactions;

  if (categoryChart) {
    categoryChart.data.datasets[0].data = CATEGORIES.map((category) =>
      totals.get(category.name),
    );
    categoryChart.update("none");
  }
}

function initializeChart() {
  if (typeof window.Chart !== "function") {
    chartStatus.textContent =
      "The chart could not load. Category totals are still available below.";
    chartStatus.hidden = false;
    chartCanvas.hidden = true;
    chartEmpty.hidden = true;
    return;
  }

  categoryChart = new window.Chart(chartCanvas, {
    type: "pie",
    data: {
      labels: CATEGORIES.map((category) => category.name),
      datasets: [
        {
          data: CATEGORIES.map(() => 0),
          backgroundColor: CATEGORIES.map(getCategoryColor),
          borderColor: "#ffffff",
          borderWidth: 4,
          hoverOffset: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            pointStyle: "circle",
            padding: 20,
            color: "#465366",
            font: {
              family: "system-ui, sans-serif",
              size: 13,
            },
          },
        },
        tooltip: {
          callbacks: {
            label(context) {
              return `${context.label}: ${formatAmount(context.raw)}`;
            },
          },
        },
      },
    },
  });
}

function handleTransactionSubmit(event) {
  event.preventDefault();
  clearValidationError();

  const name = nameInput.value.trim();
  const category = categoryInput.value;
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);

  if (!name) {
    showValidationError("Enter a transaction name.", nameInput);
    return;
  }

  if (!CATEGORIES.some((item) => item.name === category)) {
    showValidationError("Choose Income, Investment, or Expense.", categoryInput);
    return;
  }

  if (!amountText || !Number.isFinite(amount) || amount <= 0) {
    showValidationError("Enter an amount greater than zero.", amountInput);
    return;
  }

  transactions.push({
    name,
    category,
    amount,
    decimalPlaces: getDecimalPlaces(amountText),
    entryOrder: nextEntryOrder,
  });
  nextEntryOrder += 1;

  renderTransactions();
  updateTotalsAndChart();
  transactionForm.reset();
  nameInput.focus();
}

for (const input of [nameInput, categoryInput, amountInput]) {
  input.addEventListener("input", clearValidationError);
  input.addEventListener("change", clearValidationError);
}

transactionForm.addEventListener("submit", handleTransactionSubmit);
initializeGenerationDate();
initializeChart();
renderTransactions();
updateTotalsAndChart();
