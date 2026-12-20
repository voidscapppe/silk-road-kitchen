# Book a table validation

- [x] Run `npx tsc --noEmit` with no errors.
- [x] Invalid phone numbers, missing names and expired times are rejected.
- [x] Four guests get table 3 on an empty schedule. A full service suggests another slot, with adjacent sittings allowed.
- [x] A table-only booking receives a reference and remains reserved after a reload.

## Verification

Seven Node tests passed. Chromium rejected missing contact details, changed the party and time, then booked table 3. Reloading kept SK-0001 and the next search for four people offered table 4.
