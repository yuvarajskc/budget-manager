# Quickstart: Period-Based Budget View

## Prerequisites

- A current version of Chrome, Safari, Firefox, or Edge.
- Node.js for the JavaScript syntax check; no install or build step is
  required.
- Browser storage enabled and internet access if the Chart.js CDN is not
  already cached.

## Run locally

1. Open the repository's `index.html` in a supported browser.
2. From the repository root, run `node --check app.js` and confirm there is no
   syntax error.
3. Use the scenarios below at mobile portrait, mobile landscape, tablet, and
   desktop sizes. If local-file restrictions interfere with browser storage or
   loading the chart, serve the repository root with a simple static-file
   server; no server-side app or build process is required.

## Acceptance scenarios

1. **Select month**: Enter a valid `MMYYYY` period. Add transactions and
   verify the list, category totals, balance, chart, and chart text update
   for that period.
2. **Separate months**: Select a second month and add different transactions.
   Switch between months and verify that each monthly view shows only its
   own records.
3. **Retain selection**: Refresh after selecting a month. Verify the period
   and its transactions are restored.
4. **Validate period**: Try an invalid month such as `132026` and an
   incomplete value. Verify an understandable error and no data loss.
5. **Yearly view**: Add records in several months of one year and another
   year. Switch to Yearly and verify the list and every summary include only
   the selected year. Switch back to Monthly and verify the selected month
   alone is shown.
6. **Entry month in Yearly view**: Select a month, switch to Yearly, add a
   transaction, then return to Monthly. Verify it was saved in the selected
   month.
7. **Unsaved draft on period change**: Start a transaction, change the
    period, and cancel the discard prompt. Verify the previous period and draft
    remain. Confirm a second period change and verify the draft is cleared.
8. **Clear Page**: Save transactions, activate Clear Page, and verify the
   period, form, list, chart, totals, and balance reset. Refresh and verify
   the page remains clear; select the old month and verify its transactions
   return.
9. **Clear Saved Data**: Cancel the confirmation and verify data remains.
   Confirm it and verify transactions from multiple periods are gone while
   the selected period remains.
10. **JSON backup round trip**: Export data from multiple periods. Confirm the
   file contains every period, import it, and verify each period's records
   and summaries. Cancel replacement once and verify current data remains.
11. **Invalid import**: Try malformed JSON and a structurally valid file with
    an invalid period, amount, category, or duplicate order. Verify an error
    and no changes to saved data.
12. **Legacy migration**: With a valid pre-feature saved dataset and no
    period-aware dataset, load the page and select the current month. Verify
    every legacy transaction appears there with its prior details and order;
    verify migration does not proceed if writing the new dataset fails.
13. **Distinct sections and controls**: Verify transaction entry and
    transaction display are separately labeled. Use keyboard navigation to
    operate each action and confirm visible focus and accessible names.
14. **Responsive layout**: Repeat primary flows at narrow portrait, mobile
    landscape, and desktop sizes. Verify both sections remain usable without
    horizontal scrolling.
15. **Storage failure**: Deny or exhaust browser storage and verify the
    application reports the failure and does not claim that changes were
    saved.
16. **Period control alignment**: At desktop width, confirm the Month and
     year and View labels start at the same vertical position.
17. **Collapse period controls**: Use pointer, Enter, and Space on the
     top-right arrow button to hide and show the period and view controls.
     Confirm its accessible name and `aria-expanded` state match, saved-data
     actions remain visible, and the selected period, transactions, totals,
     and chart are unchanged.
18. **Default expanded state**: Refresh while controls are hidden and confirm
     they return expanded.
19. **Responsive toggle**: Repeat at a narrow mobile viewport and confirm the
     toggle and controls are usable without horizontal overflow.
20. **Action icons**: Confirm clear, export, and import actions display icons
     next to their visible text labels and remain keyboard-operable.
21. **Consistent disclosure icons**: At a narrow mobile viewport, compare the
     activity and period-controls chevrons. Confirm they match in size and
     rotate consistently with their expanded state and accessible action name.

## Browser coverage

Repeat the primary period, storage, and responsive checks in current Chrome,
Safari, Firefox, and Edge releases. Include one narrow portrait viewport, one
mobile landscape viewport, and desktop. Include the period-control alignment,
toggle keyboard operation, expanded default, and data-preservation scenarios.
