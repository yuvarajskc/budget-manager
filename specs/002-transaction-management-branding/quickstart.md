# Quickstart: Transaction Management and Branding

## Prerequisites

- A current version of Chrome, Safari, Firefox, or Edge.
- Network access for the existing Chart.js CDN chart.
- Node.js for the JavaScript syntax check; no install or build step is
  required.

## Run locally

1. Open the repository's `index.html` in a supported browser.
2. Verify the visible heading and browser/page title both say **Money
   Manager**.
3. Use the manual scenarios below. Reload the page to confirm transactions
   remain available from browser storage.
4. From the repository root, run `node --check app.js` and confirm there is no
   syntax error.

If browser local-file restrictions interfere with loading the chart, serve
the repository root with a simple static-file server; no server-side app or
build process is required.

## Acceptance scenarios

1. **Actions on every transaction**: Add at least one Income, Investment, and
   Expense. Verify each row has edit and remove icons, their accessible names
   identify the action and transaction, and each control is keyboard
   operable.
2. **Edit all three fields**: Add an Income named `Salary` with amount
   `1250.50`. Edit its name, category to Investment, and amount to `900.25`.
   Save and verify the row appears under Investment, no duplicate exists,
   category totals and chart are recalculated, and the net balance is correct
   within one second.
3. **Preserve within-category order**: Add two transactions in the same
   category with another category between them. Change one transaction's
   category. Verify category grouping is Income, Investment, Expense and the
   remaining same-category entries retain their original order.
4. **Reject invalid edits**: Try an empty and whitespace-only name, an empty
   amount, zero, a negative amount, and a non-numeric amount. Verify each
   invalid edit is explained and does not change the saved transaction or
   any totals.
5. **Cancel an edit**: Change values in the editor and cancel. Verify the
   original transaction and summaries are unchanged.
6. **Cancel removal**: Activate Remove and cancel the confirmation. Verify
   the transaction and all summaries are unchanged.
7. **Confirm removal**: Confirm removal for a transaction when others remain.
   Verify only that transaction is removed and the list, category totals,
   chart, and net balance reflect the remaining records within one second.
8. **Remove the last transaction**: Remove all remaining transactions.
   Verify the empty-list and chart messages return and each category total
   and the net balance show zero.
9. **Keyboard and assistive technology**: Navigate the list actions, edit
   fields, save/cancel, and removal confirmation without a pointer. Verify
   visible focus, accessible names, labeled fields, and perceivable
   validation.
10. **Responsive layout**: Repeat the edit and removal flows at mobile and
    desktop viewport sizes. Verify all controls remain usable without
    horizontal scrolling.
11. **Session-only data**: Add and edit a transaction, reload the page, and
    verify the list is empty and all derived values return to zero.

## Browser coverage

Repeat the relevant scenarios in current Chrome, Safari, Firefox, and Edge
releases, at both mobile-sized and desktop-sized viewports.
