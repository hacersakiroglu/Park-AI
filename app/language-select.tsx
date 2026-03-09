// app/language-select.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppStore } from './_store/useAppStore';

export default function LanguageSelectScreen() {
  const router = useRouter();
  const setLang = useAppStore(s => s.setLang);
  const [selected, setSelected] = useState<'tr' | 'en'>('tr');

  const handleContinue = async () => {
    await AsyncStorage.setItem('appLanguage', selected);
    setLang(selected);
    router.replace('/splash');
  };

  const languages = [
    { code: 'tr' as const, name: 'Türkçe', flag: '🇹🇷', desc: 'Türkiye' },
    { code: 'en' as const, name: 'English', flag: '🇬🇧', desc: 'United Kingdom' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#060B18', '#0A0F1E', '#080D1A']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>

          {/* Başlık */}
          <View style={styles.header}>
            <Text style={styles.title}></Text>
            <Text style={styles.subtitle}>Dil seçin / Select language</Text>
          </View>

          {/* Dil kartları */}
          <View style={styles.cards}>
            {languages.map(lang => (
              <TouchableOpacity
                key={lang.code}
                style={[styles.card, selected === lang.code && styles.cardSelected]}
                onPress={() => setSelected(lang.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.flag}>{lang.flag}</Text>
                <View style={styles.cardInfo}>
                  <Text style={styles.langName}>{lang.name}</Text>
                  <Text style={styles.langDesc}>{lang.desc}</Text>
                </View>
                <View style={[styles.radio, selected === lang.code && styles.radioSelected]}>
                  {selected === lang.code && <Check size={14} color="white" />}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Devam et */}
          <TouchableOpacity style={styles.btnWrapper} onPress={handleContinue} activeOpacity={0.9}>
            <LinearGradient colors={['#1D4ED8', '#2563EB', '#4F46E5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btn}>
              <Text style={styles.btnText}>{selected === 'tr' ? 'Devam Et' : 'Continue'}</Text>
            </LinearGradient>
          </TouchableOpacity>

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 28, gap: 32 },
  header: { alignItems: 'center', gap: 8 },
  title: { fontSize: 48, fontWeight: '800', color: 'white', letterSpacing: -1.5 },
  subtitle: { fontSize: 14, color: '#475569' },
  cards: { gap: 14 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 20, padding: 20, borderWidth: 1.5, borderColor: '#1E293B', gap: 16 },
  cardSelected: { borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.08)' },
  flag: { fontSize: 36 },
  cardInfo: { flex: 1 },
  langName: { fontSize: 18, fontWeight: '700', color: 'white' },
  langDesc: { fontSize: 13, color: '#475569', marginTop: 2 },
  radio: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: '#334155', alignItems: 'center', justifyContent: 'center' },
  radioSelected: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  btnWrapper: { borderRadius: 18, overflow: 'hidden' },
  btn: { height: 58, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: 'white', fontSize: 17, fontWeight: '700' },
});