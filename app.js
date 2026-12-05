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

const STORAGE_KEY = "money-manager.transactions.v1";
const transactions = [];
let nextEntryOrder = 0;
let categoryChart = null;
let storageWritable = true;

const generationDate = document.getElementById("generation-date");
const balanceCard = document.getElementById("net-balance-card");
const balanceAmount = document.getElementById("net-balance-amount");
const balanceStatus = document.getElementById("net-balance-status");
const storageStatus = document.getElementById("storage-status");
const transactionForm = document.getElementById("transaction-form");
const nameInput = document.getElementById("transaction-name");
const categoryInput = document.getElementById("transaction-category");
const amountInput = document.getElementById("transaction-amount");
const formError = document.getElementById("form-error");
const editDialog = document.getElementById("transaction-edit-dialog");
const editForm = document.getElementById("edit-transaction-form");
const editNameInput = document.getElementById("edit-transaction-name");
const editCategoryInput = document.getElementById("edit-transaction-category");
const editAmountInput = document.getElementById("edit-transaction-amount");
const editFormError = document.getElementById("edit-transaction-error");
const transactionList = document.getElementById("transaction-list");
const listEmpty = document.getElementById("list-empty");
const chartCanvas = document.getElementById("category-chart");
const chartEmpty = document.getElementById("chart-empty");
const chartStatus = document.getElementById("chart-status");
const activityToggle = document.getElementById("activity-toggle");
const activityContent = document.getElementById("activity-content");
const mobilePortraitQuery = window.matchMedia(
  "(max-width: 30rem) and (orientation: portrait)",
);
const totalElements = new Map([
  [
    "Income",
    {
      amount: document.querySelector("#total-income .total-row__amount"),
      percentage: document.querySelector(
        "#total-income .total-row__percentage",
      ),
    },
  ],
  [
    "Investment",
    {
      amount: document.querySelector("#total-investment .total-row__amount"),
      percentage: document.querySelector(
        "#total-investment .total-row__percentage",
      ),
    },
  ],
  [
    "Expense",
    {
      amount: document.querySelector("#total-expense .total-row__amount"),
      percentage: document.querySelector(
        "#total-expense .total-row__percentage",
      ),
    },
  ],
]);
const transactionInputs = new Map([
  ["name", nameInput],
  ["category", categoryInput],
  ["amount", amountInput],
]);
const editInputs = new Map([
  ["name", editNameInput],
  ["category", editCategoryInput],
  ["amount", editAmountInput],
]);
let editingEntryOrder = null;
let editTrigger = null;
const percentageFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 1,
});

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

function isValidSavedState(value) {
  if (
    !value ||
    typeof value !== "object" ||
    value.version !== 1 ||
    !Array.isArray(value.transactions) ||
    !Number.isInteger(value.nextEntryOrder) ||
    value.nextEntryOrder < 0
  ) {
    return false;
  }

  const entryOrders = new Set();
  for (const transaction of value.transactions) {
    if (
      !transaction ||
      typeof transaction.name !== "string" ||
      !transaction.name.trim() ||
      !CATEGORIES.some((category) => category.name === transaction.category) ||
      typeof transaction.amount !== "number" ||
      !Number.isFinite(transaction.amount) ||
      transaction.amount <= 0 ||
      !Number.isInteger(transaction.decimalPlaces) ||
      transaction.decimalPlaces < 0 ||
      transaction.decimalPlaces > 15 ||
      !Number.isInteger(transaction.entryOrder) ||
      transaction.entryOrder < 0 ||
      entryOrders.has(transaction.entryOrder)
    ) {
      return false;
    }

    entryOrders.add(transaction.entryOrder);
  }

  return [...entryOrders].every(
    (entryOrder) => entryOrder < value.nextEntryOrder,
  );
}

function loadSavedTransactions() {
  const serializedState = window.localStorage.getItem(STORAGE_KEY);
  if (serializedState === null) {
    return;
  }

  let savedState;
  try {
    savedState = JSON.parse(serializedState);
  } catch {
    throw new Error("Saved transactions are not valid JSON.");
  }

  if (!isValidSavedState(savedState)) {
    throw new Error("Saved transactions have an unsupported or invalid format.");
  }

  transactions.push(...savedState.transactions);
  nextEntryOrder = savedState.nextEntryOrder;
}

