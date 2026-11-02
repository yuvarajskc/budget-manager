# Research: Budget and Expense Viewer

## Decisions

### Three-file, root-level single-page structure

- **Decision**: Place `index.html`, `styles.css`, and `app.js` at the project
  root and link the local files with relative paths.
- **Rationale**: This is the requested organization and suits a single-page
  client-only feature without introducing a build pipeline.
- **Alternatives considered**: A framework-based component structure or
  `src/` hierarchy. Both add indirection or tooling without value at this
  feature's scope and would conflict with the project constitution.

### Browser-native state and calculations

- **Decision**: Keep an in-memory array of transaction records in `app.js`.
  Derive grouped display order and category totals from that source of truth.
- **Rationale**: The feature has no persistence requirement, and deriving
  views from one state source avoids desynchronization between the list, chart,
  and totals.
- **Alternatives considered**: Browser storage or server-side persistence.
  Both conflict with the constitution's explicit refresh-clears-data behavior.

### One Chart.js CDN dependency

- **Decision**: Load Chart.js from a single CDN script in `index.html` and
  maintain one pie chart instance for the page lifetime. Update its category
  labels, values, and color mapping from derived totals after each valid add.
- **Rationale**: Chart.js is expressly approved by the constitution and
  requested for the visualization. Updating one instance keeps the chart in
  sync without repeatedly creating charts.
- **Alternatives considered**: A custom canvas/SVG chart or other charting
  libraries. A custom chart adds unnecessary charting code; another library
  violates the single-library constraint.

### Accessible list and chart summary

- **Decision**: Keep the transaction list and a textual three-category total
  summary as the authoritative readable outputs. Give form fields visible
  labels, expose input errors in text, and ensure keyboard focus is visible.
- **Rationale**: Color alone and chart graphics alone cannot communicate the
  feature's meaning accessibly. Text makes category, errors, and totals
  available independently of the graphic.
- **Alternatives considered**: Relying only on colored badges, visual chart
  labels, or tooltips. These do not provide equivalent information to all
  users.

### Currency-neutral amount display

- **Decision**: Display entered amounts as numbers without adding an assumed
  currency symbol or selecting a currency. Keep decimal input and totals
  consistent across the list, chart summary, and chart.
- **Rationale**: The specification requires decimal values but does not define
  a currency, locale, or conversion behavior.
- **Alternatives considered**: Hard-code a currency symbol or conversion.
  Either invents financial context not requested by the user.

### Derived net balance and textual status

- **Decision**: Derive net balance from the same category totals displayed to
  the user: Income minus Investment minus Expense. Recompute after a valid
  transaction and display the amount with an explicit status label. Use green
  styling for values at or above zero and red styling for values below zero.
- **Rationale**: Derivation keeps the balance consistent with the existing
  single source of truth and prevents a separate mutable balance from drifting.
  Text labels preserve meaning for users who do not perceive the colors.
- **Alternatives considered**: Store or independently increment a balance.
  This duplicates state and risks discrepancies, especially with category
  totals. Use color alone to express status; this conflicts with accessibility
  requirements.

### Local generation date

- **Decision**: At page initialization, format the current local calendar date
  as `YYYY-MM-DD` and display it in the topmost page region. Recalculate on
  reload; keep it fixed during the current page session.
- **Rationale**: The value is a page-generation context, not transaction data,
  and the user's local date avoids UTC boundary shifts near midnight.
- **Alternatives considered**: Store the date or retrieve it from a service.
  Persistence is unnecessary, while an external clock service adds a
  dependency and can disagree with the local calendar.

## Validation Approach

Use the spec's acceptance scenarios and [quickstart.md](./quickstart.md) to
validate input rejection, stable category ordering, matching list/chart colors,
immediate category totals and net balance, positive/zero/negative balance
states, page-load date accuracy, accessibility, refresh-reset behavior, and
responsive layout. Run the browser checks on the constitution's required
evergreen browsers.

## Resolved Technical Context

No open technical decisions remain for implementation planning. The CDN is a
runtime network dependency for chart rendering; the local page and assets do
not require a server or build step.
