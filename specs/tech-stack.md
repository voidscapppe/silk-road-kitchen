# Tech stack · U2610278

| Layer | Choice | Reason |
| --- | --- | --- |
| Language | TypeScript, strict | Check dish, table and reservation fields during development |
| App | Expo SDK 58 and React Native | One phone layout for iOS and Android, with a web preview |
| Navigation | Expo Router | File routes for tabs and a separate booking stack |
| Data | Local TypeScript menu and table lists, bundled images | Reproducible prices and seating, independent of a server |
| Storage | @react-native-async-storage/async-storage 2.2 | Persist confirmed and cancelled bookings across restarts on the same device |
| Style | React Native StyleSheet, expo-font, react-native-safe-area-context | Navy on ivory, terracotta actions, Lora headings, DM Sans labels, 18 pt primary labels and buttons at least 56 pt high |
| Checks | TypeScript and the built-in Node test runner | No testing framework or external service needed |

## Data model

See [the class diagram](../docs/uml/class-diagram.png). TypeScript data records and pure functions implement its classes and methods.

- Customer has name and phone.
- Table has number and seats. isFree checks active bookings on the requested date and time.
- Booking has a number, customer, date, time, guests, a table and a status of requested, confirmed or cancelled. It owns at most one PreOrder.
- MenuItem has id, name, category, description, priceUZS and prepMinutes. The photo lookup uses its id.
- An OrderItem links one MenuItem to a positive quantity. Subtotal equals the unit price times quantity.
- PreOrder holds one or more items, a total and kitchenStart. A confirmed reservation with food supplies a local kitchen ticket.

## Demo assumptions

Tashkent uses UTC+5. The restaurant opens daily from 11:00 to 23:00. Each sitting lasts 90 minutes. Choose a start every 30 minutes through 21:30 over the next 14 calendar days. Tables 1 to 5 seat 2, 2, 4, 4 and 6 respectively. The smallest available fit wins. Recipes run in parallel, with up to nine portions per dish. An advance meal needs at least two hours of notice. The table itself can be booked closer to arrival.

## Running

Use Node 24 and npm. Run `npm ci`, then `npx expo start`. Press w for the browser, or scan the QR code in a compatible Expo Go. Run `npx tsc --noEmit` for the type check and `npm test` for the local rules.

## Boundaries

No remote API, database server, payments or real kitchen connection. Storage is local and unencrypted. Use fictitious guest details. On web, use a single tab for the demonstration.
