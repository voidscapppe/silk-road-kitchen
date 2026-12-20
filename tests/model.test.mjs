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
