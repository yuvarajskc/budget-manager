# User Interface Contract: Mobile Transaction and Category Improvements

## Transaction cards on mobile portrait

- On the existing narrow mobile breakpoint in portrait orientation, the
  transaction amount is aligned at the top right of its card.
- Edit and remove controls are placed in a consistent row below transaction
  details, regardless of name or amount length.
- Names and amounts may wrap or overflow within their own grid areas but must
  not cause horizontal page scrolling or move the action row to a different
  position.
- Desktop, tablet, and mobile landscape retain the existing card layout.

## Category totals

- Each category total is displayed as an amount followed by a parenthesized
  percentage. The percentage uses smaller, subdued badge styling so it is
  visually distinct from the more prominent amount while remaining readable.
- Total Income is 100% when positive. Investment and Expense use their amount
  divided by total Income.
- Percentages are rounded to one decimal place only when needed and may exceed
  100%.
- When total Income is zero, show an em dash for percentages.
- Amounts and percentages update after adding, editing, or removing a
  transaction.

## New-transaction category

- The new-transaction category selector selects Expense on initial load and
  after a successful submission resets the form.
- Opening an edit form continues to select the transaction's current category.

## Activity section

- A collapse/expand button is available only on mobile portrait viewports.
- The new-transaction form starts expanded; collapsing hides only its fields
  and submit button. The transaction list remains visible and usable, and the
  activity heading and control remain visible.
- The button has a programmatic name, `aria-expanded` state, `aria-controls`
  association with the entry form, keyboard operation, and visible focus.
- Expanding restores the entry form without changing transaction data.
- Leaving mobile portrait makes the entry form visible and hides the button;
  the form is expanded if the viewport returns to mobile portrait.
