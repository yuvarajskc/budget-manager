# JSON Backup Format Contract

## Purpose

The exported JSON file is a complete, portable backup of the user's saved
transactions across all months. Import accepts the same format as a full
restore; it does not merge records.

## Shape

```json
{
  "version": 1,
  "nextEntryOrder": 2,
  "transactions": [
    {
      "name": "Monthly salary",
      "category": "Income",
      "amount": 4200,
      "decimalPlaces": 0,
      "entryOrder": 0,
      "period": "2026-12"
    },
    {
      "name": "Groceries",
      "category": "Expense",
      "amount": 86.45,
      "decimalPlaces": 2,
      "entryOrder": 1,
      "period": "2026-12"
    }
  ]
}
```

## Field Rules

- `version` MUST be the supported integer format version `1`.
- `nextEntryOrder` MUST be a non-negative integer greater than every
  `entryOrder` in the file.
- `transactions` MUST be an array. An empty array is valid.
- `name` MUST be a non-empty string after trimming whitespace.
- `category` MUST be exactly `Income`, `Investment`, or `Expense`.
- `amount` MUST be a finite JSON number greater than zero.
- `decimalPlaces` MUST be an integer from `0` through `15`.
- `entryOrder` MUST be a unique non-negative integer within the file.
- `period` MUST be a valid `YYYY-MM` string with a four-digit year and a
  month from `01` through `12`.
- Unknown versions, missing required fields, malformed JSON, or any invalid
  record make the entire import invalid; partial import is not allowed.

## Export Behavior

Export contains every saved transaction, regardless of the active month or
view. It does not include transient view mode or the selected-period
preference.

## Import Behavior

The application validates the complete file before requesting replacement
confirmation. If confirmed, the complete imported collection replaces the
saved collection and the current view refreshes. If the user cancels or
validation fails, existing saved transactions remain unchanged. A valid empty
collection clears saved transactions only after confirmation.
