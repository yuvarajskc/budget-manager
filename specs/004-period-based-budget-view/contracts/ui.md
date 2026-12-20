# Period-Based Budget View UI Contract

## Period and View

- Provide a labeled period text field with the placeholder `MMYYYY`.
- Accept a valid six-digit month-and-year value; explain invalid values
  without changing saved transactions or the active view.
- Activate a complete valid value when entered; an incomplete value must not
  replace the active period.
- Keep the selected period after refresh. A blank selection shows the empty
  workspace.
- Do not allow transaction submission while no valid period is selected.
- Provide accessible Monthly and Yearly choices. Monthly uses the selected
  month; Yearly uses all months of the selected year and identifies the month
  on each listed transaction.
- A new transaction is assigned to the month in the period field regardless
  of the active view.
- If a period change would discard an unsaved transaction draft, ask for
  confirmation; cancellation keeps the previous period active.
- Align the Month and year and View labels at the same vertical position on
  desktop.
- Provide a top-right arrow icon toggle that hides and shows the period and
  view controls together. Saved-data actions remain visible in either state.
- The icon button exposes its controlled region and expanded state, updates
  its accessible name and hover title between **Hide period controls** and
  **Show period controls**, and is operable by keyboard. Controls start
  expanded after refresh.
- Saved-data action buttons display decorative icons alongside their existing
  visible text labels; the icons do not replace accessible names.
- The activity disclosure control uses the same chevron icon, size, and
  expanded/collapsed direction as the period-controls toggle; its accessible
  name and hover title describe its current action.
- Toggling controls does not change the selected period, view, transactions,
  totals, or chart.

### Period-toolbar control IDs

- `#period-controls-toggle`: visible toggle button.
- `#period-toolbar-selection`: controlled region containing `#period-input`
  and `#period-view`.
- `#period-error`: validation feedback for `#period-input`.
- `#period-required`: entry-form notice shown when no period is selected.

## Page Sections

- Present transaction entry and the all-transactions display in separately
  labeled sections.
- Keep category totals, net balance, chart, and textual chart equivalent
  synchronized with the currently displayed transactions.

## Data Actions

- **Clear Page** resets the selected period, entry fields, view, transaction
  display, totals, balance, and chart, but keeps all saved transactions.
- **Clear Saved Data** opens a confirmation explaining that all locally saved
  transactions across all periods will be deleted. Cancel makes no changes.
- **Export JSON** offers a backup containing all saved periods.
- **Import JSON** validates the entire file before confirmation; confirmation
  replaces saved records, while cancellation or invalid input preserves them.
  A successful non-empty import selects the latest imported period in yearly
  view so the restored transactions are immediately visible. If an unsaved
  transaction draft exists, confirmation explains that it will be cleared.
- Every action has a clear visible name. If presented as an icon-only action,
  it also has an accessible name and a visible-on-hover description.
- The period toolbar actions use `#clear-page`, `#clear-data`,
  `#export-json`, `#import-json`, `#import-file`, and `#data-status`.
- Decorative action icons are hidden from assistive technology; the visible
  button labels remain the accessible names.

## Accessibility and Feedback

- Inputs and view choices have programmatically associated labels.
- All controls work by keyboard and show visible focus.
- Validation, confirmation, storage, import, and export outcomes are
  communicated to the user.
- No chart-only information is introduced; totals remain available as text.
- The page remains usable on mobile and desktop without horizontal overflow.
