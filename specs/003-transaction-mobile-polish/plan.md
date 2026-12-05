# Implementation Plan: Mobile Transaction and Category Improvements

**Branch**: `003-transaction-mobile-polish` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-transaction-mobile-polish/spec.md`

## Summary

Improve transaction-card consistency and activity-panel space usage on mobile
portrait screens, show category percentages relative to total Income, and
default new transactions to Expense. Persist transactions in browser local
storage. Implement the changes in the existing HTML, CSS, and vanilla
JavaScript, leaving desktop and landscape layouts and existing category
behavior intact.

## Technical Context

**Language/Version**: Semantic HTML5, CSS3, and standard vanilla JavaScript
**Primary Dependencies**: Existing Chart.js CDN dependency for the category pie chart; no new dependencies
**Storage**: Browser local storage on the current device; no server or cross-device sync
**Testing**: `node --check app.js` and browser verification at portrait mobile, landscape mobile, tablet, and desktop sizes
**Target Platform**: Current Chrome, Safari, Firefox, and Edge; responsive phone and desktop viewports
**Project Type**: Static client-side web application
**Performance Goals**: Totals and percentages update in the same render as transaction changes; interactions remain immediate
**Constraints**: No framework, bundler, server-side application, or additional runtime dependency; use browser-local storage without server sync, and maintain keyboard accessibility and visible focus
**Scale/Scope**: Existing single-page dashboard; changes limited to transaction presentation, category-total text, new-entry default, and mobile-portrait activity controls

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Vanilla-First Client Architecture**: PASS. Use the existing HTML, CSS, and
  JavaScript; no framework or dependency is added.
- **Local Transaction Storage**: Approved exception. Transactions use browser
  local storage to survive refreshes and browser restarts; activity-collapse
  state remains transient.
- **Evergreen Browser Compatibility**: PASS. Use standard responsive CSS,
  semantic buttons, and browser APIs already used by the app.
- **Accessible, Responsive Interfaces**: PASS. The toggle is keyboard
  operable and exposes its expanded state and controlled region; the layout
  remains usable across orientations and viewport sizes.
- **Minimalist Visual Clarity**: PASS. Reuse existing typography, colors,
  spacing, and icon language; keep category percentages textual.
- **Runtime and development constraints**: PASS. Preserve the existing
  static-page runtime, single approved Chart.js CDN, and manual cross-browser
  validation expectations.

## Project Structure

### Documentation (this feature)

```text
specs/003-transaction-mobile-polish/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html   # Activity section structure and accessible toggle control
styles.css   # Portrait-only card, activity, and category-total presentation
app.js       # Category percentages, Expense default, and transient toggle state
```

**Structure Decision**: Keep the existing single-page structure; the feature
does not justify additional application or test directories.

## Complexity Tracking

Local storage is an approved exception to the in-memory-only principle; see
the updated constitution for the scope and rationale.
