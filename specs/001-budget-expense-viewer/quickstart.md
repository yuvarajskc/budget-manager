# Quickstart: Budget and Expense Viewer

## Prerequisites

- A modern version of Chrome, Safari, Firefox, or Edge.
- Network access for the single Chart.js CDN script.
- No install, build, or application server is required by the planned
  architecture.

## Run locally

1. Open the repository's `index.html` in a supported browser.
2. Confirm the page loads its local `styles.css` and `app.js` files and the
   Chart.js pie chart appears.
3. Complete the scenarios below. Reload the page to verify that session data
   is cleared.

If a browser's local-file restrictions interfere with loading the CDN library,
serve the repository root using any simple static-file server; this does not
add a server-side application or change the required architecture.

## Acceptance scenarios

1. **Successful decimal transaction**: Enter `Salary`, choose `Income`, enter
   `1250.50`, and submit. Verify the entry and the Income total reflect the
   amount and the chart updates within one second.
2. **Category ordering and colors**: Add an Expense, then an Investment, then
   an Income. Verify list order is Income, Investment, Expense regardless of
   entry order; verify category text and matching green, blue, and red anchors
   in the list and chart.
3. **Stable order within categories**: Add two transactions to the same
   category with a different category added between them. Verify the two
   same-category transactions remain in entry order.
4. **Invalid values**: Attempt submission with a blank/whitespace name, a
   blank amount, a non-number, zero, and a negative amount. For each attempt,
   verify a textual explanation appears and no list item or total changes.
5. **Zero-total categories and empty state**: Before adding data, verify list
   and chart empty states. After adding a transaction in one category, verify
   all three textual totals remain present and unused categories show zero.
6. **Net balance states**: With no transactions, verify the balance is zero
   and labeled Balanced in green. Add Income of `100`, Investment of `25`, and
   Expense of `50`; verify a green Positive balance of `25`. Add Expense of
   `25`; verify the zero balance is still green and labeled Balanced. Add an
   additional Expense of `0.01`; verify the balance is `-0.01`, is red, and
   is labeled Negative. Confirm the balance updates within one second after
   each successful addition.
7. **Generation date**: Verify the topmost page content displays the current
   local date in `YYYY-MM-DD` format. Reload the page and confirm the date is
   recalculated while session transactions clear.
8. **Keyboard and assistive technology**: Navigate the form and submit
   without a pointer; verify visible focus, field labels, errors, transaction
   details, textual totals, balance amount and status, and generation date
   are perceivable.
9. **Responsive layout**: Repeat the primary flow at mobile and desktop
   viewport sizes. Verify all controls remain usable and no horizontal
   scrolling is required.
10. **Refresh reset**: Add transactions, reload the page, and verify the list
   is empty and totals return to zero.

## Browser coverage

Repeat the relevant scenarios in current Chrome, Safari, Firefox, and Edge
releases, including at least one narrow mobile-sized and one desktop-sized
viewport per browser.

## Implementation validation record

A JavaScript DOM behavior harness verified the local generation date,
initial zero/Balanced state, positive and negative balance colors and status,
the `-0.01` decimal edge case, category totals, category grouping and
within-category entry order, chart dataset updates, and rejected-input
stability. `node --check app.js` and editor diagnostics for `app.js` and
`styles.css` reported no errors.

The updated header was rendered in headless Firefox at a 390-by-844 mobile
viewport; the date, page heading, balance card, and transaction form remained
readable in a single-column layout. The current environment does not provide
Chrome, Safari, Edge, or the configured Playwright Chromium runtime, so
cross-browser interactive acceptance and a complete keyboard/assistive
technology pass remain necessary before release.
