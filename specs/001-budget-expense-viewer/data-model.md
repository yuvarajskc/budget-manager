# Data Model: Budget and Expense Viewer

## Transaction

Represents one transaction entered during the current page session.

| Field | Type | Rules |
|---|---|---|
| `name` | String | Required after trimming surrounding whitespace; the trimmed value is displayed. |
| `category` | Category | Exactly one of `Income`, `Investment`, or `Expense`. |
| `amount` | Positive decimal number | Required, finite, and greater than zero. Decimal input is accepted. |
| `entryOrder` | Non-negative integer | Assigned in increasing order when a transaction is accepted; used to preserve within-category order. |

### Validation and lifecycle

- Invalid input MUST NOT create a transaction or alter derived totals.
- A valid transaction is appended to the in-memory transaction collection and
  remains available until the page is refreshed or closed.
- The feature does not edit, delete, import, or export transactions.
- No transaction value is written to browser storage or sent to a server.

## Category

The fixed set of category values and their display configuration:

| Category | List order | Semantic color |
|---|---:|---|
| Income | 1 | Green |
| Investment | 2 | Blue |
| Expense | 3 | Red |

Category labels MUST remain visible in text wherever category color is used.

## Category Total

Derived from the current transaction collection; it is not independently
mutable or persisted.

| Field | Type | Rules |
|---|---|---|
| `category` | Category | One of the three fixed category values. |
| `amount` | Decimal total | Sum of all accepted transaction amounts in that category; zero when the category has no transactions. |

The three totals feed both the chart and a textual equivalent. The chart's
segment order and color mapping follow the category order and colors above.
Both views MUST be derived from the same current transaction collection.

## Net Balance

Derived value representing the combined balance of current-session
transactions. It MUST NOT be separately persisted or independently mutated.

| Field | Type | Rules |
|---|---|---|
| `amount` | Decimal total | Income total minus Investment total minus Expense total. |
| `status` | Balance state | `Balanced` when amount is zero, `Positive` when greater than zero, or `Negative` when less than zero. |

The value and status MUST be recalculated from the same category totals after
each accepted transaction. Non-negative results use green styling and explicit
positive or balanced text; negative results use red styling and explicit
negative text. Status MUST NOT depend on color alone.

## Generation Date

Represents the local calendar date on which the current page session began.
The date is derived when the page loads, displayed in clear `YYYY-MM-DD`
format at the top of the page, and remains fixed during that session. A page
reload derives a new date from the user's current local calendar.
