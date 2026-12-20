# Menu and dish details validation

- [x] Run `npx tsc --noEmit` with no errors.
- [x] All five dishes appear in three groups and each opens its own details.
- [x] One plov and two salads total 82,000 UZS. Removing a dish and limiting quantities work.
- [x] The basket survives navigation to the booking form and back.

## Verification

The Expo web test opened each item, added plov and two salads, visited the booking form and returned. Removing the plov left 36,000 UZS. The three Node tests passed.
