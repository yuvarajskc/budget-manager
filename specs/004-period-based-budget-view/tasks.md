# Tasks: Period-Based Budget View

**Input**: Design documents from `/specs/004-period-based-budget-view/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md),
[research.md](./research.md), [data-model.md](./data-model.md), and
[contracts/](./contracts/)

**Tests**: No automated test framework exists and tests were not explicitly
requested. The final task runs the existing syntax check and the manual
acceptance scenarios in [quickstart.md](./quickstart.md).

**Organization**: Tasks are grouped by user story so each feature increment
can be implemented and verified against its independent test.

## Phase 1: Setup

**Purpose**: The repository already has the static HTML/CSS/JavaScript
application and approved Chart.js dependency. No project initialization or
dependency changes are needed.

## Phase 2: Foundational

**Purpose**: Add the shared UI hooks, period-aware transaction model, and
responsive control styling required before individual user stories.

- [X] T001 [P] Add labeled period and view controls, data-action buttons, import file input, status/error regions, and control IDs from `contracts/ui.md` to `index.html`
- [X] T002 [P] Add period-aware transaction validation and legacy-data migration to `app.js`; preserve transaction fields `name`, `category`, `amount`, `decimalPlaces` (0 through 15), and unique non-negative `entryOrder`, and assign records without a period to the current local month
- [X] T003 [P] Add responsive styling for period controls, view choices, data-action buttons, and feedback regions in `styles.css`

**Checkpoint**: Shared control markup and period-aware storage are ready for
the user-story behaviors.

## Phase 3: User Story 1 - Select and revisit a month (Priority: P1)

**Goal**: Load and retain the selected month's data, including after refresh.

**Independent Test**: Add transactions in two months, switch between them,
and refresh. Verify each month has isolated data and the selected month is
restored.

### Implementation

- [X] T004 [US1] Bind `#period-input` to validated `MMYYYY` selection, persist and restore the selected period, show only matching monthly transactions and summaries, prevent adding without a valid period, and confirm/discard drafts on period changes in `app.js`

**Checkpoint**: Monthly records and all derived views are isolated by period;
the selected month survives refresh.

## Phase 4: User Story 2 - Switch between monthly and yearly views (Priority: P1)

**Goal**: Switch every transaction and summary view between the selected
month and all months of its year.

**Independent Test**: Add records in several months and years, then switch
the selected period between Monthly and Yearly views. Verify all displayed
records and summaries match the selected scope.

### Implementation

- [X] T005 [US2] Bind `#period-view` to Monthly and Yearly filtering in `app.js`; aggregate transactions and derive totals, balance, chart, and chart text from the active scope while assigning new records to the selected month

**Checkpoint**: Monthly and Yearly views use the same selected period and
update the list and every summary together.

## Phase 5: User Story 3 - Clear the current page without deleting saved data
(Priority: P2)

**Goal**: Reset the visible workspace and saved period preference without
deleting transactions.

**Independent Test**: Clear a populated page, refresh, reselect its former
month, and verify all saved transactions return.

### Implementation

- [X] T006 [US3] Implement `#clear-page` in `app.js` to clear the saved period preference, transaction-entry fields, view selection, displayed transactions, totals, balance, and chart without changing saved transaction records

**Checkpoint**: Clear Page leaves an empty state after refresh while saved
records remain retrievable by selecting their period again.

## Phase 6: User Story 4 - Permanently clear saved data (Priority: P2)

**Goal**: Delete all saved transactions only after explicit confirmation.

**Independent Test**: Cancel the clear-data confirmation and verify data is
unchanged; confirm it and verify all periods are empty while period and view
selection remain.

### Implementation

- [X] T007 [US4] Implement `#clear-data` confirmation and all-period deletion in `app.js`; cancellation or storage failure must preserve existing saved transactions and confirmation must retain the selected period and view

**Checkpoint**: Saved data is removed only after confirmation and all
periods' summaries refresh to zero.

## Phase 7: User Story 5 - Back up and restore transaction data (Priority: P2)

**Goal**: Export all saved transactions and restore a complete validated JSON
backup.

**Independent Test**: Export transactions from multiple periods, import the
backup, and verify every period is restored. Confirm malformed and canceled
imports change no saved data.

### Implementation

- [X] T008 [US5] Implement `#export-json` in `app.js` to export every saved transaction using the exact shape and field rules in `contracts/backup-format.md`, and report download or serialization failures
- [X] T009 [US5] Implement `#import-json` in `app.js` to validate the entire selected file against `contracts/backup-format.md`, request replacement confirmation, preserve current data on invalid input/cancellation/write failure, and refresh the active view only after a successful replacement

**Checkpoint**: Complete backups round-trip all periods; invalid or canceled
imports never replace existing data.

## Phase 8: User Story 6 - Enter transactions and review them in distinct sections
(Priority: P2)

**Goal**: Separate transaction entry from the all-transactions display with
clear headings and a responsive layout.

**Independent Test**: At mobile and desktop sizes, verify the form and list
are separately labeled and usable without horizontal scrolling.

### Implementation

- [X] T010 [US6] Move the all-transactions heading, empty state, and list into a separate labeled section from the entry form in `index.html`, then style both sections responsively in `styles.css`

**Checkpoint**: Entry and review remain visibly distinct and usable at
supported viewport sizes.

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Record the initial implementation validation before the period
control refinement.

