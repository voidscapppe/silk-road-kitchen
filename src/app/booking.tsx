import { router } from 'expo-router'
import { useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import { Choice, field } from '@/choice'
import {
  dates, type Draft, findFreeTable, nextFreeSlot, prettyDate, times, validate,
} from '@/model'
import { useRestaurant } from '@/state'
import { Button, colors, Icon, Page, s } from '@/ui'

export default function BookingForm() {
  const { draft, setDraft, bookings } = useRestaurant()
  const [checked, setChecked] = useState(false)
  const [error, setError] = useState('')
  const { customer, date, time, guests } = draft
  const table = checked && findFreeTable(draft, bookings)
  const suggestion = checked && !table ? nextFreeSlot(draft, bookings) : undefined

  function update(fields: Partial<Draft>) {
    setDraft({ ...draft, ...fields })
    setChecked(false)
    setError('')
  }
  function check() {
    const message = validate(draft)
    setError(message)
    setChecked(!message)
  }

  return (
    <Page title="Book a table" back="Back">
      <View style={{ gap: 6 }}>
        <Text style={s.smallBold}>Name</Text>
        <TextInput accessibilityLabel="Name" placeholder="Your name" placeholderTextColor={colors.gray}
          value={customer.name} style={field} maxLength={60} autoCapitalize="words"
          onChangeText={name => update({ customer: { ...customer, name } })} />
      </View>
      <View style={{ gap: 6 }}>
        <Text style={s.smallBold}>Phone</Text>
        <TextInput accessibilityLabel="Phone" placeholder="+998 00 000 00 00" placeholderTextColor={colors.gray}
          keyboardType="phone-pad" maxLength={23} value={customer.phone} style={field}
          onChangeText={phone => update({ customer: { ...customer, phone } })} />
      </View>
      <Choice label="Date" choices={dates()} value={date} format={prettyDate}
        onSelect={date => update({ date })} />
      <View style={s.row}>
        <Choice label="Time" choices={times} value={time} onSelect={time => update({ time })} />
        <Choice label="Guests" choices={['1','2','3','4','5','6']} value={String(guests)}
          onSelect={value => update({ guests: Number(value) })} />
      </View>
      <Text style={s.text}>Tashkent time  ·  90 minutes per table</Text>
      <Button title="Check availability" onPress={check} kind={checked ? 'outline' : 'main'} />
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
      {checked && (table ? (
        <>
          <View style={[s.row, { backgroundColor: colors.mint, justifyContent: 'center',
            padding: 15, borderRadius: 15 }]}>
            <Icon name="check" color={colors.green} />
            <Text style={[s.strong, { color: colors.green }]}>Table {table.number} is available</Text>
          </View>
          <Button title="Review pre-order" onPress={() => router.push('/review')} />
        </>
      ) : (
        <>
          <Text accessibilityRole="alert" style={s.error}>No table available. Try another date or time.</Text>
          {suggestion && <Button title={'Try ' + prettyDate(suggestion.date) + ' at ' + suggestion.time}
            onPress={() => update(suggestion)} />}
        </>
      ))}
    </Page>
  )
}
