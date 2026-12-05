# Feature Specification: Mobile Transaction and Category Improvements

**Feature Branch**: `003-transaction-mobile-polish`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "In all transactions mobile portrait view I saw edit and delete button pushed below sometime it’s on top right based on length of amount and description to maintain consistency keep it below and align amount to top right this is only for mobile portrait view. In category totals section near the amount in bracket can you show the percentage. Eg. keep salary as 100% and calculate others based on spends. Since we have added lot of expenses keep expenses as default option in category dropdown. While capture screen shot in mobile your activity fills some space can you give collapse and expand icon for your activity on mobile portrait view."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Keep transaction cards consistent on portrait phones (Priority: P1)

A user reviewing all transactions on a mobile phone in portrait orientation
sees each amount at the top right of its card and the edit and remove actions
in a consistent row below the transaction details, regardless of the length
of the name or amount.

**Why this priority**: Inconsistent action placement makes transaction cards
harder to scan and use on the narrow screen where space is most constrained.

**Independent Test**: Add transactions with short and long names and amounts,
then view the list at a mobile portrait size. Confirm each card aligns its
amount at the top right and places both actions below its details.

**Acceptance Scenarios**:

1. **Given** transactions with names and amounts of different lengths are
   listed, **When** the user views them on a mobile portrait screen, **Then**
   each amount appears at the top right and each card's edit and remove
   actions appear below its transaction details.
2. **Given** the same transactions, **When** the user views the list on a
   desktop, tablet, or mobile landscape screen, **Then** the existing layout
   remains in effect.

### User Story 2 - Compare category totals with income (Priority: P1)

A user reviewing category totals sees each total's percentage alongside its
amount, with total Income represented as 100% and other category totals
expressed relative to total Income.

**Why this priority**: The ratio makes it easier to understand spending and
investment totals in the context of available income.

**Independent Test**: Add income, investment, and expense transactions with
known totals; confirm the income percentage is 100% and the other percentages
match their category totals divided by total Income.

**Acceptance Scenarios**:

1. **Given** a positive Income total and any category totals, **When** the
   user views category totals, **Then** each amount is followed by its
   percentage in parentheses, Income is 100%, and Investment and Expense
   percentages are calculated relative to total Income.
2. **Given** a category total is zero and Income is positive, **When** the
   totals are displayed, **Then** that category shows 0%.
3. **Given** no Income has been entered, **When** category totals are
   displayed, **Then** percentages that cannot be calculated are shown as
   unavailable rather than as a misleading ratio.
4. **Given** transactions are edited or removed, **When** totals update,
   **Then** the displayed percentages update to match the resulting totals.

### User Story 3 - Start new transactions in the Expense category (Priority: P2)

A user adding a transaction finds Expense already selected in the category
dropdown, reducing the effort needed to record common spending.

**Why this priority**: Expenses are frequent, so making the common selection
the default makes entry faster while keeping other categories available.

**Independent Test**: Open the new-transaction form on initial load and after
adding a transaction. Confirm Expense is selected; confirm the edit form still
loads the category of the transaction being edited.

**Acceptance Scenarios**:

1. **Given** the page has loaded, **When** the user opens the new-transaction
   form, **Then** Expense is selected by default.
2. **Given** a transaction was successfully added, **When** the form resets,
   **Then** Expense remains selected for the next transaction.
3. **Given** a transaction in another category is being edited, **When** its
   editor opens, **Then** that transaction's existing category is selected.

### User Story 4 - Collapse activity on portrait phones (Priority: P2)

A user viewing a mobile portrait screen can collapse the transaction-entry
form to make more room, while keeping the transaction list visible for review.
They can expand the form when they want to add a transaction.

**Why this priority**: The entry form can occupy much of a phone screen, while
keeping the transaction list visible lets users continue reviewing activity.

**Independent Test**: On a mobile portrait screen, collapse the entry form
and confirm its fields and submit button are hidden while the transaction list,
section heading, and expand control remain visible. Expand the form and confirm
its controls return.

**Acceptance Scenarios**:

1. **Given** the page is open on a mobile portrait screen, **When** the user
   activates the collapse control, **Then** the transaction-entry form is
   hidden, the transaction list remains visible, and an accessible expand
   control remains available.
2. **Given** the entry form is collapsed, **When** the user activates the
   expand control, **Then** the entry form is shown and the transaction list
   remains visible.
3. **Given** the page is viewed outside mobile portrait orientation, **When**
   the dashboard is displayed, **Then** the entry form is visible and the
   collapse control is not shown.
4. **Given** the page has just loaded on a mobile portrait screen, **When**
   the user has not collapsed the entry form, **Then** the form is expanded.

### Edge Cases

- Long names and large formatted amounts must not push transaction actions to
  inconsistent positions or cause horizontal overflow on portrait phones.
- Percentages may exceed 100% when a category total exceeds total Income; they
  must not be capped.
