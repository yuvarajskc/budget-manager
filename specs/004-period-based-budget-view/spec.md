# Feature Specification: Period-Based Budget View

**Feature Branch**: `feature/004-period-controls`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Add a persistent MMYYYY period selector; load the selected month's saved transactions and summaries; provide separate monthly and yearly views; separate transaction entry from the transaction list; add clearly named controls to clear the current page without deleting saved data, permanently clear saved data after confirmation, export saved data as JSON, and import JSON data."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Select and revisit a month (Priority: P1)

A user enters a month and year to see that period's transactions and related
summaries. Switching to another month shows only that month's data, and
returning to a month restores its saved data. The selected month remains
available after a page refresh.

**Why this priority**: Period-specific data is the foundation for recording
and reviewing transactions over time.

**Independent Test**: Enter transactions for two different months, switch
between them, and refresh the page. Confirm each month shows only its own
transactions and summaries, and the selected month is restored after refresh.

**Acceptance Scenarios**:

1. **Given** a valid month and year are entered, **When** the selection is
   applied, **Then** the transaction list, category totals, net balance, and
   chart show only data for that month.
2. **Given** saved data exists for the selected month, **When** the user
   selects that month, **Then** its saved transactions and summaries appear.
3. **Given** the user changes the selected month, **When** the new month is
   displayed, **Then** the previous month's saved transactions remain
   available and are not shown in the new month's monthly view.
4. **Given** a month is selected, **When** the page is refreshed, **Then**
   that month remains selected and its data is restored.
5. **Given** a malformed or impossible month is entered, **When** the user
   applies it, **Then** the viewer explains the valid `MMYYYY` format and
   leaves saved data unchanged.
6. **Given** no valid period is selected, **When** the user attempts to add a
   transaction, **Then** the viewer asks them to select a valid period and
   does not add a transaction.
7. **Given** a transaction draft exists for the selected month, **When** the
   user starts to change periods and cancels the discard prompt, **Then** the
   previous period and draft remain unchanged.
8. **Given** a transaction draft exists for the selected month, **When** the
   user confirms a period change, **Then** the new period is selected and the
   old draft is cleared before a transaction can be added.

### User Story 2 - Switch between monthly and yearly views (Priority: P1)

A user switches between a selected month's view and the full year containing
that month. The transaction list, category totals, net balance, and chart
update together so the user can review the appropriate period.

**Why this priority**: Comparing both short-term and annual activity is a
central purpose of keeping transactions organized by month.

**Independent Test**: Add transactions in multiple months of one year and
another year; switch the view for a selected month between monthly and yearly.
Confirm the monthly view contains one month and the yearly view aggregates
exactly the twelve months of the selected year.

**Acceptance Scenarios**:

1. **Given** the selected month has transactions, **When** the user chooses
   Monthly view, **Then** the list and all summaries contain only that month.
2. **Given** multiple months in the selected year have transactions, **When**
   the user chooses Yearly view, **Then** the list and all summaries include
   the transactions from that year and exclude other years, and each listed
   transaction identifies its month.
3. **Given** a yearly view is active, **When** the user records a
   transaction, **Then** it is saved to the month shown in the period field
   and the yearly list and summaries update.
4. **Given** the user changes either the selected period or view, **When**
   the view updates, **Then** its list, category totals, net balance, chart,
   and textual chart equivalent all describe the same period.

### User Story 3 - Clear the current page without deleting saved data
(Priority: P2)

A user clears the current page when they want an empty workspace, without
losing transactions saved for later review.

**Why this priority**: Users need a quick way to reset the visible workspace
without confusing that action with deleting their transaction history.

**Independent Test**: Save transactions, activate the clear-page control,
and confirm the period field, entry fields, list, totals, balance, and chart
are reset. Select the former month again and confirm its transactions return.

**Acceptance Scenarios**:

1. **Given** a period and its data are displayed, **When** the user activates
   Clear Page, **Then** the period field and entry form are reset, the view
   returns to its empty state, and the list, totals, balance, and chart are
   cleared from the page.
2. **Given** Clear Page has been activated, **When** the user selects the
   former month again, **Then** its saved transactions and summaries are
   restored.
