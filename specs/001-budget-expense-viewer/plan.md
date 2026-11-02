# Implementation Plan: Budget and Expense Viewer

**Branch**: `001-budget-expense-viewer` | **Date**: 2026-10-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-budget-expense-viewer/spec.md`

## Summary

Deliver a single-page, client-side transaction viewer with a semantic input
form, stable category-grouped transaction list, updating category-total pie
chart, a live net-balance summary, and the current local generation date at the
top of the page. The implementation uses only root-level `index.html`,
`styles.css`, and `app.js`, with one Chart.js CDN script and relative local
asset references. Transactions remain in memory only. The architecture and
validation approach are detailed in [research.md](./research.md) and
[quickstart.md](./quickstart.md).

## Technical Context

**Language/Version**: HTML5, CSS3, and browser-native JavaScript (ES modules are
not required; use broadly supported modern syntax)

**Primary Dependencies**: Chart.js from one CDN script; no other runtime
dependencies

**Storage**: In-memory JavaScript state only; no persistence or backend

**Testing**: Manual acceptance validation in Chrome, Safari, Firefox, and Edge;
keyboard and assistive-technology checks; mobile and desktop viewport checks

**Target Platform**: Modern evergreen desktop and mobile browsers

**Project Type**: Single-page client-side web application

**Performance Goals**: A successful add is reflected in the list, chart,
category totals, and net balance within one second; the generation date is
available on initial page load; no build or startup step is required

**Constraints**: No framework, bundler, transpiler, external build tool, server,
or persistent storage. Load Chart.js from one CDN. Use relative paths for local
assets. A network connection is required to load the chart library.

**Scale/Scope**: One page; three fixed transaction categories; one derived net
balance and one generation date per page session; transaction volume is
limited to the current page session and typical personal use

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Vanilla-first architecture**: PASS. The design contains only semantic
  HTML5, CSS3, browser-native JavaScript, and the permitted single Chart.js CDN
  dependency. No build tooling or framework is introduced.
- **In-memory-only state**: PASS. Transaction state is held for the active page
  only; refresh clears it.
- **Evergreen browser compatibility**: PASS. The plan targets interoperable
  browser APIs and the four browsers named by the constitution.
- **Accessible, responsive interfaces**: PASS. The page includes semantic
  controls, keyboard-operable submission, visible focus, textual chart totals,
  and responsive layouts.
- **Minimalist visual clarity**: PASS. CSS variables define consistent
  category colors and a high-contrast, whitespace-forward visual hierarchy;
  category labels remain textual as well as color-coded.
- **Net balance status**: PASS. The balance is derived from in-memory category
  totals, styled green when non-negative and red when negative, and labeled
  with text so status is not color-only.
- **Generation date**: PASS. The page displays a clearly formatted local
  calendar date at the top; no persistent or external date service is needed.
- **Post-design gate**: PASS. The selected root-level file structure and UI
  contract preserve each constitutional constraint; no exception is required.

## Project Structure

### Documentation (this feature)

```text
specs/001-budget-expense-viewer/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui.md
└── tasks.md                 # Created by /speckit-tasks
```

### Source Code (repository root)

```text
index.html                   # Semantic page, date, balance, form, list, chart and totals
styles.css                   # Design tokens, status colors, layout, responsive rules and focus states
app.js                       # Date initialization, in-memory state, validation, totals, sorting, rendering and chart updates
```

**Structure Decision**: Use the explicitly requested three-file SPA at the
repository root. Keeping markup, presentation, and behavior in separate local
files is clear for this small application and requires no build or module
system. `index.html` references `./styles.css` and `./app.js`; its sole external
script reference is Chart.js from the approved CDN. `app.js` initializes the
top-of-page date from the local calendar at page load and derives the net
balance alongside category totals after each accepted transaction.

The top page header presents the generation date first and a prominent Net
Balance summary. The date is formatted as `YYYY-MM-DD` from local date
components during initialization, avoiding UTC date shifts. The shared
transaction evaluation derives the three category totals once, then uses those
totals for the chart, textual totals, and Net Balance. The balance presentation
is green and explicitly Positive or Balanced when non-negative, and red with a
visible minus sign and Negative label when below zero. The header must remain
legible and fit the mobile single-column layout.

### Runtime Flow

1. On page load, initialize the generation-date text from the current local
   year, month, and day, then initialize the in-memory transaction state and
   empty views.
2. For each submission, validate the name, category, and positive finite
   amount before changing state. Invalid submissions leave all summaries and
   transactions unchanged.
3. After a valid transaction is appended, derive category totals once from the
   transaction collection. Use the result to render the grouped list,
   category-total text, pie chart, and net balance in the same update cycle.
4. Determine balance status from the derived value: negative is red and
   labeled Negative; zero or positive is green and labeled Balanced or
   Positive respectively.

## Complexity Tracking

No constitution violations or unnecessary architectural complexity are
introduced.