function persistTransactions() {
  if (!storageWritable) {
    return;
  }

  const savedState = {
    version: 1,
    nextEntryOrder,
    transactions,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    storageStatus.textContent = "Transactions saved in this browser only.";
  } catch (error) {
    storageStatus.textContent =
      "Could not save transactions in this browser. Changes will last only until this page is closed.";
    console.error("Could not save transactions to browser storage.", error);
  }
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

function showValidationError(message, invalidInput, errorElement) {
  errorElement.textContent = message;
  errorElement.hidden = false;
  invalidInput.setAttribute("aria-invalid", "true");
  invalidInput.focus();
}

function clearValidationError(inputs, errorElement) {
  errorElement.textContent = "";
  errorElement.hidden = true;

  for (const input of inputs.values()) {
    input.removeAttribute("aria-invalid");
  }
}

function validateTransactionValues(name, category, amountText) {
  if (!name) {
    return { field: "name", message: "Enter a transaction name." };
  }

  if (!CATEGORIES.some((item) => item.name === category)) {
    return {
      field: "category",
      message: "Choose Income, Investment, or Expense.",
    };
  }

  const amount = Number(amountText);
  if (!amountText || !Number.isFinite(amount) || amount <= 0) {
    return {
      field: "amount",
      message: "Enter an amount greater than zero.",
    };
  }

  return null;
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

function createTransactionAction(action, transaction) {
  const button = document.createElement("button");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const paths =
    action === "edit"
      ? ["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"]
      : [
          "M3 6h18",
          "M8 6V4h8v2",
          "M19 6l-1 14H6L5 6",
          "M10 11v5",
          "M14 11v5",
        ];

  button.type = "button";
  button.className = `transaction-card__action transaction-card__action--${action}`;
  button.dataset.transactionAction = action;
  button.dataset.entryOrder = String(transaction.entryOrder);
  button.setAttribute(
    "aria-label",
    `${action === "edit" ? "Edit" : "Remove"} transaction: ${transaction.name}`,
  );
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "1.8");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  for (const pathData of paths) {
    const path = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path",
    );
    path.setAttribute("d", pathData);
    icon.append(path);
  }

  button.append(icon);
  return button;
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
    const actions = document.createElement("div");

    item.className = `transaction-card transaction-card--${category.className}`;
    details.className = "transaction-card__details";
    actions.className = "transaction-card__actions";
    name.className = "transaction-card__name";
    name.textContent = transaction.name;
    categoryLabel.className = `category-label category-label--${category.className}`;
    categoryDot.className = "category-dot";
    categoryDot.setAttribute("aria-hidden", "true");
    categoryLabel.append(categoryDot, document.createTextNode(category.name));
    amount.className = "transaction-card__amount";
    amount.textContent = formatAmount(transaction.amount);
    actions.append(
      createTransactionAction("edit", transaction),
      createTransactionAction("remove", transaction),
    );
    details.append(name, categoryLabel);
    item.append(details, amount, actions);
    transactionList.append(item);
  }
}

function openTransactionEditor(transaction, trigger) {
  editingEntryOrder = transaction.entryOrder;
  editTrigger = trigger;
  editNameInput.value = transaction.name;
  editCategoryInput.value = transaction.category;
  editAmountInput.value = String(transaction.amount);
  clearValidationError(editInputs, editFormError);
  editDialog.showModal();
  editNameInput.focus();
}

function handleEditTransactionSubmit(event) {
  event.preventDefault();
  clearValidationError(editInputs, editFormError);

  const name = editNameInput.value.trim();
  const category = editCategoryInput.value;
  const amountText = editAmountInput.value.trim();
  const validationError = validateTransactionValues(
    name,
    category,
    amountText,
  );

  if (validationError) {
    showValidationError(
      validationError.message,
      editInputs.get(validationError.field),
      editFormError,
    );
    return;
  }

  const entryOrder = editingEntryOrder;
  const transaction = transactions.find(
    (item) => item.entryOrder === entryOrder,
  );
  if (!transaction) {
    throw new Error(`Transaction ${entryOrder} is no longer available to edit.`);
  }

  transaction.name = name;
  transaction.category = category;
  transaction.amount = Number(amountText);
  transaction.decimalPlaces = getDecimalPlaces(amountText);
  persistTransactions();
  editingEntryOrder = null;
  editTrigger = null;
  editDialog.close();
  renderTransactions();
  updateTotalsAndChart();

  const updatedEditButton = transactionList.querySelector(
    `button[data-transaction-action="edit"][data-entry-order="${entryOrder}"]`,
  );
  if (!updatedEditButton) {
    throw new Error(`Could not restore focus to transaction ${entryOrder}.`);
  }
  updatedEditButton.focus();
}

