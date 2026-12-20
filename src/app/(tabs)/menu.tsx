import { router } from 'expo-router'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { photos } from '@/dishes'
import { itemsFor, menu, money, total } from '@/model'
import { useRestaurant } from '@/state'
import { Button, colors, Icon, Page, s } from '@/ui'

const groups = [...new Set(menu.map(item => item.category))]

export default function Menu() {
  const { cart } = useRestaurant()
  const amount = total(itemsFor(cart))
  return (
    <Page tab title="Menu">
      {groups.map(group => (
        <View key={group}>
          <Text style={s.label}>{group}</Text>
          {menu.filter(dish => dish.category === group).map(dish => (
            <Pressable key={dish.id} accessibilityRole="button" accessibilityLabel={dish.name}
              onPress={() => router.push({ pathname: '/dish', params: { id: dish.id } })}
              style={({ pressed }) => [s.row, styles.dish, pressed && { opacity: .7 }]}>
              <Image source={photos[dish.id]} style={styles.photo} />
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={s.strong}>{dish.name}</Text>
                <Text style={s.text}>{money(dish.priceUZS)}</Text>
              </View>
              {!!cart[dish.id] && <Text style={s.smallBold}>×{cart[dish.id]}</Text>}
              <Icon name="arrow" color={colors.accent} size={19} />
            </Pressable>
          ))}
        </View>
      ))}
      {amount > 0 && <View style={s.row}>
        <Text style={s.text}>Pre-order</Text>
        <Text style={s.strong}>{money(amount)}</Text>
      </View>}
      <Button title="Book a table" icon="calendar" onPress={() => router.push('/booking')} />
    </Page>
  )
}

const styles = StyleSheet.create({
  dish: { gap: 13, paddingVertical: 11, borderBottomWidth: 1, borderColor: colors.line },
  photo: { width: 86, height: 74, borderRadius: 13 },
})