3. **Given** Clear Page has been activated, **When** the user refreshes
   before selecting another period, **Then** the cleared page state remains
   and no saved transactions have been deleted.

### User Story 4 - Permanently clear saved data (Priority: P2)

A user intentionally deletes all locally saved transactions after reviewing
a confirmation prompt.

**Why this priority**: Users need control over stored financial information,
while confirmation helps prevent accidental loss.

**Independent Test**: Save transactions in multiple months, invoke the
clear-saved-data action, cancel once and confirm once. Verify cancellation
preserves all data and confirmation deletes it from every period.

**Acceptance Scenarios**:

1. **Given** saved transactions exist, **When** the user activates Clear
   Saved Data, **Then** a confirmation prompt explains that all saved
   transactions will be permanently deleted.
2. **Given** the confirmation prompt is open, **When** the user cancels,
   **Then** no saved data or displayed values are changed.
3. **Given** the confirmation prompt is open, **When** the user confirms,
   **Then** all saved transactions for every month and year are deleted and
   the displayed list and summaries show no transactions.

### User Story 5 - Back up and restore transaction data (Priority: P2)

A user exports saved transactions to a JSON file for backup, or imports a
valid JSON backup to restore transaction data.

**Why this priority**: Portable backups give users control over their
locally stored data.

**Independent Test**: Export transactions from multiple periods, import the
exported file into an empty viewer, and confirm the period data and summaries
are restored. Try malformed data and confirm existing records remain intact.

**Acceptance Scenarios**:

1. **Given** saved transactions exist in one or more periods, **When** the
   user activates Export JSON, **Then** a JSON file containing the saved
   transactions and their periods is offered for download.
2. **Given** a valid JSON backup is selected for import, **When** the user
   confirms replacing saved data, **Then** the imported data replaces the
   prior saved transaction set and the current view updates to match.
3. **Given** an import file is malformed or contains invalid transaction or
   period values, **When** the user attempts to import it, **Then** a clear
   error is shown and no saved data is replaced.
4. **Given** an import confirmation is open, **When** the user cancels,
   **Then** existing saved data remains unchanged.

### User Story 6 - Enter transactions and review them in distinct sections
(Priority: P2)

A user can identify the transaction-entry form separately from the section
that displays all transactions for the selected period.

**Why this priority**: Separating entry from review makes the page clearer,
especially when the transaction list is long or the yearly view is active.

**Independent Test**: View the page at mobile and desktop sizes and confirm
the entry form and transaction list have distinct section headings and
remain usable while the list and chart update.

**Acceptance Scenarios**:

1. **Given** the viewer is open, **When** the user views the page, **Then**
   transaction entry and the transaction list are presented in separate,
   clearly labeled sections.
2. **Given** the selected period or view changes, **When** the displayed
   transactions update, **Then** the entry form remains separate and usable.
3. **Given** the viewer is at a mobile or desktop viewport size, **When**
   the user enters or reviews transactions, **Then** both sections remain
   readable and usable without horizontal scrolling.

### User Story 7 - Align and collapse period controls (Priority: P2)

A user can scan the month/year and view controls consistently on desktop and
collapse them when they are not needed, while keeping saved-data actions
available.

**Why this priority**: Consistent alignment improves clarity, and collapsing
the selection controls reduces visual clutter without hiding data actions.

**Independent Test**: At desktop width, compare the label positions. Toggle
the period controls using pointer and keyboard; verify both controls hide and
return, the action button exposes the correct state, and all selected-period
data remains unchanged.

**Acceptance Scenarios**:

1. **Given** a desktop viewport, **When** the period toolbar is displayed,
   **Then** the Month and year and View labels start at the same vertical
   position.
2. **Given** period controls are expanded, **When** the user activates the
   hide toggle, **Then** both period controls are hidden, the toggle reports
   the collapsed state, and saved-data actions remain visible.
3. **Given** period controls are collapsed, **When** the user activates the
   show toggle, **Then** both controls return and the toggle reports the
   expanded state.
4. **Given** the user hides the controls and refreshes the page, **When** the
   page loads, **Then** the controls are expanded by default.
