# Pre-order and confirmation validation

- [x] Run `npx tsc --noEmit` with no errors.
- [x] At exactly 120 minutes food is allowed. At 119 minutes a table alone can still be booked.
- [x] One plov plus two salads at 19:00 totals 82,000 UZS, with a kitchen start of 18:00.
- [x] Changing quantities updates the total. A successful confirmation keeps the ticket and clears the draft.

## Verification

Nine rule tests passed, including the two-hour boundary and the kitchen ticket. In Chrome the Friday review changed from 82,000 to 64,000 UZS when one salad was removed, then back to 82,000 UZS. The receipt and 18:00 start survived a refresh. The basket was empty afterwards.
