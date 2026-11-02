# User Interface Contract

## Page structure

The single page exposes these regions in a logical reading order:

1. Generation date as the topmost page content, followed by a page heading
   identifying the budget and expense viewer.
2. A prominent Net Balance summary with its amount and positive, balanced, or
   negative textual status.
3. Transaction entry form with labeled transaction name, category, and amount
   fields and a prominent **Add Transaction** submit control.
4. Transaction list with an understandable empty state before the first
   transaction.
5. Category totals in readable text and a pie chart with an understandable
   empty or zero-data state.

## Generation date behavior

- The date appears before the page heading and all other page content.
- The displayed date is the user's current local calendar date in
  `YYYY-MM-DD` format.
- The date is established for each page load and is not transaction data.

## Net balance behavior

- Net Balance equals Total Income minus Total Investments minus Total Expenses.
- The balance and its status update within one second after each valid
  transaction and equal zero when no transactions exist.
- A positive balance is styled green and labeled **Positive**; a zero balance
  is styled green and labeled **Balanced**.
- A negative balance is styled red, includes a visible minus sign, and is
  labeled **Negative**.
- The textual status communicates meaning independently of color.

## Input and submission behavior

- The category selector exposes exactly `Income`, `Investment`, and
  `Expense`.
- A submission is accepted only for a non-whitespace name, one valid category,
  and a finite amount greater than zero.
- Invalid submissions provide a textual, perceivable explanation, preserve
  existing data, and do not update the list or chart.
- Valid submissions add one transaction, clear the entry fields, and update
  the list, all three totals, chart, and Net Balance within one second.
- Form submission is operable with keyboard as well as pointer input.

## List behavior

- Transactions are grouped in the strict order Income, Investment, Expense.
- Within each group, transactions remain in entry order.
- Every transaction exposes its name, category text, and amount.
- Category visual anchors use green for Income, blue for Investment, and red
  for Expense. Text labels communicate category independently of color.

## Chart and totals behavior

- The pie chart represents the sum for each of the three categories.
- Chart colors map Income to green, Investment to blue, and Expense to red.
- A textual summary exposes each category total, including zero totals.
- After a valid transaction, the chart and textual summary show totals derived
  from the same transactions shown in the list.
- With no transactions, the page communicates that there is no data rather
  than implying a non-zero category value.

## Accessibility and responsive behavior

- Every field has a programmatic and visible label.
- Keyboard focus is visible; controls are reachable and operable without a
  pointer.
- Errors, category identity, and totals are available as text and are not
  communicated by color alone.
- The layout adapts to narrow mobile and wider desktop viewports without
  horizontal scrolling.

## Session behavior

Transactions exist only for the current page session. Refreshing or reopening
the page starts with an empty transaction list and zero category totals.
