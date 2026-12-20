import { StyleSheet, Text, View } from 'react-native'
import { type Booking, kitchenQueue, money, prettyDate, subtotal } from './model'
import { colors, Icon, s } from './ui'

export function Receipt({ booking }: { booking: Booking }) {
  const order = booking.preOrder
  const ticket = kitchenQueue([booking])[0]
  return (
    <View style={s.card}>
      <View style={[s.row, { justifyContent: 'flex-start' }]}>
        <Icon name="calendar" color={colors.accent} size={23} />
        <Text style={[s.strong, { flex: 1 }]}>{prettyDate(booking.date)} at {booking.time}</Text>
      </View>
      <Text style={s.text}>Table {booking.table.number}   ·   {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</Text>
      {order ? (
        <>
          <View style={styles.divider} />
          {order.items.map(item => (
            <View key={item.dish.id} style={s.row}>
              <Text style={[s.text, { flex: 1 }]}>{item.quantity} × {item.dish.name}</Text>
              <Text style={s.smallBold}>{money(subtotal(item))}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={[s.row, { flexWrap: 'wrap' }]}>
            <Text style={s.strong}>Total</Text>
            <Text style={[s.subtitle, { color: colors.accent }]}>{money(order.total)}</Text>
          </View>
          {!!ticket && <View style={styles.start}>
            <Icon name="clock" color={colors.green} size={19} />
            <Text style={[s.smallBold, { color: colors.green, flex: 1 }]}>Kitchen starts at {ticket.start}</Text>
          </View>}
        </>
      ) : <Text style={s.text}>Table only · No dishes ordered</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  divider: { borderTopWidth: 1, borderColor: colors.line, borderStyle: 'dashed', marginVertical: 2 },
  start: { gap: 8, flexDirection: 'row', alignItems: 'center', padding: 12,
    backgroundColor: colors.mint, borderRadius: 12 },
})
