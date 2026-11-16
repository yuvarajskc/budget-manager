# User Interface Contract: Transaction Management and Branding

## Page identity

- The visible main heading and browser/page title both identify the app as
  **Money Manager**.
- Existing date, balance, transaction entry, list, chart, category totals,
  empty-state, and privacy behavior remain available.

## Transaction list actions

- Every displayed transaction provides an edit action and a remove action.
- Each action is a keyboard-operable button with an accessible name that
  communicates both its purpose and the target transaction.
- Icons are decorative visual indicators; assistive technology receives the
  action name as text.
- Actions remain associated with the correct transaction as the list is
  regrouped or other transactions are edited or removed.

## Editing a transaction

- Activating Edit opens a modal editor for the selected transaction,
  initialized with its current name, category, and amount.
- The user can change only those three transaction fields.
- The category choices are exactly Income, Investment, and Expense.
- Save accepts a trimmed, non-empty name, a supported category, and a finite
  amount greater than zero.
- Invalid values produce a perceivable explanation, retain the editor for
  correction, and leave the saved transaction and all summaries unchanged.
- A valid save updates the selected transaction; it does not add a second
  transaction.
- Cancel discards the draft and leaves the transaction unchanged.
- After save, the list follows category order Income, Investment, Expense;
  transactions within a category retain their original entry order.

## Removing a transaction

- Activating Remove opens a browser confirmation prompt before changing the
  transaction collection.
- Confirm removes only the selected transaction. Cancel leaves it and all
  summaries unchanged.
- After confirmation, the list, category totals, chart, textual totals, and
  net balance reflect the remaining transactions within one second.
- Removing the final transaction restores the empty list and chart states and
  zero category totals and balance.

## Derived views and accessibility

- Category totals, the chart, and net balance are derived from the same
  transaction collection after each successful edit or confirmed removal.
- Existing category labels, colors, ordering, and net-balance status wording
  remain consistent with the base feature.
- Edit and confirmation controls are accessible by keyboard, provide visible
  focus, and work on mobile and desktop without horizontal overflow.
- Validation and action purpose are conveyed in text and do not rely on color
  or icon recognition alone.
