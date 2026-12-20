import { Tabs } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors, Icon } from '@/ui'

export default function TabsLayout() {
  const bottom = useSafeAreaInsets().bottom
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.accent, tabBarInactiveTintColor: colors.gray,
      tabBarLabelPosition: 'below-icon',
      tabBarLabelStyle: { fontFamily: 'DMBold', fontSize: 14, marginTop: 3 },
      tabBarStyle: { backgroundColor: colors.paper, borderTopColor: colors.line,
        height: 74 + bottom, paddingBottom: 10 + bottom, paddingTop: 8 },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home',
        tabBarIcon: ({ focused }) => <Icon name="home" color={focused ? colors.accent : colors.gray} size={25} /> }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu',
        tabBarIcon: ({ focused }) => <Icon name="menu" color={focused ? colors.accent : colors.gray} size={25} /> }} />
      <Tabs.Screen name="bookings" options={{ title: 'My bookings',
        tabBarIcon: ({ focused }) => <Icon name="calendar" color={focused ? colors.accent : colors.gray} size={25} /> }} />
    </Tabs>
  )
}
