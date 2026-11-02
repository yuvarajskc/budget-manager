# Feature Specification: Budget and Expense Viewer

**Feature Branch**: `001-budget-expense-viewer`

**Created**: 2026-10-11

**Status**: Draft

**Input**: User description: "Create a local budget and expense viewer where users enter a transaction name, choose Income, Investment, or Expense, and enter a decimal-capable amount. Display all transactions grouped in a fixed category order with category-specific visual anchors, and show an instantly updating pie chart of category totals. Incremental requirements: display a real-time net balance calculated as income total minus investment total minus expense total, with green styling for zero or positive and red styling for negative values; display the current date of generation at the very top of the page."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record a transaction (Priority: P1)

A user enters a transaction name, selects one of the three supported categories,
enters an amount, and adds it to the transaction list.

**Why this priority**: Recording transactions is the core task and provides
immediate value on its own.

**Independent Test**: Add a valid transaction and confirm its name, category,
and amount appear in the list.

**Acceptance Scenarios**:

1. **Given** the viewer is open, **When** the user enters a non-empty name,
   chooses a category, enters an amount greater than zero, and activates "Add
   Transaction", **Then** the transaction appears in the list with its entered
   details.
2. **Given** the user enters a decimal amount, **When** they add the
   transaction, **Then** the displayed amount retains the entered numeric value.
3. **Given** required details are missing or the amount is not greater than
   zero, **When** the user tries to add the transaction, **Then** the viewer
   explains the invalid input and does not add a transaction.

---

### User Story 2 - Review categorized transactions (Priority: P2)

A user reviews all entered transactions in a predictable category order and
distinguishes each category through a consistent visual anchor.

**Why this priority**: Grouped ordering and clear category identity make the
transaction list easy to scan and reduce misreading.

**Independent Test**: Add transactions in mixed category order and verify the
list groups them in the required order with the matching category labels and
colors.

**Acceptance Scenarios**:

1. **Given** transactions exist in multiple categories, **When** the list is
   displayed, **Then** all Income transactions appear first, followed by all
   Investment transactions, then all Expense transactions.
2. **Given** multiple transactions belong to the same category, **When** the
   list is displayed, **Then** they retain the order in which they were added.
3. **Given** any transaction is displayed, **When** the user reads its
   category, **Then** Income has a green visual anchor, Investment has a blue
   visual anchor, and Expense has a red visual anchor, with category text
   available so color is not the only indicator.
4. **Given** no transactions have been entered, **When** the user views the
   list, **Then** a clear empty state is displayed.

---

### User Story 3 - Review category totals (Priority: P3)

A user views an at-a-glance pie chart representing the sum of amounts in each
category and can understand the chart's values without relying on color alone.

**Why this priority**: Category totals help users understand the overall
distribution of the transactions they have entered.

**Independent Test**: Add known amounts across the categories and verify the
pie chart and its textual equivalent show the correct sums and matching
category colors.

**Acceptance Scenarios**:

1. **Given** transactions have been added, **When** any transaction is added,
   **Then** the pie chart and its textual equivalent update immediately to
   show the total for each category.
2. **Given** category totals are displayed, **When** the user compares the
   categories, **Then** Income is green, Investment is blue, and Expense is
   red in the chart.
3. **Given** no transactions have been added, **When** the user views the
   chart area, **Then** a clear empty or zero-data state is shown without
   suggesting that transactions exist.

---

### User Story 4 - Review net balance (Priority: P2)

A user sees a net balance summary that updates with the transaction totals and
clearly distinguishes a non-negative balance from a negative one.

**Why this priority**: The balance makes the combined impact of income,
investments, and expenses immediately understandable.

**Independent Test**: Add transactions with known category totals and verify
the displayed balance equals Income minus Investment minus Expense, changes
after each valid addition, and uses the required status wording and color for
negative, zero, and positive results.

**Acceptance Scenarios**:

1. **Given** transactions have been added, **When** any valid transaction is
   added, **Then** the net balance updates to Total Income - Total Investments
   - Total Expenses within one second.
2. **Given** the net balance is positive or zero, **When** it is displayed,
   **Then** its value is green and its text communicates a positive or
   balanced state without relying on color alone.
3. **Given** the net balance is negative, **When** it is displayed, **Then**
   its value is red and its text communicates a negative state without
   relying on color alone.
4. **Given** no transactions have been entered, **When** the user views the
   summary, **Then** the net balance is zero and shown as balanced.

---

### User Story 5 - See the generation date (Priority: P2)

A user sees the page's generation date at the very top, so they can tell which
date the current view represents.

**Why this priority**: A visible date provides immediate temporal context for
the current page session.

**Independent Test**: Load or reload the page and verify the topmost date
matches the current local calendar date in a clear, consistent format.

**Acceptance Scenarios**:

1. **Given** the page is loaded, **When** its topmost content is displayed,
   **Then** the current local date is shown in a clear year-month-day format.
2. **Given** the page is reloaded on a different local calendar date,
   **When** it is displayed, **Then** the date reflects the date at the time
   of the new page load.

### Edge Cases

- Blank names, names made only of whitespace, missing categories, and amounts
  that are blank, non-numeric, zero, or negative MUST be rejected with an
  understandable explanation.
