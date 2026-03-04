//dashboard
import { useColorScheme } from '@/_hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import * as Location from 'expo-location';
import { Stack } from 'expo-router';
import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Alert } from 'react-native';
import 'react-native-reanimated';

// 1. ADIM: Safe Area kütüphanesini ekle (Terminalde kurmuş olman lazım)
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const unstable_settings = { 
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    async function testLocation() {
      console.log("Konum izni isteniyor...");
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        
        if (status !== 'granted') {
          Alert.alert(
            "Konum İzni Gerekli",
            "Uygulamanın bölgenize uygun analiz yapabilmesi için konumunuza erişmesi gerekiyor.",
            [{ text: "Anladım" }]
          );
          return;
        }

        let location = await Location.getCurrentPositionAsync({}); 
        console.log("✅ Konum alındı:", location.coords.latitude);

        Speech.speak("Sistem başarıyla başlatıldı. Görsel analiz aktif.", { 
          language: 'tr',
          pitch: 1.0,
          rate: 0.9,
        });
        
      } catch (e) {
        console.log("⚠️ Hata oluştu:", e);
      }
    }
    testLocation();
  }, []);

  return (
    // 2. ADIM: Tüm yapıyı SafeAreaProvider ile sarmala
    // Bu, uygulamanın çentik ve güvenli alan bilgisini her sayfaya iletmesini sağlar.
    <SafeAreaProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} /> 
          <Stack.Screen name="auth" options={{ headerShown: false }} /> 
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" /> 
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
//telefonun en üstündeki saat ve pil göstergesinin rengini otomatik ayarlar.(StatusBar)
//otomatik renk seçimi (ThemeProvider)