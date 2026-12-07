# Data Model: Period-Based Budget View

## Transaction

One record entered in the dashboard and retained in the browser-local saved
collection.

| Field | Type | Rules |
|---|---|---|
| `name` | String | Required after trimming surrounding whitespace. |
| `category` | Category | Exactly one of `Income`, `Investment`, or `Expense`. |
| `amount` | Positive decimal number | Finite and greater than zero. |
| `decimalPlaces` | Non-negative integer | Precision associated with the accepted amount; from 0 through 15. |
| `entryOrder` | Non-negative integer | Unique across the saved collection; preserves ordering within categories. |
| `period` | `YYYY-MM` string | A valid four-digit calendar year and month from `01` through `12`. |

Transactions are displayed in the existing fixed category order and by
`entryOrder` within each category. An edit changes the transaction in its
original period. A new transaction belongs to the month selected in the
period field, even when the display is in Yearly view.

## Saved Transaction Collection

The collection is the source of truth for all monthly and yearly transaction
views. Category totals, net balance, chart values, and the chart's textual
equivalent are derived from the filtered transaction records and are not
stored independently.

| Field | Type | Rules |
|---|---|---|
| `version` | Positive integer | Identifies the local saved-data format; current local format is version `2`. |
| `nextEntryOrder` | Non-negative integer | Greater than every existing `entryOrder`; advances after a new transaction. |
| `transactions` | Transaction array | Contains all records across every period. |

## Selected Period

The user's current month selection, kept separately from transaction records.

| Field | Type | Rules |
|---|---|---|
| `value` | `MMYYYY` string or empty | Six digits for a valid month and four-digit year, or empty after Clear Page. |

On page load, a valid saved period is restored. Without one, the field is
blank and no period data is displayed. Clear Page empties and removes this
preference; Clear Saved Data leaves it unchanged.

## View Selection

Transient choice between Monthly and Yearly presentation. The default on page
load is Monthly.

- **Monthly** filters transactions whose `period` exactly matches the
  selected month and year.
- **Yearly** filters transactions whose `period` has the selected
  four-digit year and identifies each transaction's month in the list.
- A view with no matching records shows an empty transaction state and zero
  totals and balance; the chart and its textual equivalent reflect no data.

## Period Controls Expansion

Transient presentation state controlling whether the period input and view
selector are visible. Controls start expanded after every page load. Changing
this state does not affect the selected period, view, saved transactions, or
derived summaries.

## Migration

The legacy saved format contains transactions without a `period`. On first
load without a period-aware saved collection, assign each valid legacy
transaction to the current local month while preserving its name, category,
amount, decimal precision, and `entryOrder`. Write the migrated collection
to the new storage key before removing the legacy copy. If parsing,
validation, or writing fails, report the failure and do not overwrite or
delete the legacy data. If legacy-copy removal fails after a successful
migration, report the retained duplicate and keep the new collection
authoritative.

## Import and Export

JSON backup records use the same transaction fields and collection invariants
as the saved model. Import validates the complete file, including supported
categories, finite positive amounts, decimal precision, valid periods,
unique entry order, and a consistent `nextEntryOrder`, before confirmation
and replacement. Export includes all periods, not only the active view.

## Clear Operations

- **Clear Page** resets visible period, entry fields, view selection, list,
  totals, balance, and chart. It deletes no transactions.
- **Clear Saved Data** requires confirmation and deletes every transaction.
  The active period and view selection remain selected and display zero
  totals.
