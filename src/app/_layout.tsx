import { RestaurantProvider } from '@/state'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { colors } from '@/ui'

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Lora: require('../../assets/fonts/Lora_700Bold.ttf'),
    DM: require('../../assets/fonts/DMSans_400Regular.ttf'),
    DMBold: require('../../assets/fonts/DMSans_700Bold.ttf'),
  })
  if (!loaded && !error) return <ActivityIndicator style={{ flex: 1 }} />
  return (
    <View style={styles.background}>
      <StatusBar style="dark" />
      <View style={styles.phone}>
        <RestaurantProvider>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }} />
        </RestaurantProvider>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  background: { flex: 1, alignItems: 'center', backgroundColor: '#EDE8DF' },
  phone: { flex: 1, width: '100%', maxWidth: 520, backgroundColor: colors.paper },
})
