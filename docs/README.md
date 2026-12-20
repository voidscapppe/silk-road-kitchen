# Silk Road Kitchen · Design

**Introduction to IT · Homework 13 · U2610278**

[Open the five-page hand-drawn design](U2610278-Design.pdf)

The nine drawings below come from three photographed sheets. Each screen and diagram is saved separately. The drawings can be opened next to the corresponding Expo screen.

## 1. Wireframes and user flow

| PDF page | Hand-drawn screen | Running application |
| --- | --- | --- |
| 1 | [Menu](wireframes/menu.png) | [Dish categories and prices](screenshots/Menu.png) |
| 1 | [Dish details](wireframes/dish-details.png) | [Wedding plov](screenshots/Dish.png) |
| 1 | [Book a table](wireframes/book-a-table.png) | [Table 3 available](screenshots/Form.png) |
| 2 | [Pre-order](wireframes/pre-order.png) | [Portions and total](screenshots/Review.png) |
| 2 | [Booking confirmed](wireframes/booking-confirmed.png) | [Receipt SK-0001](screenshots/Booking.png) |
| 2 | [My bookings](wireframes/my-bookings.png) | [Saved reservation](screenshots/Bookings.png) |
| 3 | [User flow](wireframes/user-flow.png) | [Home](screenshots/Home.png) and [alternative time](screenshots/Full.png) |

The guest books a table for four at 19:00 on Friday. One wedding plov and two Achichuk salads cost **82,000 UZS**. If the three suitable tables are occupied from 19:00, the app offers another time, such as 20:30 after a 90-minute sitting.

## 2. UML diagrams

- [Class diagram](uml/class-diagram.png) · Page 4. Each booking reserves one table. An optional pre-order contains one or more items. Each item records a menu dish and a quantity.
- [Sequence diagram](uml/sequence-diagram.png) · Page 5. The service checks availability, accepts the order, prepares a kitchen ticket and returns a booking number. For the 19:00 dinner, the meal must be ordered by 17:00. The longest recipe takes 60 minutes, so cooking starts at 18:00.

The [TypeScript model](../src/model.ts) implements the booking rules. The [tests](../tests/model.test.mjs) check availability, the pre-order deadline, totals, cancellation and table reuse.
