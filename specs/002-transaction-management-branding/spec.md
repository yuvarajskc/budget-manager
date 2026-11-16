# Feature Specification: Transaction Management and Branding

**Feature Branch**: `002-transaction-management-branding`

**Created**: 2026-11-16

**Status**: Draft

**Input**: User description: "In all transactions give icon to edit or remove. If clicking edit user can edit three fields. The name seems not appropriate; it looks like a money manager. Give a correct title instead of Budget Viewer."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Edit a transaction (Priority: P1)

A user can edit an existing transaction's name, category, and amount so a
mistake or change can be corrected without entering a duplicate transaction.

**Why this priority**: Correcting transaction details is the primary
transaction-management need.

**Independent Test**: Add a transaction, open its edit action, change each of
its three fields, save, and verify the updated values appear and related
summaries reflect the changes.

**Acceptance Scenarios**:

1. **Given** a transaction is displayed, **When** the user activates its edit
   icon, **Then** an editor opens with the current name, category, and amount
   available to change.
2. **Given** the editor is open, **When** the user saves a valid name,
   supported category, and positive amount, **Then** that transaction is
   updated without creating an additional transaction.
3. **Given** the user changes a transaction's category, **When** the change is
   saved, **Then** it appears in the correct category group and the category
   totals, chart, and net balance reflect the change.
4. **Given** the user enters an invalid name or amount, **When** they try to
   save, **Then** the viewer explains the problem and leaves the transaction
   and its summaries unchanged.
5. **Given** the editor is open, **When** the user cancels, **Then** the
   original transaction remains unchanged.

---

### User Story 2 - Remove a transaction (Priority: P2)

A user can remove any displayed transaction and see the resulting totals
updated.

**Why this priority**: Removing an accidental or no-longer-needed entry keeps
the current-session budget accurate.

**Independent Test**: Add transactions in each category, remove one, and
verify that only the chosen transaction is removed and all affected summaries
are recalculated.

**Acceptance Scenarios**:

1. **Given** a transaction is displayed, **When** the user activates its
   remove icon, **Then** the viewer asks the user to confirm removal.
2. **Given** the removal confirmation is open, **When** the user confirms,
   **Then** only the selected transaction is removed and the list, category
   totals, chart, and net balance update.
3. **Given** the removal confirmation is open, **When** the user cancels,
   **Then** the transaction and all summaries remain unchanged.
4. **Given** the last transaction is removed, **When** the list and summaries
   update, **Then** the empty state is shown and all category totals and the
   net balance are zero.

---

### User Story 3 - Recognize the app by its title (Priority: P3)

A user sees a clear, accurate product name that reflects the app's money
management purpose rather than its existing generic budget title.

**Why this priority**: A fitting name makes the purpose of the app clear.

**Independent Test**: Open the app and verify its visible main title and
browser/page title both identify it as "Money Manager."

**Acceptance Scenarios**:

1. **Given** the app is open, **When** the user views its main heading, **Then**
   it says "Money Manager" instead of the existing budget-related title.
2. **Given** the app is open, **When** the user views the browser/page title,
   **Then** it identifies the app as "Money Manager."

### Edge Cases

- Each transaction's edit and remove actions MUST remain associated with the
  correct transaction after category grouping or after another transaction is
  edited or removed.
- Names that are blank or contain only whitespace, unsupported categories,
  and amounts that are blank, non-numeric, zero, or negative MUST be rejected
  during editing.
- An invalid edit or canceled edit MUST NOT change the transaction list or any
  summary.
- Canceling a removal MUST NOT change the transaction list or any summary.
- Removing a transaction from a category MUST update that category's total,
  including to zero when it no longer has transactions.
- If all transactions are removed, the existing empty-list and zero-summary
  behavior MUST be restored.
- Edit and remove actions MUST have accessible names and be usable with a
  keyboard; their purpose MUST NOT depend on recognizing an icon alone.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The viewer MUST provide an edit action and a remove action for
  every displayed transaction.
- **FR-002**: Each transaction action MUST clearly identify its purpose to
  assistive technology and support keyboard operation.
- **FR-003**: Activating a transaction's edit action MUST allow the user to
  change exactly these transaction details: name, category, and amount.
- **FR-004**: The viewer MUST accept an edit only when the name is not blank
  or whitespace-only, the category is Income, Investment, or Expense, and
  the amount is a valid number greater than zero.
- **FR-005**: When an edit is invalid, the viewer MUST explain the issue and
  MUST leave the transaction and all summaries unchanged.
- **FR-006**: Saving a valid edit MUST update the selected transaction rather
  than create another transaction.
- **FR-007**: Canceling an edit MUST leave the selected transaction
  unchanged.
- **FR-008**: Activating a transaction's remove action MUST request
  confirmation before removal.
- **FR-009**: Confirming removal MUST remove only the selected transaction;
  canceling removal MUST leave it unchanged.
- **FR-010**: After a saved edit or confirmed removal, the viewer MUST update
  the transaction list, category totals, pie chart, textual totals, and net
  balance within one second.
- **FR-011**: Edited transactions MUST appear in the correct category order.
  Their position among transactions in that category MUST respect the
  existing entry order.
- **FR-012**: When no transactions remain, the viewer MUST show its empty
  state and zero category totals and net balance.
- **FR-013**: The visible main heading and browser/page title MUST use
  "Money Manager" instead of the existing generic budget-related titles.
- **FR-014**: Transactions and edits MUST continue to exist only for the
  current page session and MUST be cleared when the page is refreshed or
  reopened.
- **FR-015**: The edit and removal flows MUST remain usable with assistive
  technology and on mobile and desktop screen sizes.

### Key Entities *(include if data involved)*

- **Transaction**: An existing record with a name, supported category,
  positive amount, and entry order. Editing changes its details without
  creating a second record; removal deletes the selected record from the
  current page session.
- **Category total**: The sum of amounts for transactions in one supported
  category, recalculated after a saved edit or confirmed removal.
- **Net balance**: The derived amount equal to Income total minus Investment
  total minus Expense total, recalculated after a saved edit or confirmed
  removal.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every displayed transaction provides both edit and remove
  actions, and users can identify each action without relying on its icon
  alone.
- **SC-002**: In all valid edit tests, the selected transaction's three
  fields are updated, no duplicate is created, and all affected totals match
  the resulting transactions.
- **SC-003**: In all invalid or canceled edit tests, the transaction list and
  summaries remain unchanged.
- **SC-004**: In all removal tests, confirming removes exactly one selected
  transaction and canceling removes none.
- **SC-005**: After each saved edit or confirmed removal, the list, category
  totals, chart, and net balance reflect the resulting transactions within
  one second.
- **SC-006**: In every tested empty state, all category totals and net
  balance are zero and the empty-list message is visible.
- **SC-007**: On opening the app, both its visible main heading and
  browser/page title say "Money Manager."
- **SC-008**: Users can complete edit and removal flows by keyboard and at
  mobile and desktop viewport sizes without horizontal scrolling.

## Assumptions

- The three editable fields are the transaction name, category, and amount.
- The remove action asks for confirmation to prevent accidental deletion.
- Changing a transaction's category moves it into the corresponding group;
  its original entry order is otherwise preserved.
- The product name will be "Money Manager" in both the visible main heading
  and browser/page title, replacing their current budget-related wording.
- Existing category ordering, category colors, validation rules, derived
  summaries, accessibility expectations, and in-memory-only behavior remain
  in effect.
- Transaction-management changes apply to all transactions displayed during
  the current page session; durable storage and cross-session history are
  outside this feature.
