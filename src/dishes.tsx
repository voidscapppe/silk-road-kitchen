import { Pressable, StyleSheet, Text, View } from 'react-native'
import { type MenuItem } from '@/model'
import { colors, s } from '@/ui'

export const photos: Record<string, number> = {
  plov: require('../assets/photos/plov.jpg'),
  manti: require('../assets/photos/manti.jpg'),
  salad: require('../assets/photos/salad.jpg'),
  bread: require('../assets/photos/bread.jpg'),
  tea: require('../assets/photos/tea.jpg'),
}

export function Portions({ dish, value, onChange, min = 0 }: {
  dish: MenuItem, value: number, onChange: (n: number) => void, min?: number
}) {
  function step(by: number) {
    const disabled = by < 0 ? value <= min : value >= 9
    const label = (by < 0 ? 'Decrease ' : 'Increase ') + dish.name
    return (
      <Pressable onPress={() => onChange(value + by)} accessibilityRole="button"
        disabled={disabled} accessibilityLabel={label}
        style={({ pressed }) => [styles.step, { opacity: disabled ? .35 : pressed ? .65 : 1 }]}>
        <Text style={[s.strong, styles.mark]}>{by < 0 ? '−' : '+'}</Text>
      </Pressable>
    )
  }
  return (
    <View style={s.row}>
      {step(-1)}
      <Text style={[s.strong, { minWidth: 20, textAlign: 'center' }]}>{value}</Text>
      {step(1)}
    </View>
  )
}

const styles = StyleSheet.create({
  step: { width: 46, height: 46, backgroundColor: colors.warm, justifyContent: 'center',
    alignItems: 'center', borderRadius: 14 },
  mark: { color: colors.accent, fontSize: 24, lineHeight: 30 },
})
