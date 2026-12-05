# Data Model: Mobile Transaction and Category Improvements

## Transaction

Existing current-session transaction; no persisted data model changes.

| Field | Type | Rules |
|---|---|---|
| `name` | String | Existing trimmed, non-empty transaction name. |
| `category` | Category | One of `Income`, `Investment`, or `Expense`; a new transaction defaults to `Expense`. |
| `amount` | Positive decimal number | Existing finite amount greater than zero. |
| `decimalPlaces` | Non-negative integer | Existing accepted input precision, used when formatting category totals. |
| `entryOrder` | Non-negative integer | Existing ordering and transaction identity. |

## Category Total and Percentage

Derived from the existing transaction collection and not independently stored.

| Value | Derivation | Display |
|---|---|---|
| Category total | Sum of all amounts in that category | Existing formatted amount |
| Income percentage | 100 when Income total is positive | `100%` |
| Investment percentage | Investment total / Income total × 100 | Up to one decimal place; omit insignificant trailing zero |
| Expense percentage | Expense total / Income total × 100 | Up to one decimal place; omit insignificant trailing zero |
| Any percentage with zero Income | Not defined | Em dash (`—`) |

Percentages update whenever existing transaction operations update category
totals. They are never capped at 100%.

## Activity Section State

Transient user-interface state only; it is not transaction data and is not
stored in browser storage.

| State | Behavior |
|---|---|
| Expanded | Activity form and transaction list are visible. This is the initial state. |
| Collapsed | On mobile portrait only, the form and list are hidden while the section heading and expand control remain available. |
| Viewport leaves mobile portrait | Activity content becomes visible and the control state returns to expanded. |

## Transaction Card Presentation

On mobile portrait, transaction details and amount share the top grid row, with
the amount aligned to the top right. Edit and remove actions occupy a
consistent row below the details. Other viewports retain the existing
presentation.