- [X] T011 Run `node --check app.js`, validate HTML IDs/ARIA references and CSS structure, and exercise period, yearly, clear, import, and migration flows with the mocked-DOM smoke check; retain real-browser responsive/download checks in `quickstart.md`

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No setup tasks are needed; the current project already
  satisfies the implementation plan.
- **Foundational (Phase 2)**: Complete before any user story.
- **User Stories (Phases 3-8 and 10)**: Each story is a separately
  verifiable increment. Shared `app.js` and `index.html` changes should be
  integrated sequentially to avoid conflicts.
- **Initial validation (Phase 9)**: Completed against the original feature
  scope before the period-control refinement.
- **Final validation (Phase 11)**: Depends on User Story 7 being complete.

### User Story Dependencies

- **US1 (P1)**: Depends on the period-aware model in Phase 2; establishes the
  selected period used by the remaining data flows.
- **US2 (P1)**: Depends on US1's selected-period state.
- **US3 (P2)**: Depends on US1's selected-period preference and display.
- **US4 (P2)**: Depends on the shared saved collection and displayed period.
- **US5 (P2)**: Depends on the period-aware collection and the backup-format
  contract.
- **US6 (P2)**: Depends on the shared UI markup from Phase 2; can be developed
  independently of the storage behavior, but should be integrated after
  control markup to avoid conflicts in `index.html`.
- **US7 (P2)**: Depends on the existing period toolbar; it does not change
  transaction or storage behavior.

### Parallel Opportunities

- T001, T002, and T003 work in separate files and can be implemented in
  parallel using the documented control IDs and data-model contract.
- After Phase 2, the CSS/layout work for US6 can proceed independently from
  storage logic, subject to avoiding concurrent edits to `index.html`.
- US2 through US5 use shared app state and should be integrated sequentially
  even though their acceptance scenarios are independently testable.

## Implementation Strategy

### MVP First

1. Complete Phase 2 (shared controls, period-aware storage, and base styles).
2. Complete US1 to enable safe month selection, persistence, and isolated
   monthly data.
3. Validate US1 with two months and a page refresh.

### Incremental Delivery

1. Add US2 yearly aggregation and verify the selected year's totals.
2. Add US3 and US4 as clearly distinct page-reset and saved-data-delete flows.
3. Add US5 JSON backup/restore with full validation and confirmation.
4. Complete US6 responsive section separation and run the complete quickstart.

## Notes

- `[P]` marks tasks that can proceed in parallel in different files without
  depending on unfinished work.
- Story labels map tasks to their independently testable user journeys.
- Every implementation task names the source file it changes; the final
  validation task references the runnable guide.
- Real-browser viewport, keyboard, and download checks remain documented in
  `quickstart.md`; they were not run because browser validation permission was
  denied during this session.

## Phase 10: User Story 7 - Align and collapse period controls (Priority: P2)

**Goal**: Align the period labels on desktop and let users hide or show both
period controls without changing budget data.

**Independent Test**: At desktop width, verify matching label alignment.
Toggle the controls using pointer and keyboard, verify both hide/show
together, and confirm their state and all period-derived data remain correct.
Refresh while hidden and verify the controls return expanded.

### Implementation

- [X] T012 [US7] Align `.period-toolbar__selection` to its start edge in `styles.css` so labels line up despite different helper-text heights; preserve the mobile stacked layout.
- [X] T013 [US7] Add `#period-controls-toggle` with a visible action name and `aria-controls`/`aria-expanded`, and assign `#period-toolbar-selection` to the controlled region in `index.html`.
- [X] T014 [US7] Wire the period-controls toggle in `app.js` to update the region's hidden state, accessible state, and visible action name without changing period, view, or transaction data.
- [X] T015 [US7] Style the toggle and hidden selection region in `styles.css` to match existing controls and preserve responsive behavior.
- [X] T016 [US7] Run `node --check app.js`, `git diff --check`, and static HTML ID/ARIA and CSS-structure checks for `index.html` and `styles.css`; verify the toggle handler collapses and expands with synchronized state and text.
- [X] T017 [US7] Replace toggle text with a top-right arrow SVG in `index.html` and synchronize its accessible name and hover title with expansion state in `app.js`.
- [X] T018 [US7] Add decorative reset, delete, export, and import SVG icons beside the existing action labels in `index.html`.
- [X] T019 [US7] Style the top-right icon toggle and action icons in `styles.css` while retaining responsive button layouts.
- [X] T020 [US7] Update icon accessibility and interaction requirements in `spec.md`, `plan.md`, `research.md`, `contracts/ui.md`, and `quickstart.md`.
- [X] T021 [US7] Share the original activity chevron SVG, icon class, and rotation styling between the period-controls and activity toggles in `index.html` and `styles.css`, and keep the activity toggle's hover title synchronized in `app.js`.
- [X] T022 [US7] Document matching period/activity disclosure icon behavior in `spec.md`, `contracts/ui.md`, and `quickstart.md`.

**Checkpoint**: Period labels align on desktop, the top-right icon toggle
works accessibly, action icons retain visible labels, and saved budget data
remains unchanged.

## Phase 11: Final Validation

**Purpose**: Verify the added interactions and preserve browser-validation
requirements.

- [X] T023 Run `node --check app.js`, `git diff --check`, and verify both disclosure controls reference the shared chevron class with state-dependent rotation and synchronized accessible names.
- [ ] T024 Run the period-control alignment, keyboard, responsive, refresh, icon, and data-preservation scenarios in Chrome, Safari, Firefox, and Edge at mobile and desktop viewports using `quickstart.md`.
