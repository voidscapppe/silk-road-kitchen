import { router, useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import { Receipt } from '@/receipt'
import { useRestaurant } from '@/state'
import { Button, colors, Icon, Page, s } from '@/ui'

export default function Confirmed() {
  const { number } = useLocalSearchParams<{ number: string }>()
  const { bookings } = useRestaurant()
  const booking = bookings.find(b => b.number === number)
  const confirmed = booking?.status === 'confirmed'

  function visit(path: '/' | '/bookings') {
    if (router.canDismiss()) router.dismissAll()
    router.navigate(path)
  }

  return (
    <Page center>
      <View style={styles.head}>
        {confirmed && <View style={styles.tick}><Icon name="check" color="white" size={37} /></View>}
        <Text accessibilityRole="header" style={[s.title, styles.title]}>
          {!booking ? 'Booking unavailable' : confirmed ? 'Booking confirmed' : 'Booking cancelled'}
        </Text>
        {booking && <>
          <Text style={s.label}>Confirmation number</Text>
          <Text style={s.subtitle}>{booking.number}</Text>
        </>}
      </View>
      {booking && <Receipt booking={booking} />}
      <Button title="My bookings" icon="calendar" onPress={() => visit('/bookings')} />
      <Button title="Back to home" kind="outline" onPress={() => visit('/')} />
    </Page>
  )
}

const styles = StyleSheet.create({
  head: { alignItems: 'center', gap: 6, paddingBottom: 6 },
  title: { textAlign: 'center', fontSize: 32, marginVertical: 6 },
  tick: { height: 68, width: 68, borderRadius: 34, backgroundColor: colors.green,
    alignItems: 'center', justifyContent: 'center' },
})
