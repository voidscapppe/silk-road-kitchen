# My bookings validation

- [x] Run `npx tsc --noEmit` with no errors.
- [x] An empty list leads to booking, and a new receipt survives a reload.
- [x] Keep booking leaves the order active. Confirming cancellation persists the status and removes the kitchen ticket.
- [x] The next search can reuse the table. Cancelled records remain visible without a second cancel button.

## Verification

Eleven rule tests passed. The browser test opened an empty list, confirmed a meal, kept it once, cancelled it and reloaded. Table 3 was usable again. Filling tables 3, 4 and 5 produced a working suggestion for 20:30. Web, iOS and Android JavaScript exports succeeded. No physical device test was performed.
