// app/(tabs)/_layout.tsx
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useLanguage } from '../_hooks/useLanguage';
import { useAppStore } from '../_store/useAppStore';

export default function TabLayout() {
  const { lang } = useLanguage();
  const userRole = useAppStore(s => s.userRole); // 'customer' | 'security'

  const labels = {
    tr: { dashboard: 'ParkAI', cameras: 'Kameralar', map: 'Harita', analytics: 'Analiz', settings: 'Ayarlar' },
    en: { dashboard: 'ParkAI', cameras: 'Cameras', map: 'Map', analytics: 'Analytics', settings: 'Settings' },
  };
  const l = labels[lang] || labels.tr;

  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#60A5FA',
          tabBarInactiveTintColor: '#475569',
          tabBarStyle: { backgroundColor: '#0F172A', borderTopColor: '#1E293B', height: 60, paddingBottom: 10 },
          headerStyle: { backgroundColor: '#0F172A', shadowColor: 'transparent', elevation: 0, borderBottomWidth: 0 },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },

        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: l.dashboard, headerTitle: l.dashboard, tabBarLabel: 'Dashboard',
            tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="map"
          options={{
            title: l.map, headerTitle: l.map, tabBarLabel: l.map,
            tabBarIcon: ({ color, size }) => <Ionicons name="map-outline" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="analytics"
          options={{
            title: l.analytics, headerTitle: l.analytics, tabBarLabel: l.analytics,
            tabBarIcon: ({ color, size }) => <Ionicons name="bar-chart-outline" size={size} color={color} />,
          }}
        />
        {/* Kameralar — sadece güvenlik görevlisine görünür */}
        <Tabs.Screen
          name="cameras"
          options={{
            title: l.cameras, headerTitle: l.cameras, tabBarLabel: l.cameras,
            tabBarIcon: ({ color, size }) => <Ionicons name="videocam-outline" size={size} color={color} />,
            // Müşteri rolündeyse sekmeyi gizle
            href: userRole === 'security' ? '/cameras' : null,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: l.settings, headerTitle: l.settings, tabBarLabel: l.settings,
            tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
          }}
        />
      </Tabs>
    </SafeAreaProvider>
  );
}