function handleTransactionRemoval(transaction) {
  const shouldRemove = window.confirm(
    `Remove transaction "${transaction.name}"?`,
  );
  if (!shouldRemove) {
    return;
  }

  const transactionIndex = transactions.findIndex(
    (item) => item.entryOrder === transaction.entryOrder,
  );
  if (transactionIndex === -1) {
    throw new Error(
      `Transaction ${transaction.entryOrder} is no longer available to remove.`,
    );
  }

  transactions.splice(transactionIndex, 1);
  persistTransactions();
  renderTransactions();
  updateTotalsAndChart();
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

function formatCategoryPercentage(category, categoryTotal, incomeTotal) {
  if (incomeTotal === 0) {
    return "—";
  }

  const percentage =
    category === "Income" ? 100 : (categoryTotal / incomeTotal) * 100;
  return `${percentageFormatter.format(percentage)}%`;
}

function updateTotalsAndChart() {
  const totals = getCategoryTotals();
  const incomeTotal = totals.get("Income");

  for (const category of CATEGORIES) {
    const categoryTotal = totals.get(category.name);
    const percentage = formatCategoryPercentage(
      category.name,
      categoryTotal,
      incomeTotal,
    );
    const totalElement = totalElements.get(category.name);
    totalElement.amount.textContent = formatAmount(categoryTotal);
    totalElement.percentage.textContent = `(${percentage})`;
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

function setActivityExpanded(isExpanded) {
  activityContent.hidden = !isExpanded;
  activityToggle.setAttribute("aria-expanded", String(isExpanded));
  activityToggle.setAttribute(
    "aria-label",
    `${isExpanded ? "Collapse" : "Expand"} activity`,
  );
}

function synchronizeActivityViewport() {
  const isMobilePortrait = mobilePortraitQuery.matches;
  activityToggle.hidden = !isMobilePortrait;

  if (!isMobilePortrait) {
    setActivityExpanded(true);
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
  clearValidationError(transactionInputs, formError);

  const name = nameInput.value.trim();
  const category = categoryInput.value;
  const amountText = amountInput.value.trim();
  const validationError = validateTransactionValues(name, category, amountText);

  if (validationError) {
    showValidationError(
      validationError.message,
      transactionInputs.get(validationError.field),
      formError,
    );
    return;
  }

  transactions.push({
    name,
    category,
    amount: Number(amountText),
    decimalPlaces: getDecimalPlaces(amountText),
    entryOrder: nextEntryOrder,
  });
  nextEntryOrder += 1;
  persistTransactions();

  renderTransactions();
  updateTotalsAndChart();
  transactionForm.reset();
  nameInput.focus();
}

for (const [inputs, errorElement] of [
  [transactionInputs, formError],
  [editInputs, editFormError],
]) {
  for (const input of inputs.values()) {
    input.addEventListener("input", () =>
      clearValidationError(inputs, errorElement),
    );
    input.addEventListener("change", () =>
      clearValidationError(inputs, errorElement),
    );
  }
}

transactionForm.addEventListener("submit", handleTransactionSubmit);
editForm.addEventListener("submit", handleEditTransactionSubmit);
activityToggle.addEventListener("click", () => {
  const isExpanded = activityToggle.getAttribute("aria-expanded") === "true";
  setActivityExpanded(!isExpanded);
});
mobilePortraitQuery.addEventListener("change", synchronizeActivityViewport);
synchronizeActivityViewport();
try {
  loadSavedTransactions();
} catch (error) {
  storageWritable = false;
  storageStatus.textContent =
    "Could not load saved transactions. Existing browser data was left untouched, and changes in this tab will not be saved.";
  console.error("Could not load transactions from browser storage.", error);
}
document
  .getElementById("cancel-transaction-edit")
  .addEventListener("click", () => editDialog.close());
editDialog.addEventListener("close", () => {
  if (editTrigger?.isConnected) {
    editTrigger.focus();
  }
  editTrigger = null;
  editingEntryOrder = null;
});
transactionList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest("button[data-transaction-action]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const entryOrder = Number(button.dataset.entryOrder);
  const transaction = transactions.find(
    (item) => item.entryOrder === entryOrder,
  );
  if (!Number.isInteger(entryOrder) || !transaction) {
    throw new Error("Could not find the selected transaction.");
  }

  if (button.dataset.transactionAction === "edit") {
    openTransactionEditor(transaction, button);
  } else if (button.dataset.transactionAction === "remove") {
    handleTransactionRemoval(transaction);
  } else {
    throw new Error(
      `Unknown transaction action: ${button.dataset.transactionAction}.`,
    );
  }
});
initializeGenerationDate();
initializeChart();
renderTransactions();
updateTotalsAndChart();
