import { router } from 'expo-router'
import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { Button, colors, Icon, Page, s } from '@/ui'

export default function Home() {
  const { height, width } = useWindowDimensions()
  const photoHeight = Math.min(354, Math.max(175, height * 0.365))
  return (
    <Page center tab>
      <View style={home.banner}>
        <View style={home.line} />
        <Icon name="flower" size={28} color={colors.gold} />
        <View style={home.line} />
      </View>
      <View style={[home.arch, { height: photoHeight }]}>
        <Image source={require('../../../assets/photos/room.jpg')}
          accessibilityLabel="Lanterns over the dining room at dusk" style={home.photo} />
        <View style={home.border} />
      </View>
      <View style={home.info}>
        <Text style={s.label}>Tashkent  ·  Uzbekistan</Text>
        <Text accessibilityRole="header" style={[s.title, home.heading,
          { fontSize: Math.min(43, (width - 48) / 9) }]}>Silk Road Kitchen</Text>
        <View style={s.row}>
          <Icon name="clock" color={colors.accent} size={19} />
          <Text style={s.text}>Open daily   11:00 – 23:00</Text>
        </View>
      </View>
      <Button title="Book a table" icon="calendar" onPress={() => router.push('/booking')} />
      <Button title="View menu" kind="outline" icon="menu" onPress={() => router.navigate('/menu')} />
    </Page>
  )
}

const home = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 3 },
  line: { width: 54, height: 1, backgroundColor: '#CCA778' },
  arch: { borderTopLeftRadius: 240, borderTopRightRadius: 240, overflow: 'hidden',
    borderBottomLeftRadius: 18, borderBottomRightRadius: 18, backgroundColor: colors.warm },
  photo: { width: '100%', height: '100%' },
  border: { position: 'absolute', top: 7, left: 7, right: 7, bottom: 7, borderWidth: 1,
    borderColor: '#FFE3AEB5', borderTopLeftRadius: 230, borderTopRightRadius: 230,
    borderBottomLeftRadius: 12, borderBottomRightRadius: 12 },
  info: { alignItems: 'center', gap: 4, marginVertical: 10 },
  heading: { textAlign: 'center', lineHeight: 53, letterSpacing: -1.4, marginBottom: 5 },
})
