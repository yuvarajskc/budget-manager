# Implementation Plan: Period-Based Budget View

**Branch**: `feature/004-period-controls` | **Date**: 2026-12-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-period-based-budget-view/spec.md`

## Summary

Add a persistent month selector and monthly/yearly filtering to the existing
budget dashboard. Store each transaction with its calendar month, preserve
existing browser-saved transactions by migrating them into the current month,
and derive the transaction list and all summaries from the active view. Add
separate entry and review sections plus clearly named clear, import, and
export actions. Align the period controls and provide an accessible,
transient icon toggle to hide and show them; pair action labels with
decorative icons. Keep all data local and validate complete JSON backups
before replacement.

## Technical Context

**Language/Version**: Semantic HTML5, CSS3, and standard vanilla JavaScript
**Primary Dependencies**: Existing Chart.js 4 CDN for the category pie chart; no new dependencies
**Storage**: Browser local storage; period-tagged transaction collection and a saved selected-period preference
**Testing**: `node --check app.js` and browser verification of period, storage, import/export, confirmation, accessibility, and responsive flows
**Target Platform**: Current Chrome, Safari, Firefox, and Edge on mobile and desktop
**Project Type**: Static client-side web application
**Performance Goals**: Period/view changes update the list, category totals, balance, and chart within one second
**Constraints**: No framework, bundler, server-side application, or additional runtime dependency; preserve local-only data, keyboard access, visible focus, and existing chart text equivalent
**Scale/Scope**: Extend the existing single-page dashboard, transaction storage, and period summaries; no new application or test project

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Vanilla-First Client Architecture**: PASS. Changes use the existing HTML,
  CSS, and vanilla JavaScript; Chart.js remains the only external runtime
  dependency.
- **Browser-Local Transaction Storage**: PASS. All transactions and the
  selected-period preference stay in browser storage, with no server sync.
  The selected period is durable user preference explicitly requested by the
  feature, not transient interaction state. Storage and migration failures
  must be surfaced without overwriting existing data.
- **Evergreen Browser Compatibility**: PASS. Use interoperable browser
  storage, file, dialog, and form APIs already available to supported browsers.
- **Accessible, Responsive Interfaces**: PASS. Use labeled controls and
  sections, keyboard-operable actions, visible focus, and responsive layout;
  retain the chart's textual equivalent.
- **Minimalist Visual Clarity**: PASS. Reuse the current design language and
  distinguish destructive actions with clear labels and confirmation.
- **Runtime and development constraints**: PASS. No build step, backend,
  or dependency is added. JSON import/export is a user-requested local file
  interaction and introduces no remote service.
- **Post-design gate**: PASS. The storage migration, backup format, UI
  controls, and validation guide preserve the same principles and require no
  additional exception.

## Project Structure

### Documentation (this feature)

```text
specs/004-period-based-budget-view/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── backup-format.md
│   └── ui.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html   # Period selector, view choice, collapse toggle, distinct sections, and data actions
styles.css   # Responsive layout, aligned period controls, and toggle styling
app.js       # Period-aware state, storage migration, filtering, summaries, JSON flows, and toggle behavior
```

**Structure Decision**: Keep the existing single-page static application.
The feature adds no source modules or application layers; the current HTML,
CSS, and JavaScript files remain the implementation boundary.

## Complexity Tracking

No constitution violations or additional architectural components are
required.
