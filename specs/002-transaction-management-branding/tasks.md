# Tasks: Transaction Management and Branding

**Input**: Design documents from `specs/002-transaction-management-branding/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/ui.md](./contracts/ui.md), [quickstart.md](./quickstart.md)

**Tests**: No automated test tasks are included because the feature specification does not request them. Manual acceptance and browser validation are included in the final phase.

**Organization**: Tasks are grouped by user story so each story can be implemented and checked independently.

## Phase 1: Setup

**Purpose**: Project initialization and basic structure.

No setup tasks are required. The repository already has the root-level static
app, approved Chart.js dependency, and target feature branch.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Provide shared transaction-row actions and styling required by
the edit and removal stories.

- [X] T001 [P] Render edit and remove icon buttons in every transaction card in `app.js`, with decorative SVGs hidden from assistive technology, accessible names that identify the action and transaction, and a stable `entryOrder` target.
- [X] T002 [P] Style `.transaction-card__actions` and `.transaction-card__action` in `styles.css` for clear separation, usable touch targets, visible keyboard focus, and narrow-screen layout.

**Checkpoint**: Transaction cards expose the shared accessible action controls;
story phases connect each action to its behavior.

---

## Phase 3: User Story 1 - Edit a transaction (Priority: P1) 🎯 MVP

**Goal**: Let users edit a transaction's name, category, and amount without
creating a duplicate or changing saved state on invalid input or cancellation.

**Independent Test**: Add a transaction, edit all three fields, save, and
verify that the transaction moves to the correct group and the list, category
totals, chart, and net balance reflect the new values. Also verify invalid
input and cancel leave the original transaction and summaries unchanged.

### Implementation for User Story 1

- [X] T003 [P] [US1] Add a reusable native `<dialog id="transaction-edit-dialog">` and `edit-transaction-form` to `index.html`, with labeled name, category, and amount fields, exactly the Income/Investment/Expense options, a perceivable validation message, Save, and Cancel controls.
- [X] T004 [P] [US1] Style `.transaction-edit-dialog` and `.transaction-edit-form` in `styles.css` with a visible backdrop, clear form hierarchy, error presentation, keyboard focus, and responsive sizing.
- [X] T005 [US1] Implement edit activation and save/cancel handling in `app.js`: find the selected record by `entryOrder`, populate its current values, apply existing name/category/positive-finite-amount validation, update only name/category/amount/decimal precision on valid save, preserve `entryOrder`, and rerender the list, totals, chart, and balance; invalid input or cancel must not mutate the record.

**Checkpoint**: A valid edit updates exactly one transaction and all derived
views; invalid and canceled edits preserve the original state.

---

## Phase 4: User Story 2 - Remove a transaction (Priority: P2)

**Goal**: Let users remove only the selected transaction after confirmation
and recalculate all dependent views.

**Independent Test**: Add transactions in multiple categories, cancel one
removal and confirm another. Verify the canceled record remains, only the
confirmed target is removed, and list, category totals, chart, and balance
update. Remove the last record and verify the empty and zero states.

### Implementation for User Story 2

- [X] T006 [P] [US2] Implement the remove action in `app.js` using `window.confirm()` before filtering only the selected `entryOrder` from the transaction collection; on confirmation rerender the list, totals, chart, and balance, and on cancellation leave all state unchanged.

**Checkpoint**: Confirmed removal affects exactly one record and canceled
removal has no effect; the last removal restores the existing empty and zero
states.

---

## Phase 5: User Story 3 - Recognize the app by its title (Priority: P3)

**Goal**: Identify the product consistently as Money Manager.

**Independent Test**: Open the app and verify both the visible main heading
and browser/page title say “Money Manager.”

### Implementation for User Story 3

- [X] T007 [P] [US3] Change the visible main heading and document `<title>` to “Money Manager” in `index.html`, replacing the existing budget-related wording in both locations.

**Checkpoint**: The page heading and browser tab consistently show Money
Manager.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Verify the stories work together and preserve existing behavior.

- [ ] T008 Run `node --check app.js` and complete the applicable acceptance scenarios in `specs/002-transaction-management-branding/quickstart.md` in current Chrome, Safari, Firefox, and Edge at mobile and desktop sizes; confirm keyboard access, accessible action names, existing add behavior, and no horizontal overflow.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No tasks; the existing static app and dependencies are
  already in place.
- **Foundational (Phase 2)**: No setup dependency. T001 and T002 can run in
  parallel; both must finish before the user-story work.
- **User Story 1 (Phase 3)**: Depends on Phase 2. T003 and T004 can run in
  parallel; T005 depends on the dialog markup and shared action controls.
- **User Story 2 (Phase 4)**: Depends on Phase 2 and is scheduled after US1
  to avoid concurrent edits to `app.js`.
- **User Story 3 (Phase 5)**: Depends on Phase 2 and is scheduled after US1
  to avoid concurrent edits to `index.html`.
- **Polish (Phase 6)**: Depends on the desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Starts after the foundational row controls; no
  behavior dependency on another story.
- **User Story 2 (P2)**: Starts after the foundational row controls; its
  behavior is independent of US1, but its `app.js` edit should follow US1's
  `app.js` work when tasks are executed sequentially.
- **User Story 3 (P3)**: No behavior dependency on US1 or US2; its
  `index.html` change should follow US1's markup change to avoid file
  conflicts.
- After US1 is complete, US2 and US3 can be implemented in parallel because
  they modify different files.

### Parallel Opportunities

- T001 (`app.js`) and T002 (`styles.css`) can run in parallel using the class
  names specified in both tasks.
- T003 (`index.html`) and T004 (`styles.css`) can run in parallel using the
  dialog and form class names specified in both tasks.
- After US1 completes, T006 (`app.js`) and T007 (`index.html`) can run in
  parallel.

---

## Parallel Example: Shared Foundation

```text
Task: T001 Render the transaction action buttons in app.js
Task: T002 Style the transaction action buttons in styles.css
```

## Parallel Example: User Story 1

```text
Task: T003 Add the reusable edit dialog in index.html
Task: T004 Style the edit dialog in styles.css
```

## Parallel Example: User Stories 2 and 3

```text
# Start after User Story 1 is complete
Task: T006 Implement confirmed removal in app.js
Task: T007 Rename the heading and document title in index.html
```

---

## Implementation Strategy

### MVP First

1. Complete the shared transaction actions (Phase 2).
2. Complete and independently validate User Story 1 (Phase 3).
3. Complete User Story 2 before release so both displayed actions work as
   required by FR-001; edit-only UI is not a complete shippable transaction
   management feature.
4. Add the independent branding change in User Story 3.
5. Complete cross-browser, accessibility, responsive, and quickstart checks.

### Incremental Delivery

1. Add the shared accessible action controls.
2. Deliver transaction editing and validate it independently.
3. Deliver transaction removal and validate both actions together.
4. Deliver the title change, which can run in parallel with removal after
   US1.
5. Run the final quickstart and browser checks.

## Notes

- `[P]` tasks use different files and can proceed without waiting on each
  other; shared class names are specified in the task descriptions.
- `[US#]` labels map each story task to `spec.md`.
- No new packages, build tooling, storage, or automated test framework are
  introduced.
- Manual acceptance scenarios and required browser coverage are in
  `quickstart.md`.
- Chrome interactive checks and a Firefox mobile render smoke test passed.
  Safari and Edge are unavailable in this environment, so T008 remains
  unchecked until their browser matrix is completed.
