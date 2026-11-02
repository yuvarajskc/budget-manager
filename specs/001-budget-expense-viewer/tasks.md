# Tasks: Budget and Expense Viewer

**Input**: Design documents from `specs/001-budget-expense-viewer/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md),
[research.md](./research.md), [data-model.md](./data-model.md),
[contracts/ui.md](./contracts/ui.md), [quickstart.md](./quickstart.md)

**Tests**: No automated test tasks are included because the feature
specification does not request an automated test suite. Manual acceptance
validation is included in the final phase.

**Organization**: Tasks are grouped by the five prioritized user stories so
each delivery increment can be reviewed against its independent test.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: The task can proceed in parallel with another task in its phase.
- **[Story]**: The user story implemented by the task; setup and foundational
  tasks do not carry a story label.
- Every task names the exact file path it changes.

## Phase 1: Setup

**Purpose**: Create the requested root-level page structure and responsive
visual foundation.

- [X] T001 Create semantic page landmarks, transaction form, categorized-list region, totals region, and chart canvas in `index.html`; link `./styles.css` and `./app.js` with relative paths and load one pinned Chart.js version from the approved CDN before the app script, using its verified Subresource Integrity hash, `crossorigin`, and a restrictive `referrerpolicy`.
- [X] T002 Define CSS custom properties for the three semantic category colors, high-contrast text, whitespace, and layout; establish desktop two-column and mobile single-column layouts plus visible interactive focus states in `styles.css` using the page regions from `index.html`.

## Phase 2: Foundational

**Purpose**: Define shared category rules required by transaction ordering and
chart color consistency.

- [X] T003 Define the fixed Income, Investment, Expense category order and matching green, blue, red color mapping in `app.js` for reuse by list rendering and chart updates.

**Checkpoint**: The page shell, responsive layout, local asset links, and
shared category definitions are ready for user-story implementation.

## Phase 3: User Story 1 - Record a transaction (Priority: P1) 🎯 MVP

**Goal**: Accept valid transaction details, keep them in memory, and display
each accepted transaction.

**Independent Test**: Add a non-empty name, supported category, and positive
decimal amount; verify the entered details appear. Submit blank/whitespace
names and blank, non-numeric, zero, or negative amounts; verify an explanation
appears and no transaction is added.

### Implementation for User Story 1

- [X] T004 [US1] Create the in-memory transaction collection and entry-order counter in `app.js`; enforce the data-model rules verbatim: `name` is “Required after trimming surrounding whitespace; the trimmed value is displayed,” `category` is “Exactly one of Income, Investment, or Expense,” and `amount` is “Required, finite, and greater than zero. Decimal input is accepted.”
- [X] T005 [US1] Implement form submission and input validation in `app.js`; reject invalid submissions with a perceivable textual explanation, preserve existing state, and append valid transactions without persistent storage.
- [X] T006 [US1] Render accepted transaction name, category text, and amount into the list in `app.js`, preserve entered numeric decimal value, show an empty-list state, and clear the form after successful submission.

**Checkpoint**: User Story 1 is independently usable with transaction entry,
validation, in-memory state, and visible transaction details.

## Phase 4: User Story 2 - Review categorized transactions (Priority: P2)

**Goal**: Present every transaction in a stable category order with
category-specific visual anchors.

**Independent Test**: Add transactions in mixed category order, including
multiple transactions in one category; verify groups appear Income, Investment,
Expense, order within each group follows entry order, and text labels accompany
green, blue, and red anchors.

### Implementation for User Story 2

- [X] T007 [US2] Implement an explicit transaction grouping/sorting function in `app.js` using the shared order Income → Investment → Expense and preserving entry order within each category.
- [X] T008 [US2] Update transaction-list rendering in `app.js` to use the sorted result and render the correct semantic category class and visible text label for each transaction.
- [X] T009 [P] [US2] Style the Income, Investment, and Expense list anchors with green, blue, and red category variables in `styles.css`, retaining readable text labels and high contrast.

**Checkpoint**: User Story 2 is independently verifiable by entering records
in any order and inspecting list group and within-group order.

## Phase 5: User Story 3 - Review category totals (Priority: P3)

**Goal**: Show an accessible, dynamically updated pie chart and textual
category totals derived from the same in-memory transactions.

**Independent Test**: Add known positive values to all categories and verify
all three textual totals equal their sums, chart segments use the corresponding
green/blue/red colors, and each accepted submission updates both views within
one second. Verify the initial zero-data state.

### Implementation for User Story 3

- [X] T010 [US3] Add a category-total derivation function in `app.js` that calculates all three sums from the in-memory transaction collection and returns zero for categories without transactions.
- [X] T011 [US3] Initialize one Chart.js pie-chart instance using the canvas in `index.html`, the fixed category order, and matching green/blue/red colors in `app.js`.
- [X] T012 [US3] Update the existing chart instance and render all three textual category totals from the same derived totals after each valid submission in `app.js`; show a clear initial no-data state and keep zero-total categories identifiable.

**Checkpoint**: User Story 3 is independently verifiable through the textual
totals and pie chart, including initial no-data and partially populated states.

## Phase 6: User Story 4 - Review net balance (Priority: P2)

**Goal**: Show an accessible Net Balance derived from the category totals and
update its value and positive, balanced, or negative state after every valid
transaction.

**Independent Test**: With no transactions, verify a green Balanced zero.
Create transactions producing a positive result, exactly zero, and a negative
result; verify the formula, visible status text, green/red styling, and updates
within one second.

### Implementation for User Story 4

- [X] T013 [US4] Add a prominent Net Balance summary with separate amount and status text elements to the page header in `index.html`, with accessible names and an initial zero/Balanced state.
- [X] T014 [US4] Extend the shared transaction evaluation in `app.js` to calculate Net Balance as Total Income - Total Investments - Total Expenses, and update the displayed amount and explicit Positive, Balanced, or Negative status after initialization and each valid submission.
- [X] T015 [P] [US4] Add green non-negative and red negative Net Balance utility styles in `styles.css`; preserve high contrast and distinguish status with text, including a visible minus sign for negative values.

**Checkpoint**: User Story 4 is independently verifiable with zero,
positive, and negative balances and does not store balance as separate state.

## Phase 7: User Story 5 - See the generation date (Priority: P2)

**Goal**: Display the current local generation date as the page's topmost
content.

**Independent Test**: Load the page and verify the topmost date matches the
current local calendar date in `YYYY-MM-DD` format; reload and verify the date
is recalculated.

### Implementation for User Story 5

- [X] T016 [US5] Add a semantic generation-date element before the page heading in `index.html` so it is the first visible page content.
- [X] T017 [P] [US5] Initialize the generation-date element in `app.js` from the current local year, month, and day in `YYYY-MM-DD` format on each page load, avoiding UTC date conversion.
- [X] T018 [P] [US5] Add responsive date/header alignment and typography rules in `styles.css` so the top date stays legible on mobile and desktop.

**Checkpoint**: User Story 5 is independently verifiable on initial load
and after reload without persisting the date.

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validate accessibility, responsiveness, browser compatibility,
asset loading, Net Balance, generation date, and refresh-reset behavior across
the complete experience.

- [ ] T019 [P] Verify keyboard-only form navigation and submission, visible focus, readable validation feedback, category text alternatives, textual chart totals, balance amount/status, and generation date; correct any markup or behavior issues in `index.html` or `app.js`.
- [X] T020 [P] Verify the two-column desktop and single-column mobile layouts, fluid typography, and absence of horizontal overflow; refine responsive rules in `styles.css` as needed.
- [X] T021 Verify list ordering, within-category entry order, decimal totals, chart/list color consistency, positive/zero/negative balance states, and generation-date output against the scenarios in `specs/001-budget-expense-viewer/quickstart.md`; correct discrepancies in `app.js` or `styles.css`.
- [X] T022 Verify the relative local asset references, sole Chart.js CDN dependency, and refresh-clears-data behavior in `index.html` and `app.js`; confirm no browser storage or server persistence was introduced.
- [ ] T023 Verify the complete acceptance flow in current Chrome, Safari, Firefox, and Edge at mobile and desktop viewport sizes, including balance and date behavior; document any unresolved environment limitation against `specs/001-budget-expense-viewer/quickstart.md`.

**Validation limitation**: T019 and T023 remain open. The available environment
does not provide the configured Chromium runtime for interactive automation or
Chrome, Safari, and Edge. Firefox rendering and the non-interactive app
behavior harness are recorded in `quickstart.md`; complete the remaining
keyboard and cross-browser acceptance checks before release.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately; T002 uses the semantic region names
  and hooks established by T001.
- **Foundational (Phase 2)**: Begins after Setup; T003 establishes the
  category constants required by the list and chart stories.
- **User Stories (Phases 3–7)**: Begin after the shared category definitions.
  User Story 1 provides the transaction flow required by User Stories 2–4.
  User Story 3 provides the derived category totals used by User Story 4.
  User Story 5 depends only on the page shell and is otherwise independent of
  transaction flows.
- **Polish (Phase 8)**: Begins after the desired user stories are complete.
  T019 and T020 can proceed in parallel; integrated behavior and browser
  checks follow the implementation fixes.

### User Story Dependencies

- **User Story 1 (P1)**: Starts after Phase 2; MVP foundation. It establishes
  the transaction state and accepted-input flow.
- **User Story 2 (P2)**: Builds on the transaction collection and renderer
  from User Story 1 so category grouping and stable ordering can be reviewed.
- **User Story 3 (P3)**: Builds on the valid transaction submission flow from
  User Story 1 and shared category/color definitions from Phase 2. It does not
  depend on User Story 2's sorted list behavior.
- **User Story 4 (P2)**: Builds on User Story 3's category totals and
  User Story 1's valid submission flow.
- **User Story 5 (P2)**: Depends only on Setup (Phase 1); it has no dependency
  on transaction entry or chart behavior.

### Parallel Opportunities

- T009 can be implemented in `styles.css` while T007 is implemented in
  `app.js`; both follow User Story 1 and use the shared category definitions.
- T019 and T020 can run in parallel after all desired user-story
  implementation is complete because their code changes are isolated to
  `index.html`/`app.js` and `styles.css`, respectively.
- Within User Story 4, T015 can run in parallel with T014 after T013 defines
  the summary elements; they update separate CSS and JavaScript files.
- Within User Story 5, T017 and T018 can run in parallel after T016 defines
  the date element; they update separate JavaScript and CSS files.
- User Story 2 and User Story 3 are logically independent after User Story 1,
  but both change `app.js`; a single implementer should complete them
  sequentially to avoid conflicting edits.

## Parallel Examples by User Story

```text
User Story 1:
No safe parallel implementation tasks: T004, T005, and T006 all update app.js
and are sequentially dependent.

User Story 2:
Task: T007 Implement category grouping/sorting in app.js
Task: T009 Style semantic category anchors in styles.css

User Story 3:
No safe parallel implementation tasks: T010, T011, and T012 all update app.js
and share the category-total and chart-update flow.

User Story 4:
Task: T014 Derive and render Net Balance in app.js
Task: T015 Style positive/zero and negative states in styles.css

User Story 5:
Task: T017 Initialize local generation date in app.js
Task: T018 Style date/header alignment in styles.css

Final validation:
Task: T019 Keyboard/accessibility validation and markup/behavior fixes in index.html and app.js
Task: T020 Responsive viewport validation and CSS refinement in styles.css
```

## Implementation Strategy

1. Complete Setup and Foundational phases so the page shell, local links,
   responsive layout, and category mapping are established.
2. Deliver User Story 1 as the MVP: validated transaction entry, in-memory
   state, and visible list output.
3. Add User Story 2's stable grouping and category anchors.
4. Add User Story 3's derived totals, accessible summary, and live chart.
5. Add User Story 4's derived balance and conditional status presentation.
6. Add User Story 5's dynamic local generation date.
7. Complete the cross-cutting keyboard, viewport, refresh-reset, and
   four-browser acceptance checks.