5. **Given** period data is displayed, **When** the user hides and shows the
   controls, **Then** the selected period, view, transactions, totals, and
   chart remain unchanged.
6. **Given** the period toolbar and saved-data actions are displayed, **When**
   the user views the controls, **Then** the toggle is an icon button at the
   top right with an accessible action name, and the saved-data buttons show
   icons alongside their visible text labels.

### Edge Cases

- An empty but valid month or year shows an understandable empty state and
  zero-valued summaries rather than data from another period.
- A month selection must contain exactly a valid month (`01` through `12`)
  and a four-digit year; invalid input must not switch or erase the current
  saved dataset.
- A yearly view includes every month of its selected year, including months
  with no transactions, without including adjacent years.
- If changing periods would discard an unsaved transaction draft, the viewer
  asks for confirmation; canceling keeps the previous period selected.
- A transaction cannot be added while the period field is blank or invalid.
- If saved data cannot be read or written, the viewer must report the
  problem and must not silently replace data with an empty dataset.
- A canceled clear-data or import confirmation must leave saved data intact.
- A valid but empty JSON backup restores an empty saved dataset only after
  the user confirms replacement.
- Import validation must finish before any existing saved data is replaced.
- Clearing the page resets the saved period selection as well as visible
  values, but does not delete transactions; clearing saved data deletes
  transactions across all periods.
- Hiding or showing the period controls changes presentation only and does
  not alter selected-period data; the controls are expanded after refresh.
- Existing transactions created before period selection was introduced have
  no period assigned; they must remain available by assigning them to the
  current calendar month on first use.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The viewer MUST provide a period field with the placeholder
  `MMYYYY` and MUST accept only valid six-digit month-and-year values. A
  transaction MUST NOT be added until a valid period is selected.
- **FR-002**: When a valid period is selected, the viewer MUST display only
  that month's transactions and derive its category totals, net balance,
  chart, and textual chart equivalent from those transactions.
- **FR-003**: The viewer MUST retain the selected period across page refreshes
  until the user clears the page or selects another period.
- **FR-004**: Transactions MUST be saved with an associated month and year so
  records from different months and years remain distinct and retrievable.
- **FR-005**: On first use of period-based data, existing saved transactions
  without a period MUST be preserved and assigned to the current calendar
  month.
- **FR-006**: The viewer MUST provide Monthly and Yearly view choices. Monthly
  view MUST include only the selected month; Yearly view MUST include all
  transactions from January through December of the selected period's year,
  with each listed transaction identifying its month.
- **FR-007**: After a period or view change, the transaction list, category
  totals, net balance, chart, and textual chart equivalent MUST all reflect
  the same selected period within one second.
- **FR-008**: A newly added transaction MUST be associated with the month
  currently shown in the period field, including when Yearly view is active.
- **FR-009**: The transaction-entry form and all-transactions display MUST be
  separate, clearly labeled sections.
- **FR-010**: The viewer MUST provide clearly identified actions for clearing
  the current page, clearing saved data, exporting JSON, and importing JSON.
  Icon-only controls MUST also expose their function as an accessible name
  and a visible-on-hover description.
- **FR-011**: Clear Page MUST reset the selected period, transaction-entry
  fields, view selection, transaction display, totals, balance, and chart
  without deleting saved transactions. No prior period selection MUST be
  restored by a refresh after this action.
- **FR-012**: Clear Saved Data MUST request explicit confirmation before
  deleting all saved transactions across all periods. Canceling MUST make no
  changes.
- **FR-013**: Export JSON MUST provide a file containing all saved
  transactions and their associated periods, including transactions outside
  the currently displayed period.
- **FR-014**: Import JSON MUST validate the complete file before changing
  saved data. A valid import MUST replace the saved transaction set only
  after explicit confirmation; canceling or invalid input MUST leave existing
  saved data unchanged and provide an understandable result message.
- **FR-015**: Importing valid data MUST refresh the active view and all
  derived totals and chart content to reflect the imported records.
- **FR-016**: Transactions and selected-period preferences MUST remain local
  to the user's browser and device and MUST NOT be sent to a server or synced
  elsewhere.
- **FR-017**: All existing transaction validation, editing and removal,
  category ordering, chart accessibility, keyboard operation, visible focus,
  and responsive behavior MUST remain intact.
