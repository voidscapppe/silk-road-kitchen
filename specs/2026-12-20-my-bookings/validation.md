# My bookings validation

- [ ] Run `npx tsc --noEmit` with no errors.
- [ ] An empty list leads to booking, and a new receipt survives a reload.
- [ ] Keep booking leaves the order active. Confirming cancellation persists the status and removes the kitchen ticket.
- [ ] The next search can reuse the table. Cancelled records remain visible without a second cancel button.
