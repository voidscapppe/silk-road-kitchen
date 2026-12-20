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
