import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import {
  type Booking, type Cart, type Draft, cancelBooking, changeQuantity, createBooking, newDraft,
} from './model'
import { Button, s } from './ui'

type Store = {
  cart: Cart
  setPortions: (id: string, value: number) => void
  draft: Draft
  setDraft: (draft: Draft) => void
  bookings: Booking[]
  confirm: (withFood: boolean) => Promise<Booking>
  cancel: (number: string) => Promise<void>
  busy: boolean
}

const key = 'silk-road-kitchen.bookings.v1'
const Restaurant = createContext<Store | null>(null)

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({})
  const [draft, setDraft] = useState<Draft>(() => newDraft())
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const writing = useRef(false)

  async function load() {
    setLoading(true)
    try {
      const raw = await AsyncStorage.getItem(key)
      const saved = raw ? JSON.parse(raw) : []
      if (!Array.isArray(saved)) throw new Error('Invalid list')
      setBookings(saved)
      setFailed(false)
    } catch {
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { void load() }, [])

  async function save(next: Booking[]) {
    if (writing.current) throw new Error('Already saving. Please wait.')
    writing.current = true
    setBusy(true)
    try {
      await AsyncStorage.setItem(key, JSON.stringify(next))
      setBookings(next)
    } catch {
      throw new Error('Could not save on this device. Check storage and try again.')
    } finally {
      setBusy(false)
      writing.current = false
    }
  }

  function setPortions(id: string, value: number) {
    setCart(current => changeQuantity(current, id, value))
  }

  async function confirm(withFood: boolean) {
    const booking = createBooking(draft, bookings, Date.now(), withFood ? cart : {})
    await save([...bookings, booking])
    setCart({})
    setDraft(newDraft())
    return booking
  }

  async function cancel(number: string) {
    await save(cancelBooking(bookings, number))
  }

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />
  if (failed) return (
    <View style={[s.page, { justifyContent: 'center' }]}>
      <Text style={s.error}>Could not read your bookings. Check device storage and try again.</Text>
      <Button title="Retry" onPress={load} />
    </View>
  )
  return (
    <Restaurant.Provider value={{ cart, setPortions, draft, setDraft, bookings, confirm, cancel, busy }}>
      {children}
    </Restaurant.Provider>
  )
}

export function useRestaurant() {
  const store = useContext(Restaurant)
  if (!store) throw new Error('RestaurantProvider is missing')
  return store
}