- A valid decimal amount MUST contribute its entered value to the correct
  category total.
- A category with no transactions MUST remain identifiable with a zero total
  in the textual summary.
- Adding several transactions to the same category MUST preserve their entry
  order within that category, even when transactions from other categories
  were entered between them.
- An unsuccessful add attempt MUST NOT change the transaction list or any
  category total.
- A net balance of exactly zero MUST use the non-negative green presentation
  and balanced status wording.
- A negative net balance MUST include a visible minus sign and negative status
  wording in addition to red styling.
- The generation date MUST use the user's current local calendar date, avoiding
  a date that differs because of UTC conversion near midnight.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The viewer MUST provide a free-text transaction name input, a
  category selector with exactly three options (Income, Investment, Expense),
  an amount input that accepts decimal values, and a prominent "Add
  Transaction" action.
- **FR-002**: The viewer MUST add a transaction only when its name is
  non-empty, its category is one of the three supported categories, and its
  amount is a valid number greater than zero.
- **FR-003**: When input is invalid, the viewer MUST explain the issue to the
  user and MUST NOT add a transaction.
- **FR-004**: The viewer MUST display all entered transactions, including
  their name, category, and amount.
- **FR-005**: The transaction list MUST group categories in this exact order:
  Income, Investment, Expense. Transactions within each category MUST retain
  their order of entry.
- **FR-006**: The viewer MUST use a green visual anchor for Income, a blue
  visual anchor for Investment, and a red visual anchor for Expense. Category
  identity MUST also be available as text and not depend on color alone.
- **FR-007**: The viewer MUST present a pie chart of the summed amounts for
  Income, Investment, and Expense, using matching green, blue, and red colors.
- **FR-008**: The chart and its textual equivalent MUST update as soon as a
  valid transaction is added.
- **FR-009**: The chart MUST have a textual equivalent that communicates the
  category totals, and the viewer MUST provide an understandable empty state
  when no transactions have been entered.
- **FR-010**: Transactions MUST remain available while the viewer page is
  open and MUST be cleared when the page is refreshed or reopened.
- **FR-011**: The viewer MUST remain usable with keyboard input and assistive
  technology, provide visible keyboard focus, and adapt to mobile and desktop
  screen sizes.
- **FR-012**: The viewer MUST display a Net Balance summary calculated as
  Total Income - Total Investments - Total Expenses.
- **FR-013**: The Net Balance summary MUST update within one second whenever a
  valid transaction is added. It MUST use green styling and visible positive
  or balanced status wording when its value is greater than or equal to zero,
  and red styling and visible negative status wording when its value is less
  than zero. Its meaning MUST NOT depend on color alone.
- **FR-014**: The viewer MUST display the current local calendar date of
  generation at the very top of the page, using a clear, consistent date
  format.
- **FR-015**: The date of generation MUST reflect the current date when the
  page loads or reloads.

### Key Entities *(include if data involved)*

- **Transaction**: An entered record consisting of a non-empty name, one
  supported category, a positive numeric amount, and its order of entry.
- **Category total**: The sum of the amounts of all transactions in one
  supported category; the three totals drive the chart and its textual
  equivalent.
- **Net balance**: The derived amount equal to the Income category total minus
  the Investment category total minus the Expense category total, accompanied
  by a textual balance state.
- **Generation date**: The current local calendar date displayed for the
  current page load.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can add a valid transaction and see it in the list in
  under 10 seconds in usability testing.
- **SC-002**: In every tested transaction set, 100% of transactions appear in
  the required category order, while order within each category matches entry
  order.
- **SC-003**: For every tested set of transactions, each displayed category
  total equals the sum of its transaction amounts, and the chart and textual
  totals agree.
- **SC-004**: After each valid addition, the list, chart, and textual totals
  reflect the new transaction within one second.
- **SC-005**: All primary input and add flows are operable by keyboard, and
  category identity remains understandable without color perception.
- **SC-006**: At mobile and desktop viewport sizes, users can complete the
  primary transaction flow without horizontal scrolling.
- **SC-007**: For every tested transaction set, the displayed net balance
  equals Income total minus Investment total minus Expense total, including
  when the result is zero or negative.
- **SC-008**: After every valid transaction, the balance value and its
  positive, balanced, or negative text state update within one second and
  remain understandable without color perception.
- **SC-009**: On every page load, the topmost displayed date matches the
  user's current local calendar date.

## Assumptions

- Amounts represent positive values; zero, negative, blank, and non-numeric
  values are rejected.
- A name containing only whitespace is treated as empty.
- Transactions remain in the order entered within each category and are not
  edited, deleted, imported, or exported in this feature.
- All category amounts use one consistent currency presentation; currency
  selection and conversion are outside this feature.
- Data is held only for the current page session; refreshing or reopening the
  page clears it.
- When one or more categories have no transactions, their totals are zero and
  remain identifiable in the textual summary.
- The generation date uses the user's local calendar date and remains fixed
  during that page session; reloading the page recalculates it.
- A net balance at zero is treated as non-negative, styled green, and
  described as balanced; negative values are styled red and described as
  negative.
