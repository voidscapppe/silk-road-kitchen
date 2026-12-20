import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { type Booking, canCancel, startsAt } from '@/model'
import { Receipt } from '@/receipt'
import { useRestaurant } from '@/state'
import { Button, colors, Icon, Page, s } from '@/ui'

function RecordCard({ booking, now }: { booking: Booking, now: number }) {
  const { cancel, busy } = useRestaurant()
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')
  const active = canCancel(booking, now)
  const label = active ? 'Confirmed' : booking.status === 'cancelled' ? 'Cancelled' : 'Past'

  async function confirmCancel() {
    try {
      await cancel(booking.number)
      setAsking(false)
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <View style={{ gap: 12 }}>
      <View style={s.row}>
        <Text style={s.subtitle}>{booking.number}</Text>
        <Text style={[s.label, { color: active ? colors.green : colors.gray }]}>{label}</Text>
      </View>
      <Receipt booking={booking} />
      {active && (asking ? (
        <View style={{ gap: 10 }}>
          <Text style={s.strong}>Cancel {booking.number}?</Text>
          <Text style={s.text}>This releases your table{booking.preOrder ? ' and cancels your meal' : ''}.</Text>
          <Button title="Keep booking" kind="outline" onPress={() => setAsking(false)} disabled={busy} />
          <Button title="Yes, cancel" kind="cancel" onPress={confirmCancel} disabled={busy} />
          {!!error && <Text style={s.error} accessibilityRole="alert">{error}</Text>}
        </View>
      ) : <Button title="Cancel booking" kind="cancel" onPress={() => setAsking(true)} />)}
      <View style={s.rule} />
    </View>
  )
}

export default function MyBookings() {
  const { bookings } = useRestaurant()
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])

  const upcoming = bookings.filter(b => canCancel(b, now)).sort((a, b) => startsAt(a) - startsAt(b))
  const history = bookings.filter(b => !canCancel(b, now)).reverse()
  return (
    <Page title="My bookings" tab>
      {upcoming.length === 0 && <View style={styles.empty}>
        <Icon name="calendar" color={colors.accent} size={38} />
        <Text style={s.strong}>No upcoming bookings</Text>
        <Text style={[s.text, { textAlign: 'center' }]}>Reserve a table and your confirmation will appear here.</Text>
      </View>}
      {upcoming.map(b => <RecordCard key={b.number} booking={b} now={now} />)}
      <Button title="Book a table" icon="calendar" onPress={() => router.push('/booking')} />
      {history.length > 0 && <Text style={[s.label, { marginTop: 12 }]}>History</Text>}
      {history.map(b => <RecordCard key={b.number} booking={b} now={now} />)}
    </Page>
  )
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 36, gap: 10 },
})
