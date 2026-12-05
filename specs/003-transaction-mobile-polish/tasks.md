# Tasks: Mobile Transaction and Category Improvements

**Input**: Design documents from
`/specs/003-transaction-mobile-polish/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md,
contracts/ui.md, quickstart.md

**Tests**: No test framework exists and automated tests were not requested.
Use the specified browser acceptance scenarios and the existing JavaScript
syntax check for validation.

**Organization**: Tasks are grouped by independently testable user story, in
priority order.

## Phase 1: Setup

**Purpose**: No project initialization is needed for this existing static
application.

No tasks.

## Phase 2: Foundational

**Purpose**: No shared infrastructure changes are needed; existing page,
styles, and transaction state support all stories.

No tasks.

## Phase 3: User Story 1 - Keep transaction cards consistent on portrait phones (Priority: P1)

**Goal**: Align amounts at the top right and keep edit/remove actions below
details on mobile portrait, without changing other viewport layouts.

**Independent Test**: At a narrow portrait viewport, add transactions with
short and long names and amounts. Verify consistent card alignment and no
horizontal overflow; confirm landscape and desktop layouts remain unchanged.

### Implementation

- [X] T001 [US1] Add a mobile-portrait transaction-card grid in `styles.css` that places details and the amount on the first row and edit/remove actions on a consistent full-width row below, while preserving the existing layout outside the portrait mobile breakpoint.

**Checkpoint**: User Story 1 can be verified without implementing the other
stories.

## Phase 4: User Story 2 - Compare category totals with income (Priority: P1)

**Goal**: Show each category's amount and percentage relative to total
Income, recalculated whenever transactions change.

**Independent Test**: Add Income 1000, Investment 250, and Expense 375; verify
percentages of 100%, 25%, and 37.5%. Also verify zero income, rounding,
above-100% values, and recalculation after edit/removal.

### Implementation

- [X] T002 [US2] Update category-total rendering in `app.js` to display each formatted amount with its percentage in parentheses, calculate non-Income percentages relative to total Income, show an em dash when Income is zero, round to one decimal place without unnecessary zeros, and allow percentages above 100%.

**Checkpoint**: User Story 2 can be verified independently by adding,
editing, and removing transactions.

## Phase 5: User Story 3 - Start new transactions in the Expense category (Priority: P2)

**Goal**: Select Expense by default for new transactions while preserving
each existing transaction's category in the edit form.

**Independent Test**: Verify Expense is selected on initial load and after a
successful submission; open an existing transaction in a different category
and verify its actual category remains selected.

### Implementation

- [X] T003 [US3] Make Expense the selected default option in the new-transaction category selector in `index.html`, so initial form load and successful form resets select Expense without changing the edit form's transaction-specific selection.

**Checkpoint**: User Story 3 can be verified independently in the entry and
edit forms.

## Phase 6: User Story 4 - Collapse activity on portrait phones (Priority: P2)

**Goal**: Allow users to collapse and expand the new-transaction form on mobile
portrait while keeping the transaction list visible.

**Independent Test**: On mobile portrait, collapse and expand the entry form
using the keyboard. Verify the transaction list remains visible. Rotate to
landscape and verify the form is visible and the toggle is absent; verify
transaction data is unchanged.

### Implementation

- [X] T004 [US4] Add a portrait-only collapse/expand button with decorative icon, accessible name, `aria-expanded`, and `aria-controls` to the activity heading in `index.html`; associate it with the entry form only.
- [X] T005 [US4] Style the activity toggle and its mobile-portrait visibility in `styles.css`, keeping the heading and toggle visible when the controlled activity content is collapsed.
- [X] T006 [US4] Add transient activity-toggle behavior in `app.js`: start the entry form expanded, update only the form visibility and accessible state on activation, show the control only in mobile portrait, and restore the form when leaving that viewport.

**Checkpoint**: User Story 4 can be verified independently at mobile
portrait and landscape sizes.

## Phase 7: Polish & Cross-Cutting Validation

**Purpose**: Verify feature behavior and preserve existing application
constraints.

- [X] T007 Run `node --check app.js` and complete the responsive, percentage, default-category, accessibility, and browser-storage scenarios in `specs/003-transaction-mobile-polish/quickstart.md`.
- [X] T008 Visually distinguish category percentages from amounts with a readable badge treatment in `index.html` and `styles.css`, render the separate values from `app.js`, and verify their visual hierarchy in the browser.
- [X] T009 Limit the mobile portrait toggle to the new-transaction form, leaving the transaction list visible, in `index.html` and `app.js`; align the behavior documentation in the feature spec and UI contract.

## Dependencies & Execution Order

### Phase Dependencies

- Setup and Foundational phases require no work.
- User stories can be implemented independently, but changes to the same
  application files should be applied serially to avoid conflicts.
- Polish and cross-cutting validation depends on all four stories.

### User Story Dependencies

- **User Story 1 (P1)**: Independent; modifies `styles.css`.
- **User Story 2 (P1)**: Independent; modifies `app.js`.
- **User Story 3 (P2)**: Independent; modifies `index.html`.
- **User Story 4 (P2)**: Independent as a user-facing behavior; its
  implementation follows User Story 1 because both modify `styles.css`.
- **Polish**: Depends on completion of all stories.

### Parallel Opportunities

- T001, T002, and T003 touch separate files and can be worked on in parallel.
- T004 and T005 touch separate files and can be worked on in parallel after
  T001 is complete; T006 depends on the control and controlled region from
  T004.
- T007 runs after all implementation tasks.

## Parallel Example: Independent Stories

```text
T001: Portrait transaction-card layout in styles.css
T002: Category percentage rendering in app.js
T003: Expense default in index.html
```

## Implementation Strategy

### MVP First

1. Implement and verify User Story 1 as the first independently useful
   improvement.
2. Implement User Story 2 and verify percentage calculations and edge cases.
3. Implement User Story 3 and verify new-entry versus edit selection.
4. Implement User Story 4 and verify accessibility and orientation behavior.
5. Run syntax and full quickstart validation.

### Incremental Delivery

Complete each user story's implementation, then check its independent test
criteria before proceeding. No changes to the existing category set, storage
model, or runtime dependencies are required.

## Notes

- Task IDs are sequential and every task includes a checkbox and exact file
  path.
- No automated test infrastructure is introduced; validation uses the
  existing syntax check and documented browser scenarios.
- No task adds storage or changes existing transaction validation.
