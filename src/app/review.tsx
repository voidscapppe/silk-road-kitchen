import { router } from 'expo-router'
import { useState } from 'react'
import { Text } from 'react-native'
import { prettyDate } from '@/model'
import { useRestaurant } from '@/state'
import { Button, Page, s } from '@/ui'

export default function Review() {
  const { draft, confirm, busy } = useRestaurant()
  const [error, setError] = useState('')
  async function finish() {
    try {
      const booking = await confirm()
      router.replace({ pathname: '/confirmed', params: { number: booking.number } })
    } catch (e) {
      setError((e as Error).message)
    }
  }
  return (
    <Page title="Review table" back="Back">
      <Text style={s.strong}>{prettyDate(draft.date)} at {draft.time} · {draft.guests} guests</Text>
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title="Confirm booking" disabled={busy} onPress={finish} />
    </Page>
  )
}
