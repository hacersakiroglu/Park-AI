// app/language-select.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LanguageSelectScreen() {
  const router = useRouter();

  const selectLanguage = async (lang: 'tr' | 'en') => {
    await AsyncStorage.setItem('appLanguage', lang);
    router.replace('/auth');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🌐</Text>
        <Text style={styles.title}>Dil Seçin</Text>
        <Text style={styles.subtitle}>Select Language</Text>
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.card} onPress={() => selectLanguage('tr')}>
            <LinearGradient colors={['#1E3A5F', '#0F172A']} style={styles.cardInner}>
              <Text style={styles.flag}>🇹🇷</Text>
              <Text style={styles.langName}>Türkçe</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => selectLanguage('en')}>
            <LinearGradient colors={['#1E3A5F', '#0F172A']} style={styles.cardInner}>
              <Text style={styles.flag}>🇬🇧</Text>
              <Text style={styles.langName}>English</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  emoji: { fontSize: 60, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '900', color: 'white', letterSpacing: 1 },
  subtitle: { fontSize: 16, color: '#64748B', marginTop: 8, marginBottom: 50 },
  buttons: { flexDirection: 'row', gap: 20, width: '100%' },
  card: { flex: 1, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#334155' },
  cardInner: { padding: 30, alignItems: 'center' },
  flag: { fontSize: 48, marginBottom: 12 },
  langName: { color: 'white', fontSize: 18, fontWeight: '700' },
});