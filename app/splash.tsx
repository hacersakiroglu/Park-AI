// app/splash.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Bot, ChevronRight } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from './_hooks/useLanguage';

export default function SplashScreen() {
  const router = useRouter();
  const { t, loaded } = useLanguage();

  if (!loaded) return <SafeAreaView style={{ flex: 1, backgroundColor: '#0F172A' }} />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.glowCircle}>
          <Bot size={80} color="#60A5FA" strokeWidth={1.5} />
        </View>
        <Text style={styles.title}>{t.welcomeTitle}</Text>
        <Text style={styles.subtitle}>{t.welcomeSub}</Text>
        <TouchableOpacity style={styles.buttonWrapper} onPress={() => router.push('/auth')}>
          <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.button}>
            <Text style={styles.buttonText}>{t.getStarted}</Text>
            <ChevronRight color="white" size={20} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <Text style={styles.footer}>Developed by Hacer Sakiroglu</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  glowCircle: { width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(37,99,235,0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(96,165,250,0.3)', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '900', color: 'white', letterSpacing: 2, marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#94A3B8', textAlign: 'center', lineHeight: 24, marginBottom: 50 },
  buttonWrapper: { width: '100%', borderRadius: 15, overflow: 'hidden' },
  button: { height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '700' },
  footer: { textAlign: 'center', paddingBottom: 30, color: '#475569', fontSize: 12 },
});