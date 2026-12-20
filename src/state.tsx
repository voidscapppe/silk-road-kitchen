import { createContext, useContext, useState, type ReactNode } from 'react'
import { type Cart, changeQuantity } from './model'

type Store = {
  cart: Cart
  setPortions: (id: string, value: number) => void
}
const Restaurant = createContext<Store | null>(null)

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({})
  function setPortions(id: string, value: number) {
    setCart(current => changeQuantity(current, id, value))
  }
  return <Restaurant.Provider value={{ cart, setPortions }}>{children}</Restaurant.Provider>
}

export function useRestaurant() {
  const store = useContext(Restaurant)
  if (!store) throw new Error('RestaurantProvider is missing')
  return store
}
