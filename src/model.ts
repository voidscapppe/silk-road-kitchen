export type MenuItem = {
  id: string
  name: string
  category: string
  description: string
  priceUZS: number
  prepMinutes: number
}

export const menu: MenuItem[] = [
  { id: 'plov', name: 'Wedding plov', category: 'Mains', priceUZS: 46000, prepMinutes: 60,
    description: 'Lamb, rice, yellow carrots, chickpeas and roasted garlic, slowly cooked in a kazan.' },
  { id: 'manti', name: 'Manti', category: 'Mains', priceUZS: 38000, prepMinutes: 35,
    description: 'Hand-folded dumplings filled with beef, onion and black pepper, steamed until tender.' },
  { id: 'salad', name: 'Achichuk salad', category: 'Sides', priceUZS: 18000, prepMinutes: 10,
    description: 'Thin slices of ripe tomato and onion with fresh herbs and a little green chilli.' },
  { id: 'bread', name: 'Obi non', category: 'Sides', priceUZS: 8000, prepMinutes: 15,
    description: 'A golden round of Uzbek flatbread baked on the hot wall of a clay oven.' },
  { id: 'tea', name: 'Green tea', category: 'Drinks', priceUZS: 12000, prepMinutes: 5,
    description: 'A pot of loose-leaf green tea served with traditional porcelain bowls.' },
]

export type Cart = Record<string, number>
export type OrderItem = { dish: MenuItem, quantity: number }

export function changeQuantity(cart: Cart, id: string, value: number): Cart {
  if (!menu.some(dish => dish.id === id) || !Number.isInteger(value)) return cart
  const next = { ...cart }
  if (value <= 0) delete next[id]
  else next[id] = Math.min(value, 9)
  return next
}

export function itemsFor(cart: Cart): OrderItem[] {
  return menu.filter(dish => cart[dish.id] > 0).map(dish => ({ dish, quantity: cart[dish.id] }))
}

export function subtotal(item: OrderItem) {
  return item.dish.priceUZS * item.quantity
}

export function total(items: OrderItem[]) {
  return items.reduce((sum, item) => sum + subtotal(item), 0)
}

export function money(value: number) {
  return value.toLocaleString('en-US') + ' UZS'
}

export type Customer = { name: string, phone: string }
export type Table = { number: number, seats: number }
export type Slot = { date: string, time: string, guests: number }
export type Draft = Slot & { customer: Customer }
export type PreOrder = { items: OrderItem[], total: number, kitchenStart: string }
export type Booking = Draft & {
  preOrder?: PreOrder
  number: string
  status: 'requested' | 'confirmed' | 'cancelled'
  table: Table
}

export const tables: Table[] = [2, 2, 4, 4, 6].map((seats, i) => ({ number: i + 1, seats }))
const minute = 60_000
const serviceMinutes = 90

function clock(minutes: number) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0')
  return hour + ':' + String(minutes % 60).padStart(2, '0')
}

export const times = Array.from({ length: 22 }, (_, i) => clock(11 * 60 + i * 30))

// All reservations use the restaurant clock even if the phone is elsewhere.
export function startsAt(slot: Pick<Slot, 'date' | 'time'>) {
  return Date.parse(slot.date + 'T' + slot.time + ':00+05:00')
}

export function dates(now = Date.now()) {
  const today = now + 5 * 60 * minute
  return Array.from({ length: 14 }, (_, i) =>
    new Date(today + i * 24 * 60 * minute).toISOString().slice(0, 10))
}

export function prettyDate(date: string) {
  const day = new Date(date + 'T00:00:00Z')
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getUTCDay()]
  const month = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[day.getUTCMonth()]
  return weekday + ', ' + day.getUTCDate() + ' ' + month
}

export function newDraft(now = Date.now()): Draft {
  const days = dates(now)
  // Start at the next Friday dinner that still allows a meal.
  const date = days.find(day => prettyDate(day).startsWith('Fri') &&
    startsAt({ date: day, time: '19:00' }) >= now + 120 * minute)
  return { customer: { name: '', phone: '' }, date: date ?? days[1], time: '19:00', guests: 4 }
}

