# Research: Period-Based Budget View

## Decisions

### Keep the current client-only architecture

- **Decision**: Implement period selection, storage, summaries, and file
  actions in the existing HTML, CSS, and vanilla JavaScript application.
- **Rationale**: The repository is a static single-page application with no
  build system or server, and its constitution permits no new runtime
  dependency.
- **Alternatives considered**: Add a framework, server, or database. Rejected
  because none is needed for local period grouping or portable backup files
  and each would violate or expand the approved runtime.

### Store transactions with normalized calendar periods

- **Decision**: Keep one saved transaction collection and attach a
  `YYYY-MM` period to every record. Derive monthly views by exact period and
  yearly views by matching the year prefix.
- **Rationale**: This preserves one ordered collection for existing editing,
  deletion, and category summaries while making period membership explicit
  and exportable.
- **Alternatives considered**: Maintain separate independently mutable
  summaries or a separate collection per month. Rejected because totals and
  charts must remain derived from the same transaction set and copying
  records between collections risks inconsistency.

### Migrate legacy records without risking the only saved copy

- **Decision**: When no period-aware dataset exists, assign legacy saved
  transactions to the current local calendar month and write the migrated
  dataset under a new storage key. Remove the legacy key only after the new
  dataset has been written successfully.
- **Rationale**: Existing transactions have no date; assigning a single
  explicit default month preserves them without fabricating a date or
  discarding their ordering. Retaining the old key until the new write
  succeeds prevents a failed migration from deleting the only saved copy.
- **Alternatives considered**: Silently drop legacy records, spread them
  across unknown months, or overwrite the legacy key in place. Rejected
  because their actual periods cannot be inferred and failed migration must
  not destroy the only saved copy.

### Treat the selected period as a saved preference

- **Decision**: Persist the selected `MMYYYY` period independently from the
  transaction collection. Clear Page removes that preference; clearing saved
  transactions does not.
- **Rationale**: The user explicitly requires the period to survive refresh,
  while Clear Page is defined to reset the entire visible workspace without
  deleting transactions.
- **Alternatives considered**: Keep selection only in memory or infer it from
  the newest transaction. Rejected because refresh would lose the user's
  context or select an unexpected period.

### Validate imports before confirming replacement

- **Decision**: Accept only the documented versioned JSON backup shape,
  validate every record and period before asking for replacement
  confirmation, then replace the complete saved collection atomically from
  the user's perspective.
- **Rationale**: A backup restore is more predictable than an ambiguous
  merge, and full validation before writing protects existing records from
  malformed or partially valid files.
- **Alternatives considered**: Merge transactions or accept partial files.
  Rejected because the existing format has no stable cross-import identity
  for duplicate detection and partial acceptance could silently produce an
  incomplete restore.

### Keep view mode transient

- **Decision**: Default to Monthly view on page load; retain the selected
  month, but do not persist the monthly/yearly toggle.
- **Rationale**: The feature requires period retention, not view-mode
  retention, and Monthly is the clearest default for transaction entry.
- **Alternatives considered**: Persist both choices. Rejected as unnecessary
  durable interface state beyond the specified need.

### Use iconography without sacrificing accessible names

- **Decision**: Place a chevron icon button at the toolbar's top right, update
  its accessible name and expanded state together, and pair decorative SVG
  icons with visible text on saved-data actions. Start expanded on each page
  load.
- **Rationale**: The icon button saves space while its changing accessible
  name makes the action clear to assistive technology. Visible text on the
  other actions avoids ambiguous icon-only controls. Transient state avoids
  adding storage behavior.
- **Alternatives considered**: Persisting the collapsed state or replacing
  action labels with icon-only buttons. Rejected because persistence was not
  requested and visible action text is clearer.

## Repository Findings

- The application has a single `app.js`, `index.html`, and `styles.css`, with
  no package manifest or automated test suite.
- `app.js` already persists versioned transaction data in browser local
  storage, validates loaded records, reports storage failures, and derives
  category totals, net balance, chart values, and textual totals from one
  in-memory collection.
- Transactions currently have a globally unique `entryOrder`, name,
  category, amount, and decimal precision, but no period.
- The app already uses native confirmation prompts for transaction removal,
  a native edit dialog, and a Chart.js CDN. No new dependencies are needed.
- The selected period is a user-requested durable preference; all other
  interface state remains transient.
