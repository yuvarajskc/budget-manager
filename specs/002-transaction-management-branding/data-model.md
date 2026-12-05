# Data Model: Transaction Management and Branding

## Transaction

Represents one record stored in the browser's local storage for this device.

| Field | Type | Rules |
|---|---|---|
| `name` | String | Required after trimming surrounding whitespace; the trimmed value is displayed. |
| `category` | Category | Exactly one of `Income`, `Investment`, or `Expense`. |
| `amount` | Positive decimal number | Required, finite, and greater than zero. |
| `decimalPlaces` | Non-negative integer | Derived from the accepted amount input precision and used when calculating displayed totals. |
| `entryOrder` | Non-negative integer | Unique, assigned when the record is first added, and unchanged by edits; preserves ordering within a category and identifies the target transaction for edit and removal. |

### Validation and lifecycle

- A valid edit replaces the selected transaction's name, category, amount, and
  amount precision without creating a second transaction.
- Editing MUST validate the trimmed name, supported category, and finite
  positive amount using the same rules as transaction creation.
- An invalid or canceled edit MUST leave the transaction and all derived views
  unchanged.
- A confirmed removal deletes only the selected transaction. Canceling
  removal leaves it unchanged.
- A category change changes the transaction's group but not its original
  `entryOrder`.
- Transaction state is loaded from and saved to browser local storage after
  each successful add, edit, or removal. It remains local to this browser and
  device; it is not sent to a server or synced across devices.

## Category

The fixed set of category values and display order remain unchanged:

| Category | List order | Semantic color |
|---|---:|---|
| Income | 1 | Green |
| Investment | 2 | Blue |
| Expense | 3 | Red |

Category labels remain available as text. Edited transactions are grouped by
their current category and ordered by their original `entryOrder` within that
category.

## Category Total

Derived from the current transaction collection; not independently mutable or
persisted. Following a saved edit or confirmed removal, each total equals the
sum of the remaining transaction amounts in its category, or zero when that
category has no transactions.

## Net Balance

Derived from category totals as Income minus Investment minus Expense. It is
recalculated after a saved edit or confirmed removal. A zero result is
Balanced, a positive result is Positive, and a negative result is Negative.

## Interaction State

The edit form's open/closed state and selected transaction are transient UI
state only. Before a valid save, changes in the form are a draft and do not
mutate the transaction. Canceling discards the draft. Removal confirmation
does not mutate the collection until confirmed.

## Product Title

"Money Manager" is display text used for both the page's main heading and its
browser/page title. It is not transaction data and has no persisted state.
