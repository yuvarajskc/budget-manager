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

const LEGACY_STORAGE_KEY = "money-manager.transactions.v1";
const STORAGE_KEY = "money-manager.transactions.v2";
const PERIOD_STORAGE_KEY = "money-manager.selected-period.v1";
let transactions = [];
let nextEntryOrder = 0;
let categoryChart = null;
let storageWritable = true;
let activePeriod = "";
let activeView = "monthly";

const generationDate = document.getElementById("generation-date");
const balanceCard = document.getElementById("net-balance-card");
const balanceAmount = document.getElementById("net-balance-amount");
const balanceStatus = document.getElementById("net-balance-status");
const storageStatus = document.getElementById("storage-status");
const periodInput = document.getElementById("period-input");
const periodView = document.getElementById("period-view");
const periodSelection = document.getElementById("period-toolbar-selection");
const periodControlsToggle = document.getElementById("period-controls-toggle");
const periodError = document.getElementById("period-error");
const periodRequired = document.getElementById("period-required");
const addTransactionButton = document.getElementById("add-transaction-button");
const dataStatus = document.getElementById("data-status");
const clearPageButton = document.getElementById("clear-page");
const clearDataButton = document.getElementById("clear-data");
const exportJsonButton = document.getElementById("export-json");
const importJsonButton = document.getElementById("import-json");
const importFileInput = document.getElementById("import-file");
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

function isValidPeriod(value) {
  if (typeof value !== "string" || !/^\d{6}$/.test(value)) {
    return false;
  }

  const month = Number(value.slice(0, 2));
  const year = Number(value.slice(2));
  return month >= 1 && month <= 12 && year >= 1;
}

function periodToStorageValue(value) {
  return isValidPeriod(value)
    ? `${value.slice(2)}-${value.slice(0, 2)}`
    : null;
}

