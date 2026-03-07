// app/_layout.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    const checkLang = async () => {
      try {
        await AsyncStorage.removeItem('appLanguage'); // TEST: her açılışta sıfırla
        const lang = await AsyncStorage.getItem('appLanguage');
        console.log('LANG VALUE:', lang);
        if (!lang) {
          router.replace('/language-select');
        } else {
          router.replace('/splash');
        }
      } catch (e) {
        console.log('ASYNCSTORAGE ERROR:', e);
        router.replace('/language-select');
      }
    };
    setTimeout(checkLang, 100);
  }, []);

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="language-select" />
        <Stack.Screen name="splash" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </SafeAreaProvider>
  );
}