import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Image, Text, View } from 'react-native'
import { photos, Portions } from '@/dishes'
import {
  allowsFood, findFreeTable, menu, money, prepareOrder, prettyDate, validate,
} from '@/model'
import { useRestaurant } from '@/state'
import { Button, colors, Page, s } from '@/ui'

export default function Review() {
  const { draft, cart, setPortions, confirm, bookings, busy } = useRestaurant()
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000)
    return () => clearInterval(timer)
  }, [])

  const canOrder = allowsFood(draft, now)
  const meal = canOrder ? prepareOrder(draft, cart) : undefined
  const table = findFreeTable(draft, bookings)
  const dishes = menu.filter(dish => expanded || cart[dish.id] > 0)

  async function finish() {
    try {
      const booking = await confirm(!!meal)
      router.replace({ pathname: '/confirmed', params: { number: booking.number } })
    } catch (e) {
      setNow(Date.now())
      setError((e as Error).message)
    }
  }

  function changeTime() {
    if (router.canGoBack()) router.back()
    else router.replace('/booking')
  }

  if (validate(draft, now) || !table) return (
    <Page center title="Check your table">
      <Text style={s.text}>Choose an available time and enter your contact details first.</Text>
      <Button title="Book a table" onPress={changeTime} />
    </Page>
  )

  return (
    <Page title="Pre-order" back="Book a table">
      <Text style={s.strong}>{prettyDate(draft.date)}  ·  {draft.time}  ·  {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'}</Text>
      <Text style={s.text}>Table {table.number} for {draft.customer.name.trim()}</Text>
      {canOrder ? (
        <>
          {!meal && !expanded && <Text style={s.text}>Add dishes for your arrival or reserve just the table.</Text>}
          {dishes.map(dish => {
            const qty = cart[dish.id] ?? 0
            return (
              <View key={dish.id} style={s.card}>
                <View style={s.row}>
                  <Image source={photos[dish.id]} style={{ width: 56, height: 50, borderRadius: 10 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={s.strong}>{dish.name}</Text>
                    <Text style={s.text}>{money(dish.priceUZS)} each</Text>
                  </View>
                </View>
                <View style={[s.row, { flexWrap: 'wrap' }]}>
                  <Portions value={qty} dish={dish} onChange={q => setPortions(dish.id, q)} />
                  {qty > 0 && <Text style={s.smallBold}>{money(qty * dish.priceUZS)}</Text>}
                </View>
              </View>
            )
          })}
          <Button title={expanded ? 'Review selected dishes' : '+ Add dishes'} kind="outline"
            onPress={() => setExpanded(!expanded)} />
        </>
      ) : (
        <Text style={[s.text, { color: colors.accent }]}>
          Pre-orders need at least 2 hours of notice. Choose a later time to include food or book this table without dishes.
        </Text>
      )}
      <View style={s.rule} />
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        <Text style={s.strong}>Total</Text>
        <Text style={s.subtitle}>{money(meal?.total ?? 0)}</Text>
      </View>
      {meal && <Text style={s.text}>Kitchen starts at {meal.kitchenStart}</Text>}
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
      <Button title={busy ? 'Saving…' : canOrder ? 'Confirm booking' : 'Confirm table only'}
        disabled={busy} onPress={finish} />
      <Button title="Change time" kind="link" disabled={busy} onPress={changeTime} />
    </Page>
  )
}
