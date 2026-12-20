import { router, useLocalSearchParams } from 'expo-router'
import { Text } from 'react-native'
import { prettyDate } from '@/model'
import { useRestaurant } from '@/state'
import { Button, Page, s } from '@/ui'

export default function Confirmed() {
  const { number } = useLocalSearchParams<{ number: string }>()
  const { bookings } = useRestaurant()
  const booking = bookings.find(b => b.number === number)
  return (
    <Page center title={booking ? 'Booking confirmed' : 'Booking unavailable'}>
      {booking && <>
        <Text style={s.strong}>{booking.number}</Text>
        <Text style={s.text}>{prettyDate(booking.date)} at {booking.time} · Table {booking.table.number}</Text>
      </>}
      <Button title="Back to home" onPress={() => router.dismissTo('/')} />
    </Page>
  )
}
