import { useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Button, colors, Icon, s } from './ui'

type Props = {
  label: string
  value: string
  choices: string[]
  onSelect: (value: string) => void
  format?: (value: string) => string
}

export function Choice({ label, value, choices, onSelect, format = v => v }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <View style={{ flexGrow: label === 'Date' ? 0 : 1, flexBasis: label === 'Date' ? 'auto' : 0, gap: 6 }}>
      <Text style={s.smallBold}>{label}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={label + ', ' + format(value)}
        style={[field, s.row]} onPress={() => setOpen(true)}>
        <Text style={[s.text, { color: colors.ink, flex: 1 }]}>{format(value)}</Text>
        <View style={{ transform: [{ rotate: '90deg' }] }}><Icon name="arrow" size={16} /></View>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <View style={[s.card, styles.sheet]}>
            <Text style={s.subtitle}>Choose {label.toLowerCase()}</Text>
            <ScrollView>
              {choices.map(choice => (
                <Pressable key={choice} accessibilityRole="button"
                  accessibilityLabel={format(choice)} accessibilityState={{ selected: value === choice }}
                  style={[styles.option, s.row, value === choice && { backgroundColor: colors.warm }]}
                  onPress={() => { onSelect(choice); setOpen(false) }}>
                  <Text style={s.strong}>{format(choice)}</Text>
                  {value === choice && <Icon name="check" color={colors.accent} />}
                </Pressable>
              ))}
            </ScrollView>
            <Button title="Close" kind="outline" onPress={() => setOpen(false)} />
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#10293988' },
  sheet: { width: '90%', maxWidth: 430, maxHeight: '80%' },
  option: { minHeight: 56, paddingHorizontal: 13, borderRadius: 10 },
  field: { fontFamily: 'DM', fontSize: 18, color: colors.ink, backgroundColor: colors.white,
    borderWidth: 1, borderColor: '#C5B9A9', borderRadius: 13, minHeight: 56, paddingHorizontal: 14 },
})
export const field = styles.field