- **FR-018**: Storage, import, and export failures MUST be reported to the
  user; failures MUST NOT silently discard, clear, or falsely report success
  for saved transactions.
- **FR-019**: At desktop viewport widths, the month/year and view labels MUST
  align at the same vertical position.
- **FR-020**: The viewer MUST provide a named, keyboard-operable toggle that
  hides and shows both the month/year and view controls while keeping
  saved-data actions visible.
- **FR-021**: The toggle MUST expose its controlled region and expanded state
  to assistive technology, update its visible action name with its state, and
  MUST NOT change period selection, view selection, transactions, or
  summaries. The controls MUST default to expanded after refresh.
- **FR-022**: The period-controls toggle MUST appear as a top-right arrow
  button with a descriptive accessible name that changes between hide and
  show actions. The saved-data action buttons MUST show decorative icons
  alongside their existing visible text labels.
- **FR-023**: The activity disclosure toggle MUST use the same chevron icon,
  size, and expanded/collapsed direction as the period-controls toggle.

### Key Entities *(include if data involved)*

- **Transaction**: A valid transaction with its existing name, category,
  amount, and entry order, associated with exactly one calendar month and
  year.
- **Period**: A valid calendar month and year selected for review and used
  to associate newly entered transactions with a monthly dataset.
- **Saved transaction collection**: All transactions retained across
  periods; it is the source for month and year views and JSON backup/restore.
- **Period summary**: Category totals, net balance, chart, and chart text
  derived from the transactions included in the active monthly or yearly
  view.
- **View selection**: The user's choice to review only the selected month or
  all months in its year.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In all tested period changes, 100% of displayed transactions
  belong to the selected month in Monthly view or the selected year in Yearly
  view, and no records from other periods appear.
- **SC-002**: The selected `MMYYYY` value and its matching transaction view
  are restored after every tested page refresh, unless Clear Page was used.
- **SC-003**: After every tested period or view change, the list, totals,
  balance, chart, and textual chart equivalent agree within one second.
- **SC-004**: In all tested Clear Page cases, visible period and activity
  values are reset while every saved transaction remains retrievable.
- **SC-005**: In all tested Clear Saved Data cases, canceling preserves every
  record and confirming removes every record across all tested periods.
- **SC-006**: A JSON export followed by import restores 100% of the exported
  transactions and their period assignments; invalid or canceled imports
  change 0 saved records.
- **SC-007**: Users can identify and operate every new action by keyboard and
  assistive technology; icon-only actions expose a descriptive name.
- **SC-008**: Users can add and review transactions in the separate entry
  and display sections at mobile and desktop viewport sizes without
  horizontal scrolling.
- **SC-009**: At tested desktop widths, the month/year and view labels begin
  at the same vertical position.
- **SC-010**: In all tested pointer and keyboard toggles, both period
  controls hide/show together with the correct accessible state, while
  selected-period data and derived summaries remain unchanged.
- **SC-011**: The toggle exposes its current action name to assistive
  technology, and each saved-data action retains its visible text label when
  its icon is displayed.
- **SC-012**: The period and activity disclosure toggles use the same chevron
  appearance and rotate consistently with their expanded state.

## Assumptions

- A blank period field is shown until a user selects a month, unless a prior
  selection has been saved. A valid month defaults to a monthly view.
- The year used in Yearly view is the four-digit year from the selected
  `MMYYYY` value; the period field remains the destination month for new
  transactions while that view is active.
- An initial page load without a saved period does not show transactions
  until a valid period is selected.
- Clear Page intentionally clears the saved period preference and visible
  workspace, but never the saved transaction collection.
- Clear Saved Data retains the current period and view selection while
  deleting all transaction records.
- Import is a full backup restore, not a merge; it replaces all saved
  transactions only after a confirmation prompt.
- The JSON file contains all periods, including empty or currently
  undisplayed periods when represented in the saved collection.
- Existing category definitions, calculations, and transaction validation
  remain unchanged. Transactions and period preferences remain local to the
  current browser and device.
- Period controls start expanded after every page load; the collapsed state
  is transient and is not stored.