- When total Income is zero, a non-Income percentage is mathematically
  unavailable and must be represented consistently as unavailable.
- A nonzero Income total must remain 100%, including when other categories
  have zero totals or exceed Income.
- Collapsing the entry form must not clear, alter, hide, or reorder
  transactions.
- Changing orientation or moving to a wider viewport must not leave the
  transaction-entry form hidden.
- The default Expense selection applies to adding a new transaction, not to
  the category of an existing transaction in its editor.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: On mobile portrait viewports, each transaction card MUST place
  its amount at the top right and its edit and remove actions in a consistent
  row below its transaction details, regardless of transaction name or
  amount length.
- **FR-002**: The portrait-only transaction layout MUST NOT change the
  existing transaction-card layout on desktop, tablet, or mobile landscape
  viewports.
- **FR-003**: The category totals section MUST show each category's amount
  followed by its percentage in parentheses. The percentage MUST be visually
  distinct from the amount while remaining readable.
- **FR-004**: When total Income is positive, the Income percentage MUST be
  100%, and each other category percentage MUST equal that category's total
  divided by total Income, multiplied by 100.
- **FR-005**: When total Income is positive, category percentages MUST be
  rounded consistently to one decimal place, with insignificant trailing
  decimal zeros omitted; values MUST NOT be capped at 100%.
- **FR-006**: When total Income is zero, the percentage display MUST
  communicate that percentages cannot be calculated instead of showing an
  incorrect value.
- **FR-007**: After a transaction is added, edited, or removed, the displayed
  category percentages MUST reflect the resulting category totals.
- **FR-008**: The category selector for a new transaction MUST default to
  Expense on page load and after a successful transaction is added.
- **FR-009**: Editing an existing transaction MUST continue to select that
  transaction's current category when its editor opens.
- **FR-010**: On mobile portrait viewports, the activity section MUST provide
  an accessible control that collapses and expands only the new-transaction
  entry form, including its fields and submit button. The transaction list
  MUST remain visible and usable when the form is collapsed.
- **FR-011**: The entry form MUST start expanded. Its collapse control MUST
  communicate its expanded state and the form it controls to assistive
  technology.
- **FR-012**: Outside mobile portrait viewports, the activity section MUST
  remain visible and its collapse control MUST NOT be shown.
- **FR-013**: If the viewport changes from mobile portrait to a wider or
  landscape view, the entry form MUST be visible.
- **FR-014**: All existing transaction entry, edit, remove, category total,
  chart, net balance, accessibility, responsive, and browser-local storage
  behavior MUST remain intact. Transactions MUST persist in this browser
  across page refreshes and browser restarts, without server sync.

### Key Entities *(include if data involved)*

- **Transaction**: A browser-local record with a name, category, amount,
  decimal precision, and entry order. The selected category on creation
  defaults to Expense; editing continues to reflect the record's actual
  category.
- **Category total and percentage**: The sum of amounts in a category and,
  when total Income is positive, that sum expressed as a percentage of total
  Income.
- **Entry form state**: The visibility state of the new-transaction form
  while the page is in mobile portrait view. It does not affect the visibility
  of the transaction list or change or persist transaction data.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In all tested combinations of short and long transaction names
  and amounts at mobile portrait sizes, amounts remain at the top right and
  both actions remain in the row below transaction details, with no horizontal
  overflow.
- **SC-002**: For all tested positive Income totals, the displayed Income
  percentage is 100% and each other displayed percentage matches its category
  total relative to Income to within 0.1 percentage point; the percentage is
  visually distinguishable from its amount.
- **SC-003**: After adding, editing, or removing a transaction, all displayed
  category percentages match the recalculated totals.
- **SC-004**: In all tested new-transaction form resets, Expense is selected;
  in all tested edit flows, the edited transaction's category is selected.
- **SC-005**: On mobile portrait, users can collapse and expand the activity
  area using a keyboard-accessible, screen-reader-labeled control without
  losing transaction data.
- **SC-006**: On desktop, tablet, and mobile landscape viewports, activity
  content remains visible and the portrait-only collapse control is absent.

## Assumptions

- "Salary as 100%" means the combined Income category total is the baseline
  and is shown as 100%; Investment and Expense percentages are calculated
  relative to that total.
- Percentages use one decimal place when needed, omit unnecessary trailing
  zeros, and may exceed 100%.
- When total Income is zero, percentage values are unavailable and will be
  displayed as an em dash.
- "Expenses" refers to the existing `Expense` category and its existing
  category label.
- Mobile portrait means a viewport at or below the existing 30rem mobile
  breakpoint in portrait orientation.
- The activity section starts expanded, preserves its existing content, and
  resets to expanded when the viewport leaves mobile portrait view.
- The Expense default applies only to the new-transaction form; editing a
  transaction continues to show its actual category.
- Existing application support, category definitions, and validation rules
  remain unchanged. Transactions persist locally in the browser across
  refreshes and restarts but are not backed up or synced to other devices.