export function validate(draft: Draft, now = Date.now()): string {
  const { customer, date, time, guests } = draft
  if (!customer.name.trim()) return 'Enter your name.'
  const phone = customer.phone.replace(/[ ()-]/g, '')
  if (!/^\+?\d{9,15}$/.test(phone)) return 'Enter a phone number with 9 to 15 digits.'
  if (!Number.isInteger(guests) || guests < 1 || guests > 6) return 'Choose 1 to 6 guests.'
  if (!dates(now).includes(date) || !times.includes(time) || startsAt(draft) <= now)
    return 'Choose a future time within the next 14 days.'
  return ''
}

export function isFree(table: Table, slot: Slot, bookings: Booking[]) {
  return !bookings.some(b => b.status === 'confirmed' && b.table.number === table.number &&
    Math.abs(startsAt(b) - startsAt(slot)) < serviceMinutes * minute)
}

export function findFreeTable(slot: Slot, bookings: Booking[]) {
  // Tables are ordered from smallest to largest.
  return tables.find(t => t.seats >= slot.guests && isFree(t, slot, bookings))
}

export function nextFreeSlot(slot: Slot, bookings: Booking[], now = Date.now()) {
  for (const date of dates(now)) {
    for (const time of times) {
      const candidate = { date, time, guests: slot.guests }
      if (startsAt(candidate) <= Math.max(now, startsAt(slot))) continue
      if (findFreeTable(candidate, bookings)) return candidate
    }
  }
  return undefined
}

export function allowsFood(slot: Slot, now = Date.now()) {
  return startsAt(slot) - now >= 120 * minute
}

export function prepareOrder(slot: Slot, cart: Cart): PreOrder | undefined {
  const items = itemsFor(cart)
  if (!items.length) return undefined
  const [hour, minutes] = slot.time.split(':').map(Number)
  // Dishes are cooked in parallel.
  const longest = Math.max(...items.map(item => item.dish.prepMinutes))
  return { items, total: total(items), kitchenStart: clock(hour * 60 + minutes - longest) }
}

// A local ticket contains only what the kitchen needs.
export function kitchenQueue(bookings: Booking[], now = Date.now()) {
  return bookings.flatMap(b => {
    if (!b.preOrder || b.status !== 'confirmed' || startsAt(b) <= now) return []
    return [{
      reference: b.number, table: b.table.number, date: b.date, serve: b.time,
      start: b.preOrder.kitchenStart,
      dishes: b.preOrder.items.map(item => ({ name: item.dish.name, quantity: item.quantity })),
    }]
  })
}

export function createBooking(draft: Draft, bookings: Booking[], now = Date.now(), cart: Cart = {}): Booking {
  const error = validate(draft, now)
  if (error) throw new Error(error)
  const table = findFreeTable(draft, bookings)
  if (!table) throw new Error('This slot is full. Please choose a different time.')
  const preOrder = prepareOrder(draft, cart)
  if (preOrder && !allowsFood(draft, now)) throw new Error('Pre-orders need at least two hours of notice.')
  const booking: Booking = {
    preOrder,
    ...draft, customer: { name: draft.customer.name.trim(), phone: draft.customer.phone.trim() },
    number: 'SK-' + String(bookings.length + 1).padStart(4, '0'), table, status: 'requested',
  }
  return { ...booking, status: 'confirmed' }
}

export function canCancel(booking: Booking, now = Date.now()) {
  return booking.status === 'confirmed' && startsAt(booking) > now
}

export function cancelBooking(bookings: Booking[], number: string, now = Date.now()): Booking[] {
  const booking = bookings.find(b => b.number === number)
  if (!booking || !canCancel(booking, now)) {
    throw new Error('Only an upcoming confirmed booking can be cancelled.')
  }
  return bookings.map(b => b.number === number ? { ...b, status: 'cancelled' } : b)
}
