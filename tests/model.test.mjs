import { test } from 'node:test'
import assert from 'node:assert/strict'
import { changeQuantity, itemsFor, total, subtotal, money, menu } from '../src/model.ts'

test('five distinct dishes with real preparation times and integer UZS prices', () => {
  assert.equal(new Set(menu.map(d => d.id)).size, 5)
  assert.ok(menu.every(d => d.prepMinutes > 0 && Number.isInteger(d.priceUZS)))
})

test('a plov and two salads add up to the Friday example', () => {
  const items = itemsFor({ plov: 1, salad: 2 })
  assert.deepEqual(items.map(subtotal), [46000, 36000])
  assert.equal(money(total(items)), '82,000 UZS')
})

test('quantities can be removed, are bounded, and reject fractional portions', () => {
  const cart = changeQuantity({}, 'tea', 10)
  assert.equal(cart.tea, 9)
  assert.deepEqual(changeQuantity(cart, 'tea', 0), {})
  assert.deepEqual(changeQuantity(cart, 'tea', 2.5), cart)
  assert.deepEqual(changeQuantity(cart, 'other', 1), cart)
  assert.equal(total(itemsFor({})), 0)
})

import { times, dates, newDraft, isFree, findFreeTable, createBooking, nextFreeSlot,
  validate, prettyDate, startsAt, tables } from '../src/model.ts'

const now = Date.parse('2026-12-20T09:00:00Z')
const friday = { ...newDraft(now), customer: { name: 'Guest', phone: '+998 00 000 00 00' } }
function fillSlot() {
  const list = []
  for (let i = 0; i < 3; ++i) list.push(createBooking(friday, list, now))
  return list
}

test('restaurant dates, hours and next eligible Friday use Tashkent time', () => {
  assert.equal(dates(Date.parse('2026-12-31T19:00:00Z'))[0], '2027-01-01')
  assert.equal(prettyDate(friday.date), 'Fri, 25 Dec')
  assert.equal(startsAt(friday), Date.parse('2026-12-25T14:00:00Z'))
  assert.equal(newDraft(startsAt(friday)).date, '2027-01-01')
  assert.equal(times[0], '11:00')
  assert.equal(times.at(-1), '21:30')
})

test('block expired slots, after hours, invalid contacts and impossible parties', () => {
  assert.equal(validate(friday, now), '')
  assert.ok(validate(friday, startsAt(friday)))
  for (const update of [
    { time: '22:00' }, { guests: 7 }, { guests: 0 }, { date: '2027-02-01' },
    { customer: { ...friday.customer, phone: '1234abcd' } },
    { customer: { ...friday.customer, name: ' ' } },
  ]) assert.throws(() => createBooking({ ...friday, ...update }, [], now))
})

test('one table per party, smallest fit first, reject conflicts and suggest a retry', () => {
  const list = fillSlot()
  assert.deepEqual(list.map(b => b.table.number), [3, 4, 5])
  assert.equal(findFreeTable(friday, list), undefined)
  assert.equal(findFreeTable({ ...friday, guests: 2 }, list).number, 1)
  assert.throws(() => createBooking(friday, list, now))
  assert.equal(nextFreeSlot(friday, list, now).time, '20:30')
  assert.equal(nextFreeSlot({ ...friday, time: '21:30' }, list, now).date, '2026-12-26')
})

test('90 minutes is bookable, 60 minutes is an overlap in either direction', () => {
  const list = fillSlot()
  for (const time of ['18:00','20:00']) assert.equal(isFree(tables[2], { ...friday, time }, list), false)
  for (const time of ['17:30','20:30']) assert.equal(isFree(tables[2], { ...friday, time }, list), true)
})

import { prepareOrder, kitchenQueue, allowsFood } from '../src/model.ts'
const food = { plov: 1, salad: 2 }

test('two hours is inclusive for food, while a table alone remains available later', () => {
  const cutoff = startsAt(friday) - 120 * 60000
  assert.ok(allowsFood(friday, cutoff))
  assert.equal(allowsFood(friday, cutoff + 1), false)
  assert.throws(() => createBooking(friday, [], cutoff + 60000, food))
  assert.equal(createBooking(friday, [], cutoff + 60000).preOrder, undefined)
  assert.ok(createBooking(friday, [], cutoff, food).preOrder)
})

test('parallel preparation, no empty ticket, and individual quantities for the chef', () => {
  assert.equal(prepareOrder(friday, {}), undefined)
  assert.equal(prepareOrder(friday, { salad: 2 }).kitchenStart, '18:50')
  const booking = createBooking(friday, [], now, food)
  assert.equal(booking.preOrder.total, 82000)
  const tickets = kitchenQueue([booking, createBooking(friday, [booking], now)], now)
  assert.deepEqual(tickets, [{
    reference: 'SK-0001', table: 3, date: '2026-12-25', serve: '19:00', start: '18:00',
    dishes: [{ name: 'Wedding plov', quantity: 1 }, { name: 'Achichuk salad', quantity: 2 }],
  }])
  assert.deepEqual(kitchenQueue([booking], startsAt(friday)), [])
})

import { canCancel, cancelBooking } from '../src/model.ts'

test('cancellation releases the table, removes the ticket and preserves the original receipt', () => {
  const first = createBooking(friday, [], now, food)
  const cancelled = cancelBooking([first], first.number, now)
  assert.equal(first.status, 'confirmed')
  assert.equal(cancelled[0].status, 'cancelled')
  assert.equal(cancelled[0].preOrder.total, 82000)
  assert.equal(kitchenQueue(cancelled, now).length, 0)
  const second = createBooking(friday, cancelled, now)
  assert.equal(second.table.number, 3)
  assert.equal(second.number, 'SK-0002')
  assert.throws(() => cancelBooking(cancelled, first.number, now))
})

test('a started booking and an unknown number cannot be cancelled', () => {
  const first = createBooking(friday, [], now)
  assert.equal(canCancel(first, startsAt(first)), false)
  assert.throws(() => cancelBooking([first], first.number, startsAt(first)))
  assert.throws(() => cancelBooking([first], 'SK-8888', now))
})
