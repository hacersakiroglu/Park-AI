import { Ionicons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function TabLayout() {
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
          // ✅ Expo Router'ın kendi header'ı safe area'yı otomatik yönetir
          headerShown: true,
          headerStyle: { backgroundColor: '#0F172A' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 22 },
          headerShadowVisible: false,
          headerTitle: "Vision Guard AI",
        }}>

        <Tabs.Screen
          name="index"
          options={{
            headerTitle: "Vision Guard AI",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
            tabBarLabel: "Dashboard",
          }}
        />

        <Tabs.Screen
          name="cameras"
          options={{
            headerTitle: "Vision Guard AI",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="videocam-outline" size={size} color={color} />
            ),
            tabBarLabel: "Cameras",
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            headerTitle: "Settings",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
            tabBarLabel: "Settings",
          }}
        />
      </Tabs>
    </SafeAreaProvider>
  );
}