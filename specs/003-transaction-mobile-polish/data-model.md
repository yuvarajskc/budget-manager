# Data Model: Mobile Transaction and Category Improvements

## Transaction

Existing transaction persisted in browser local storage on this device.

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
| Expanded | The new-transaction form is visible. This is the initial state; the transaction list is independently visible. |
| Collapsed | On mobile portrait only, the new-transaction form is hidden while the transaction list, section heading, and expand control remain available. |
| Viewport leaves mobile portrait | The new-transaction form becomes visible and the control state returns to expanded. |

## Persisted Transaction State

The versioned browser-local record stores the transaction collection and the
next entry-order value. It is not sent to a server or synchronized across
devices. If saved data is malformed or unavailable, the app reports the
problem and avoids overwriting the existing saved value.

## Transaction Card Presentation

On mobile portrait, transaction details and amount share the top grid row, with
the amount aligned to the top right. Edit and remove actions occupy a
consistent row below the details. Other viewports retain the existing
presentation.