function getCurrentPeriod() {
  const today = new Date();
  const year = String(today.getFullYear()).padStart(4, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function isValidTransaction(transaction, requirePeriod) {
  return Boolean(
    transaction &&
      typeof transaction.name === "string" &&
      transaction.name.trim() &&
      CATEGORIES.some((category) => category.name === transaction.category) &&
      typeof transaction.amount === "number" &&
      Number.isFinite(transaction.amount) &&
      transaction.amount > 0 &&
      Number.isInteger(transaction.decimalPlaces) &&
      transaction.decimalPlaces >= 0 &&
      transaction.decimalPlaces <= 15 &&
      Number.isInteger(transaction.entryOrder) &&
      transaction.entryOrder >= 0 &&
      (!requirePeriod ||
        (typeof transaction.period === "string" &&
          /^\d{4}-(0[1-9]|1[0-2])$/.test(transaction.period) &&
          Number(transaction.period.slice(0, 4)) >= 1)),
  );
}

function isValidSavedState(value, version, requirePeriod) {
  if (
    !value ||
    typeof value !== "object" ||
    value.version !== version ||
    !Array.isArray(value.transactions) ||
    !Number.isInteger(value.nextEntryOrder) ||
    value.nextEntryOrder < 0
  ) {
    return false;
  }

  const entryOrders = new Set();
  for (const transaction of value.transactions) {
    if (
      !isValidTransaction(transaction, requirePeriod) ||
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

function parseSavedState(serializedState, storageKey) {
  try {
    return JSON.parse(serializedState);
  } catch {
    throw new Error(`Saved transactions in ${storageKey} are not valid JSON.`);
  }
}

function loadSavedTransactions() {
  const serializedState = window.localStorage.getItem(STORAGE_KEY);
  if (serializedState !== null) {
    const savedState = parseSavedState(serializedState, STORAGE_KEY);
    if (!isValidSavedState(savedState, 2, true)) {
      throw new Error(
        "Saved transactions have an unsupported or invalid format.",
      );
    }

    transactions = savedState.transactions;
    nextEntryOrder = savedState.nextEntryOrder;
    return;
  }

  const legacySerializedState = window.localStorage.getItem(LEGACY_STORAGE_KEY);
  if (legacySerializedState === null) {
    return;
  }

  const legacyState = parseSavedState(
    legacySerializedState,
    LEGACY_STORAGE_KEY,
  );
  if (!isValidSavedState(legacyState, 1, false)) {
    throw new Error(
      "Saved transactions have an unsupported or invalid format.",
    );
  }

  const legacyPeriod = getCurrentPeriod();
  const migratedState = {
    version: 2,
    nextEntryOrder: legacyState.nextEntryOrder,
    transactions: legacyState.transactions.map((transaction) => ({
      ...transaction,
      period: legacyPeriod,
    })),
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedState));
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (error) {
    storageStatus.textContent =
      "Transactions were migrated, but the previous saved copy could not be removed.";
    console.error("Could not remove the legacy transaction copy.", error);
  }
  transactions = migratedState.transactions;
  nextEntryOrder = migratedState.nextEntryOrder;
}

function persistTransactions(
  updatedTransactions,
  updatedNextEntryOrder,
  removeLegacyCopy = false,
) {
  if (!storageWritable) {
    dataStatus.textContent =
      "Saved data is not writable in this browser. No saved transactions were changed.";
    return false;
  }

  let previousState;
  if (removeLegacyCopy) {
    try {
      previousState = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      dataStatus.textContent =
        "Could not safely replace saved transactions in this browser.";
      console.error(
        "Could not read the previous saved transaction state.",
        error,
      );
      return false;
    }
  }

  const savedState = {
    version: 2,
    nextEntryOrder: updatedNextEntryOrder,
    transactions: updatedTransactions,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    if (removeLegacyCopy) {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
    storageStatus.textContent = "Transactions saved in this browser only.";
    dataStatus.textContent = "";
    return true;
  } catch (error) {
    let rollbackSucceeded = true;
    if (removeLegacyCopy) {
      try {
        if (previousState === null) {
          window.localStorage.removeItem(STORAGE_KEY);
        } else {
          window.localStorage.setItem(STORAGE_KEY, previousState);
        }
      } catch (rollbackError) {
        rollbackSucceeded = false;
        console.error(
          "Could not restore the previous transaction state.",
          rollbackError,
        );
      }
    }
    storageStatus.textContent = rollbackSucceeded
      ? "Could not save transactions in this browser. " +
        "Existing saved data was preserved."
      : "Could not save or restore the previous transaction data. " +
        "Check browser storage.";
    dataStatus.textContent = rollbackSucceeded
      ? "Could not update saved data. Existing transactions were not changed."
      : "Could not update or restore saved data. " +
        "Check browser storage before continuing.";
    console.error("Could not save transactions to browser storage.", error);
    return false;
  }
}

function persistSelectedPeriod(period) {
  try {
    if (period) {
      window.localStorage.setItem(PERIOD_STORAGE_KEY, period);
    } else {
      window.localStorage.removeItem(PERIOD_STORAGE_KEY);
    }
    return true;
  } catch (error) {
    dataStatus.textContent = "Could not save the selected period in this browser.";
    console.error("Could not save the selected period.", error);
    return false;
  }
}

function loadSelectedPeriod() {
  let savedPeriod;
  try {
    savedPeriod = window.localStorage.getItem(PERIOD_STORAGE_KEY);
  } catch (error) {
    storageWritable = false;
    storageStatus.textContent =
      "Could not load the selected period from this browser.";
    console.error("Could not load the selected period.", error);
    return;
  }

  if (savedPeriod === null) {
    return;
  }

  if (!isValidPeriod(savedPeriod)) {
    periodError.textContent =
      "The saved period is invalid. Enter a valid month and year in MMYYYY format.";
    periodError.hidden = false;
    periodInput.setAttribute("aria-invalid", "true");
    return;
  }

  activePeriod = savedPeriod;
  periodInput.value = savedPeriod;
}

function updatePeriodControls() {
  addTransactionButton.disabled =
    !activePeriod || periodInput.value !== activePeriod || !storageWritable;
  periodRequired.hidden = Boolean(activePeriod);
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

  return getVisibleTransactions().sort((first, second) => {
    const categoryDifference =
      categoryOrder.get(first.category) - categoryOrder.get(second.category);

    return categoryDifference || first.entryOrder - second.entryOrder;
  });
}

function getVisibleTransactions() {
  if (!activePeriod) {
    return [];
  }

  const selectedStoragePeriod = periodToStorageValue(activePeriod);
  const selectedYear = selectedStoragePeriod.slice(0, 4);
  return transactions.filter((transaction) =>
    activeView === "yearly"
      ? transaction.period.slice(0, 4) === selectedYear
      : transaction.period === selectedStoragePeriod,
  );
}

function formatTransactionPeriod(period) {
  const [year, month] = period.split("-");
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    year: "numeric",
  }).format(new Date(Number(year), Number(month) - 1, 1));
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
  listEmpty.textContent = !activePeriod
    ? "Select a month and year to see transactions."
    : activeView === "yearly"
      ? "No transactions for this year yet."
      : "No transactions for this month yet.";

  for (const transaction of sortedTransactions) {
    const category = CATEGORIES.find(
      (item) => item.name === transaction.category,
    );
    const item = document.createElement("li");
    const details = document.createElement("div");
    const name = document.createElement("span");
    const categoryLabel = document.createElement("span");
    const categoryDot = document.createElement("span");
    const periodLabel = document.createElement("span");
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
    if (activeView === "yearly") {
      periodLabel.className = "transaction-card__period";
      periodLabel.textContent = formatTransactionPeriod(transaction.period);
    }
    amount.className = "transaction-card__amount";
    amount.textContent = formatAmount(transaction.amount);
    actions.append(
      createTransactionAction("edit", transaction),
      createTransactionAction("remove", transaction),
    );
    details.append(name, categoryLabel);
    if (activeView === "yearly") {
      details.append(periodLabel);
    }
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

  const updatedTransaction = {
    ...transaction,
    name,
    category,
    amount: Number(amountText),
    decimalPlaces: getDecimalPlaces(amountText),
  };
  const updatedTransactions = transactions.map((item) =>
    item.entryOrder === entryOrder ? updatedTransaction : item,
  );
  if (!persistTransactions(updatedTransactions, nextEntryOrder)) {
    return;
  }
  transactions = updatedTransactions;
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

  const updatedTransactions = transactions.filter(
    (item) => item.entryOrder !== transaction.entryOrder,
  );
  if (!persistTransactions(updatedTransactions, nextEntryOrder)) {
    return;
  }
  transactions = updatedTransactions;
  renderTransactions();
  updateTotalsAndChart();
}

function getCategoryTotals(visibleTransactions) {
  const totals = new Map(CATEGORIES.map((category) => [category.name, 0]));
  const decimalPlaces = visibleTransactions.reduce(
    (maximum, transaction) =>
      Math.max(maximum, transaction.decimalPlaces),
    0,
  );

  for (const transaction of visibleTransactions) {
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

function updateNetBalance(totals, visibleTransactions) {
  const income = totals.get("Income");
  const investments = totals.get("Investment");
  const expenses = totals.get("Expense");
  const decimalPlaces = visibleTransactions.reduce(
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
  const visibleTransactions = getVisibleTransactions();
  const totals = getCategoryTotals(visibleTransactions);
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

  updateNetBalance(totals, visibleTransactions);

  const hasTransactions = visibleTransactions.length > 0;
  chartEmpty.hidden = hasTransactions;
  chartEmpty.textContent = !activePeriod
    ? "Select a month and year to see your category breakdown."
    : activeView === "yearly"
      ? "No transactions for this year yet."
      : "No transactions for this month yet.";

  if (categoryChart) {
    categoryChart.data.datasets[0].data = CATEGORIES.map((category) =>
      totals.get(category.name),
    );
    categoryChart.update("none");
  }
}

function setActivityExpanded(isExpanded) {
  transactionForm.hidden = !isExpanded;
  activityToggle.setAttribute("aria-expanded", String(isExpanded));
  activityToggle.setAttribute(
    "aria-label",
    `${isExpanded ? "Collapse" : "Expand"} transaction entry form`,
  );
  activityToggle.title = isExpanded
    ? "Collapse transaction entry form"
    : "Expand transaction entry form";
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

  if (!activePeriod) {
    showPeriodError(
      "Select a valid month and year before adding a transaction.",
    );
    periodInput.focus();
    return;
  }

  if (!storageWritable) {
    dataStatus.textContent =
      "Transactions cannot be saved until browser storage is available.";
    return;
  }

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

  const updatedTransactions = [
    ...transactions,
    {
      name,
      category,
      amount: Number(amountText),
      decimalPlaces: getDecimalPlaces(amountText),
      entryOrder: nextEntryOrder,
      period: periodToStorageValue(activePeriod),
    },
  ];
  const updatedNextEntryOrder = nextEntryOrder + 1;
  if (!persistTransactions(updatedTransactions, updatedNextEntryOrder)) {
    return;
  }
  transactions = updatedTransactions;
  nextEntryOrder = updatedNextEntryOrder;

  renderTransactions();
  updateTotalsAndChart();
  transactionForm.reset();
  categoryInput.value = "Expense";
  nameInput.focus();
}

function showPeriodError(message) {
  periodError.textContent = message;
  periodError.hidden = false;
  periodInput.setAttribute("aria-invalid", "true");
}

function clearPeriodError() {
  periodError.textContent = "";
  periodError.hidden = true;
  periodInput.removeAttribute("aria-invalid");
}

function applyPeriodSelection() {
  const enteredPeriod = periodInput.value.trim();
  if (!isValidPeriod(enteredPeriod)) {
    showPeriodError("Enter a valid month and year using the MMYYYY format.");
    updatePeriodControls();
    periodInput.focus();
    return;
  }

  if (enteredPeriod === activePeriod) {
    clearPeriodError();
    updatePeriodControls();
    return;
  }

  const hasDraft =
    nameInput.value.trim() ||
    amountInput.value.trim() ||
    categoryInput.value !== "Expense";
  if (
    activePeriod &&
    hasDraft &&
    !window.confirm(
      "Changing the month will discard the unsaved transaction. Continue?",
    )
  ) {
    periodInput.value = activePeriod;
    clearPeriodError();
    updatePeriodControls();
    return;
  }

  if (!persistSelectedPeriod(enteredPeriod)) {
    return;
  }

  if (activePeriod && hasDraft) {
    transactionForm.reset();
    categoryInput.value = "Expense";
    clearValidationError(transactionInputs, formError);
  }
  activePeriod = enteredPeriod;
  periodInput.value = enteredPeriod;
  clearPeriodError();
  dataStatus.textContent = "";
  updatePeriodControls();
  renderTransactions();
  updateTotalsAndChart();
}

function clearCurrentPage() {
  if (!persistSelectedPeriod("")) {
    return;
  }

  activePeriod = "";
  activeView = "monthly";
  periodInput.value = "";
  periodView.value = "monthly";
  setActivityExpanded(true);
  transactionForm.reset();
  categoryInput.value = "Expense";
  editDialog.close();
  editNameInput.value = "";
  editCategoryInput.value = "Expense";
  editAmountInput.value = "";
  clearValidationError(editInputs, editFormError);
  clearPeriodError();
  clearValidationError(transactionInputs, formError);
  dataStatus.textContent =
    "Page cleared. Your saved transactions have not been deleted.";
  updatePeriodControls();
  renderTransactions();
  updateTotalsAndChart();
}

function clearSavedData() {
  const confirmed = window.confirm(
    "Permanently delete all saved transactions from every month and year?",
  );
  if (!confirmed) {
    dataStatus.textContent = "Saved transactions were not changed.";
    return;
  }

  if (!persistTransactions([], 0, true)) {
    return;
  }

  transactions = [];
  nextEntryOrder = 0;
  dataStatus.textContent = "All saved transactions have been cleared.";
  renderTransactions();
  updateTotalsAndChart();
}

function exportSavedTransactions() {
  let downloadUrl;
  let deferRevoke = false;
  try {
    const backup = {
      version: 1,
      nextEntryOrder,
      transactions,
    };
    const file = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    downloadUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = "money-manager-transactions.json";
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    deferRevoke = true;
    dataStatus.textContent =
      `Exported ${transactions.length} saved transaction(s) as JSON.`;
  } catch (error) {
    dataStatus.textContent = "Could not export saved transactions as JSON.";
    console.error("Could not export saved transactions.", error);
  } finally {
    if (downloadUrl) {
      if (deferRevoke) {
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      } else {
        URL.revokeObjectURL(downloadUrl);
      }
    }
  }
}

async function importSavedTransactions() {
  const file = importFileInput.files?.[0];
  if (!file) {
    return;
  }

  let importedState;
  try {
    importedState = JSON.parse(await file.text());
  } catch (error) {
    dataStatus.textContent = "The selected file is not valid JSON.";
    console.error("Could not parse the selected transaction backup.", error);
    importFileInput.value = "";
    return;
  }

  if (!isValidSavedState(importedState, 1, true)) {
    dataStatus.textContent =
      "The JSON file is not a valid transaction backup. No saved data was changed.";
    importFileInput.value = "";
    return;
  }

  const hasDraft =
    nameInput.value.trim() ||
    amountInput.value.trim() ||
    categoryInput.value !== "Expense";
  const confirmed = window.confirm(
    `Import ${importedState.transactions.length} transaction(s) and ` +
      "replace all currently saved data?" +
      (hasDraft ? " The unsaved transaction draft will also be cleared." : ""),
  );
  if (!confirmed) {
    dataStatus.textContent =
      "Import canceled. Saved transactions were not changed.";
    importFileInput.value = "";
    return;
  }

  if (
    !persistTransactions(
      importedState.transactions,
      importedState.nextEntryOrder,
      true,
    )
  ) {
    importFileInput.value = "";
    return;
  }

  transactions = importedState.transactions;
  nextEntryOrder = importedState.nextEntryOrder;
  if (hasDraft) {
    transactionForm.reset();
    categoryInput.value = "Expense";
    clearValidationError(transactionInputs, formError);
  }
  let selectedPeriodSaved = true;
  if (transactions.length > 0) {
    const latestPeriod = transactions.reduce(
      (latest, transaction) =>
        transaction.period > latest ? transaction.period : latest,
      "",
    );
    const [year, month] = latestPeriod.split("-");
    activePeriod = `${month}${year}`;
    periodInput.value = activePeriod;
    activeView = "yearly";
    periodView.value = activeView;
    clearPeriodError();
    updatePeriodControls();
    selectedPeriodSaved = persistSelectedPeriod(activePeriod);
  }
  dataStatus.textContent = selectedPeriodSaved
    ? `Imported ${transactions.length} transaction(s).`
    : `Imported ${transactions.length} transaction(s), but could not save the ` +
      "selected period. The imported transactions are visible for this session.";
  importFileInput.value = "";
  renderTransactions();
  updateTotalsAndChart();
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
periodInput.addEventListener("input", () => {
  updatePeriodControls();
  if (periodInput.value.length === 6) {
    applyPeriodSelection();
    return;
  }

  clearPeriodError();
  updatePeriodControls();
});
periodInput.addEventListener("change", () => {
  if (periodInput.value && periodInput.value.length !== 6) {
    showPeriodError("Enter exactly six digits in MMYYYY format.");
  } else if (!periodInput.value && activePeriod) {
    periodInput.value = activePeriod;
    showPeriodError("Use Clear Page to clear the selected period.");
  }
  updatePeriodControls();
});
periodInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyPeriodSelection();
  }
});
periodView.addEventListener("change", () => {
  activeView = periodView.value;
  renderTransactions();
  updateTotalsAndChart();
});
periodControlsToggle.addEventListener("click", () => {
  const isExpanded =
    periodControlsToggle.getAttribute("aria-expanded") === "true";
  const shouldExpand = !isExpanded;
  const actionName = shouldExpand
    ? "Hide period controls"
    : "Show period controls";
  periodSelection.hidden = !shouldExpand;
  periodControlsToggle.setAttribute("aria-expanded", String(shouldExpand));
  periodControlsToggle.setAttribute("aria-label", actionName);
  periodControlsToggle.title = actionName;
});
clearPageButton.addEventListener("click", clearCurrentPage);
clearDataButton.addEventListener("click", clearSavedData);
exportJsonButton.addEventListener("click", exportSavedTransactions);
importJsonButton.addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", () => {
  void importSavedTransactions();
});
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
    "Could not load or migrate saved transactions. " +
    "Existing browser data was left untouched.";
  console.error("Could not load transactions from browser storage.", error);
}
if (storageWritable) {
  loadSelectedPeriod();
}
updatePeriodControls();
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
