import { router } from 'expo-router'
import { type ReactNode } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const colors = {
  paper: '#FCF8F0', ink: '#142F40', gray: '#505F69',
  accent: '#A23E1C', gold: '#AE712E', line: '#DFD5C6', white: '#FFFFFF',
  green: '#146049', mint: '#E8F1E9', warm: '#F5EADD', error: '#9D2817',
}

const icons = {
  home: require('../assets/icons/home.png'),
  menu: require('../assets/icons/menu.png'),
  calendar: require('../assets/icons/calendar.png'),
  clock: require('../assets/icons/clock.png'),
  flower: require('../assets/icons/flower.png'),
  back: require('../assets/icons/back.png'),
  arrow: require('../assets/icons/arrow.png'),
  check: require('../assets/icons/check.png'),
}
type IconName = keyof typeof icons

export function Icon({ name, size = 22, color = colors.ink }: {
  name: IconName, size?: number, color?: string
}) {
  return <Image accessible={false} source={icons[name]}
    style={{ width: size, height: size, tintColor: color }} />
}

type ButtonProps = {
  title: string
  onPress: () => void
  kind?: 'main' | 'outline' | 'link' | 'cancel'
  disabled?: boolean
  icon?: IconName
}
export function Button({ title, onPress, kind = 'main', disabled, icon }: ButtonProps) {
  const color = kind === 'main' ? colors.white : kind === 'cancel' ? colors.error : colors.ink
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled}
      onPress={onPress} style={({ pressed }) => [
        s.button, kind === 'main' && { backgroundColor: colors.accent },
        kind === 'outline' && { borderWidth: 1.5, borderColor: colors.ink },
        kind === 'cancel' && { borderWidth: 1.5, borderColor: colors.error },
        { opacity: disabled ? 0.48 : pressed ? 0.7 : 1 },
      ]}>
      {icon && <Icon name={icon} color={color} />}
      <Text style={[s.strong, { color, textAlign: 'center' }]}>{title}</Text>
    </Pressable>
  )
}

export function Page({ children, title, back, tab, center }: {
  children: ReactNode, title?: string, back?: string, tab?: boolean, center?: boolean
}) {
  return (
    <SafeAreaView edges={tab ? ['top'] : ['top', 'bottom']} style={s.screen}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[
        s.page, center && { justifyContent: 'center' },
      ]}>
        {back && <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
          accessibilityRole="button" accessibilityLabel={back} style={s.back}>
          <Icon name="back" size={20} />
          <Text style={s.smallBold}>{back}</Text>
        </Pressable>}
        {title && <View style={s.row}>
          <Text accessibilityRole="header" style={[s.title, { flex: 1 }]}>{title}</Text>
          <Icon name="flower" color={colors.gold} size={28} />
        </View>}
        {children}
      </ScrollView>
    </SafeAreaView>
  )
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  page: { flexGrow: 1, paddingHorizontal: 22, paddingVertical: 22, gap: 14 },
  back: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 8, alignSelf: 'flex-start' },
  button: { borderRadius: 15, minHeight: 58, paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  title: { color: colors.ink, fontFamily: 'Lora', fontSize: 34, lineHeight: 44, letterSpacing: -1 },
  subtitle: { color: colors.ink, fontFamily: 'Lora', fontSize: 23, lineHeight: 30 },
  text: { color: colors.gray, fontFamily: 'DM', fontSize: 17, lineHeight: 24 },
  strong: { color: colors.ink, fontFamily: 'DMBold', fontSize: 18, lineHeight: 24 },
  smallBold: { color: colors.ink, fontFamily: 'DMBold', fontSize: 16, lineHeight: 22 },
  label: { color: colors.accent, fontFamily: 'DMBold', fontSize: 13, lineHeight: 19, letterSpacing: 1.8,
    textTransform: 'uppercase' },
  row: { flexDirection: 'row', gap: 10, justifyContent: 'space-between', alignItems: 'center' },
  rule: { height: 1, backgroundColor: colors.line },
  card: { backgroundColor: colors.white, padding: 17, borderRadius: 18, gap: 12,
    borderWidth: 1, borderColor: colors.line },
  error: { color: colors.error, fontSize: 16, lineHeight: 23, fontFamily: 'DMBold' },
})
