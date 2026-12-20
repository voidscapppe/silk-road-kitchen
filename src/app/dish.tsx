import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { Image, Text, View } from 'react-native'
import { photos, Portions } from '@/dishes'
import { menu, money } from '@/model'
import { useRestaurant } from '@/state'
import { Button, colors, Icon, Page, s } from '@/ui'

export default function DishDetails() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { cart, setPortions } = useRestaurant()
  const [count, setCount] = useState(cart[id] ?? 1)
  const dish = menu.find(item => item.id === id)
  if (!dish) return <Page back="Back" title="Dish unavailable">
    <Button title="View menu" onPress={() => router.replace('/menu')} />
  </Page>

  function back() {
    if (router.canGoBack()) router.back()
    else router.replace('/menu')
  }
  return (
    <Page back="Menu" title="Dish details">
      <Image source={photos[id]} accessibilityLabel={dish.name}
        style={{ width: '100%', height: 222, borderRadius: 22 }} />
      <Text style={s.subtitle}>{dish.name}</Text>
      <View style={s.row}>
        <Text style={[s.strong, { color: colors.accent }]}>{money(dish.priceUZS)}</Text>
        <View style={s.row}>
          <Icon name="clock" size={18} />
          <Text style={s.text}>{dish.prepMinutes} min</Text>
        </View>
      </View>
      <Text style={s.text}>{dish.description}</Text>
      <View style={s.rule} />
      <View style={s.row}>
        <Text style={s.strong}>Portions</Text>
        <Portions dish={dish} value={count} min={cart[id] ? 0 : 1} onChange={setCount} />
      </View>
      <Button title={count === 0 ? 'Remove dish' : cart[id] ? 'Update pre-order' : 'Add to pre-order'}
        onPress={() => { setPortions(id, count); back() }} />
      <Button title="Back to menu" kind="outline" onPress={back} />
    </Page>
  )
}
