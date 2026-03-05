// app/(tabs)/_layout.tsx
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useLanguage } from '../_hooks/useLanguage';

export default function TabLayout() {
  const { t, lang } = useLanguage();

  const labels = {
    tr: { dashboard: 'Lotify', cameras: 'Kameralar', settings: 'Ayarlar' },
    en: { dashboard: 'Lotify', cameras: 'Cameras', settings: 'Settings' },
  };
  const l = labels[lang];

  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#60A5FA',
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: {
            backgroundColor: '#0F172A',
            borderTopColor: '#334155',
            height: 60,
            paddingBottom: 10,
          },
          headerStyle: {
            backgroundColor: '#0F172A',
            shadowColor: 'transparent',
            elevation: 0,
            borderBottomWidth: 0,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },

        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: l.dashboard,
            headerTitle: l.dashboard,
            tabBarLabel: 'Dashboard',
            tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="cameras"
          options={{
            title: l.cameras,
            headerTitle: l.cameras,
            tabBarLabel: l.cameras,
            tabBarIcon: ({ color, size }) => <Ionicons name="videocam-outline" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: l.settings,
            headerTitle: l.settings,
            tabBarLabel: l.settings,
            tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
          }}
        />
      </Tabs>
    </SafeAreaProvider>
  );
}