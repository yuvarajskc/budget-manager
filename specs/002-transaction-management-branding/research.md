# Research: Transaction Management and Branding

## Decisions

### Preserve one transaction collection and persist it locally

- **Decision**: Continue using the existing transaction array as the in-page
  source of truth and persist it in browser local storage after each change.
  Use each transaction's unique `entryOrder` value to locate it for editing
  or removal. Keep `entryOrder` unchanged when details are edited, and remove
  only the selected entry when removal is confirmed.
- **Rationale**: The current app already assigns unique, increasing entry
  order values and derives grouping, totals, and the chart from this
  collection. Reusing this identity avoids adding redundant state or changing
  the established within-category order.
- **Alternatives considered**: Identify transactions by their visible names or
  current list indexes. Names can repeat, and grouped-list indexes change
  after edits and removals. Add a second ID field; this is unnecessary for the
  browser-local feature.

### Reuse existing validation and derive all summaries

- **Decision**: Apply the existing add-transaction validation rules to edits:
  trimmed non-empty name, supported category, and finite amount greater than
  zero. Recalculate category totals, net balance, and chart from the
  collection after each successful edit or confirmed removal.
- **Rationale**: Consistent validation prevents edits from introducing
  records that could not be added, while derived views avoid divergent
  mutable totals.
- **Alternatives considered**: Update totals incrementally or maintain
  separate edit-specific rules. Both duplicate logic and increase the chance
  of totals or accepted values diverging from the existing behavior.

### Provide explicit, accessible per-transaction actions

- **Decision**: Render edit and remove as keyboard-operable buttons on every
  transaction. Use inline visual icons with accessible names that identify
  their action and the target transaction; keep the icon itself hidden from
  assistive technology.
- **Rationale**: This provides the requested icon affordance without making
  action meaning depend on visual recognition. It follows the constitution's
  requirements for semantic controls and accessible names without adding a
  library.
- **Alternatives considered**: Unlabeled icon-only controls, which are not
  sufficiently understandable to assistive technology; text-only actions,
  which do not meet the requested icon affordance.

### Edit through a single reusable native dialog

- **Decision**: Provide one reusable native HTML dialog with an edit form
  associated with the selected transaction. Initialize its three fields with
  the selected values, reuse the add form's validation behavior, and provide
  explicit save and cancel actions. Keep an invalid edit open for correction
  and leave transaction state unchanged until a valid save.
- **Rationale**: A single form avoids duplicating the same fields for every
  row, keeps the selected record clear, and supports canceling without
  partially changing the source record. The native dialog supports modal
  interaction and keyboard dismissal without adding a dependency.
- **Alternatives considered**: Duplicate edit forms in every list row, which
  adds repeated markup and focus-management complexity; update the record as
  each field changes, which makes cancellation and validation less reliable;
  add a dialog library, which conflicts with the minimal runtime.

### Confirm removal before changing state

- **Decision**: Use the browser's built-in `window.confirm()` prompt before
  removing the selected transaction. Leave the record unchanged when removal
  is canceled, and update derived views only when removal is confirmed.
- **Rationale**: This is the safe default for an irreversible action in a
  session-local tool, is keyboard accessible through the browser, and matches
  the feature specification without adding custom confirmation UI.
- **Alternatives considered**: Immediate removal with no confirmation,
  increasing the chance of accidental data loss; add a custom confirmation
  dialog or undo history, both beyond the specified scope.

### Update the existing app title in both locations

- **Decision**: Use "Money Manager" as both the visible page heading and the
  browser/page title, replacing the current "Budget overview" heading and
  "Budget Overview" document title.
- **Rationale**: The repository's current labels differ from the user's
  description, but both are generic budget labels. Updating both consistently
  fulfills the intended rename and avoids leaving stale branding in the
  browser tab.
- **Alternatives considered**: Change only the visible heading, which leaves
  the old name in the browser tab; choose another product title, which is
  unnecessary given the user's explicit money-manager direction.

### Retain current app architecture and manual browser validation

- **Decision**: Modify only the existing root-level `index.html`, `styles.css`,
  and `app.js`. Validate JavaScript syntax with Node and use manual acceptance
  checks in the constitution's supported browsers and viewport sizes.
- **Rationale**: The repository is a small static app with no package
  manifest, build process, or test runner. The existing architecture is
  sufficient for this feature and required by the constitution.
- **Alternatives considered**: Add a framework, test tool, build pipeline, or
  new dependency. These add setup and runtime complexity without being
  required to implement the feature.

## Validation Approach

Use the scenarios in [quickstart.md](./quickstart.md) to verify editing each
field, rejected and canceled edits, removal confirmation, exact transaction
selection, list ordering, empty state, and consistency of the list, category
totals, pie chart, and net balance. Also verify keyboard operation, accessible
action names, and responsive layout in the required browsers.

## Resolved Technical Context

The existing application and constitution provide the required platform,
dependencies, state model, and browser support. No unresolved technical
decisions remain.
