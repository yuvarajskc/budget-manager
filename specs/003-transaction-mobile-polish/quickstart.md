# Quickstart: Mobile Transaction and Category Improvements

## Prerequisites

- A current version of Chrome, Safari, Firefox, or Edge.
- A mobile-device emulator or responsive browser tools for portrait and
  landscape viewport checks.
- Node.js for the JavaScript syntax check; no install or build step is
  required.

## Run locally

1. Open the repository's `index.html` in a supported browser.
2. From the repository root, run `node --check app.js` and confirm there is no
   syntax error.
3. Use the scenarios below at mobile portrait, mobile landscape, tablet, and
   desktop sizes.

If local-file restrictions interfere with loading the existing chart, serve
the repository root with a simple static-file server; no server-side app or
build process is required.

## Acceptance scenarios

1. **Consistent portrait cards**: At a narrow portrait viewport, add short and
   long transaction names and amounts. Verify each card aligns its amount at
   the upper right, keeps actions below its details, and has no horizontal
   overflow.
2. **Preserve other card layouts**: Rotate to landscape and check tablet and
   desktop widths. Verify the existing transaction-card layout remains.
3. **Income percentage baseline**: Add Income 1000, Investment 250, and
   Expense 375. Verify totals read `1000 (100%)`, `250 (25%)`, and
   `375 (37.5%)`; confirm each percentage is smaller and visually distinct
   from its amount.
4. **Rounding and values above 100%**: Use totals that produce a fractional
   percentage and a category larger than Income. Verify one-decimal-place
   rounding, no unnecessary trailing zero, and no 100% cap.
5. **No-income percentages**: Add only an Expense and Investment. Verify
   amounts remain visible and percentages show an em dash until positive
   Income exists.
6. **Recalculate percentages**: Edit and remove category transactions. Verify
   the totals and percentages update in the same interaction.
7. **Expense default**: On load and after successfully adding a transaction,
   verify Expense is selected in the new-entry form. Edit a non-Expense
   transaction and verify its actual category remains selected.
8. **Collapse and expand entry form**: In mobile portrait, keyboard-focus the
   activity control and activate it. Verify the entry fields and submit button
   hide while the transaction list, heading, and expand control remain.
   Activate expand and verify the form returns unchanged.
9. **Orientation change**: Collapse the entry form, rotate to landscape, and
   verify the form is visible and the control is absent. Return to portrait
   and verify the form is expanded.
10. **Accessibility**: Check that the activity button's accessible name,
    `aria-expanded`, and controlled-region association reflect its state; its
    keyboard focus is visible. Verify category percentages are readable text.
11. **Browser storage**: Reload after adding transactions and verify they and
    their derived values are restored. Confirm the page communicates that
    transactions are stored only in this browser and are not synced.

## Browser coverage

Repeat the responsive and interaction checks in current Chrome, Safari,
Firefox, and Edge releases. Include at least one narrow portrait viewport, one
mobile landscape viewport, and desktop.
