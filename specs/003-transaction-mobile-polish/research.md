# Research: Mobile Transaction and Category Improvements

## Decisions

### Keep all changes within the existing static page

- **Decision**: Update the existing page structure, styles, and client-side
  event handling without adding libraries, build tooling, or data storage.
- **Rationale**: The repository is a small vanilla client-side application;
  the requested interactions fit its existing implementation and the project
  constitution disallows frameworks and extra runtime dependencies.
- **Alternatives considered**: Introducing a component framework or a
  persistent setting. Neither is needed for transient presentation behavior
  and both violate project constraints.

### Scope the card and activity changes to narrow portrait viewports

- **Decision**: Apply the new card grid and expose the activity collapse
  control only at the existing mobile-width breakpoint in portrait
  orientation. Keep activity content visible outside that view and restore it
  when the viewport leaves portrait mobile.
- **Rationale**: This preserves the established desktop and landscape layout
  while directly addressing the requested phone layout and screenshot use.
- **Alternatives considered**: Applying the card layout at all viewport sizes
  or allowing the activity to remain hidden after resizing. Both would
  change unrelated layouts or leave content unexpectedly unavailable.

### Calculate percentages from total Income

- **Decision**: Display Income as 100% when its total is positive and display
  each other category as its total divided by total Income, multiplied by
  100. Round to one decimal place and omit unnecessary trailing zeros. Show an
  em dash when Income is zero.
- **Rationale**: This follows the stated salary-as-100% example and provides a
  consistent baseline for category spending.
- **Alternatives considered**: Calculating each category's share of all
  category totals. That would make Income less directly comparable to spending
  and conflict with the stated 100% income baseline.

### Default only the new-transaction category to Expense

- **Decision**: Select Expense when the new-entry form first loads and after a
  successful submission; preserve the actual selected transaction category
  when opening the edit form.
- **Rationale**: This makes frequent expense entry faster without changing
  existing transactions or editing behavior.
- **Alternatives considered**: Changing the edit selector default or defaulting
  every category selector to Expense. The edit selector must represent the
  current transaction, not a new-entry preference.

### Use an accessible, transient activity toggle

- **Decision**: Keep the new-transaction form expanded on initial load. Add a
  keyboard-operable control with a changing accessible label, `aria-expanded`,
  and `aria-controls` for that form only; leave the transaction list visible
  and return the form to expanded whenever the viewport leaves mobile
  portrait.
- **Rationale**: An expanded initial state preserves current behavior. A
  transient collapse keeps the feature scoped to presentation and provides a
  clear way to restore content.
- **Alternatives considered**: Persistent collapse preferences or a control
  available on all screen sizes. Neither is needed for the screenshot use case
  and both expand the feature scope.

## Clarifications

No unresolved requirements remain. Percentage baseline, precision, zero-income
display, target orientation, default form behavior, and collapse reset behavior
are specified in the feature assumptions and requirements.
