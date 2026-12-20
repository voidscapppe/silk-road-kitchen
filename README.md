# Silk Road Kitchen

**U2610278 · Introduction to IT · Lab 13**

Reserve a table at a Tashkent restaurant, order food in advance and keep a confirmation number on the phone. This is a local Expo prototype. The menu is in English and prices are in Uzbek sums.

<p>
  <img width="230" alt="Restaurant home screen" src="docs/screenshots/Home.png">
  <img width="230" alt="Guest menu" src="docs/screenshots/Menu.png">
  <img width="230" alt="Friday dinner receipt" src="docs/screenshots/Booking.png">
</p>

## Hand-drawn design

[View the five-page PDF](docs/U2610278-Design.pdf) or [compare the nine drawings with the app screens](docs/README.md).

The user flow follows a party of four through a Friday reservation at 19:00. The class diagram shows the data attached to each booking. The sequence diagram follows the availability check, the optional kitchen ticket and the return of the confirmation number.

## Run

Use Node.js 24 with npm. From the directory containing package.json run the following commands.

```sh
npm ci
npm run typecheck
npm test
npx expo start
```

Press **w** to open the web version. On a phone, use a compatible Expo Go for SDK 58. The demo saves data locally on the current device or browser origin. Use one tab and fictitious contact details. Clearing storage removes the bookings. No information is sent to a restaurant.

## Reproduce the dinner example

1. On a fresh installation choose **Book a table**. Use Guest and +998 00 000 00 00.
2. The first Friday with enough notice is preselected for four people at 19:00. Choose **Check availability**. Table 3 fits four people.
3. Choose **Review pre-order**, then **+ Add dishes**. Tap + once beside Wedding plov and twice beside Achichuk salad. Choose **Review selected dishes**.
4. Check 46,000 + 36,000 = 82,000 UZS and the 18:00 kitchen start. Choose **Confirm booking**. The first reference is SK-0001.
5. Open **My bookings** and reload. The receipt remains. Choose **Cancel booking** and then **Yes, cancel** to release the table.

To check a full slot, keep three bookings for four guests at the same time. The next request for four at 19:00 suggests 20:30. A guest can skip the food step. Inside the last two hours only the table can be reserved.

## Files and checks

| Location | Purpose |
| --- | --- |
| [Mission](specs/mission.md), [stack](specs/tech-stack.md), [roadmap](specs/roadmap.md) | Project goals, assumptions and links to all five feature folders |
| [Design files](docs/README.md) | Six wireframes, the annotated flow and both UML diagrams |
| [Actual screens](docs/screenshots) | Expo web captures including availability and the retry case |
| [Business rules](src/model.ts) | UZS totals, seating, scheduling, local kitchen tickets and cancellation |
| [Shared state](src/state.tsx) | Temporary selection and AsyncStorage writes |
| [Tests](tests/model.test.mjs) | Eleven reproducible checks, including overlap and food cutoffs |

The JavaScript bundles were exported for web, Android and iOS. Browser interaction checks included the dinner flow, a table-only reservation, both cancellation choices, a reload, a full slot and a retry. Physical device testing remains open.

## Credits

The project uses the course starter and an Expo template. A coding assistant helped prepare the specifications, design references, implementation and tests. The dining room and dish illustrations were AI-generated for this demo. DM Sans and Lora are bundled with their licences under assets/fonts. The local kitchen queue is derived from stored bookings. It simulates the handoff to the chef.

## Course brief

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

### Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."
