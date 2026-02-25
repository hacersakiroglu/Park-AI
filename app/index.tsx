import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Bot, ChevronRight, Languages } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { translations } from './_constants/Languages'; // Dil dosyasını import ettik

export default function WelcomeScreen() {
  const router = useRouter();
  const [lang, setLang] = useState<'tr' | 'en'>('tr'); // Varsayılan dil
  const t = translations[lang];

  return (
    <SafeAreaView style={styles.container}>
      {/* Dil Değiştirme Butonu */}
      <TouchableOpacity 
        style={styles.langBtn} 
        onPress={() => setLang(lang === 'tr' ? 'en' : 'tr')}
      >
        <Languages color="#60A5FA" size={20} />
        <Text style={styles.langText}>{lang.toUpperCase()}</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <View style={styles.glowCircle}>
            <Bot size={80} color="#60A5FA" strokeWidth={1.5} />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{t.welcomeTitle}</Text>
          <Text style={styles.subtitle}>{t.welcomeSub}</Text>
        </View>

        <TouchableOpacity 
          style={styles.buttonWrapper} 
          onPress={() => router.push('/auth')}
        >
          <LinearGradient
            colors={['#2563EB', '#7C3AED']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>{t.getStarted}</Text>
            <ChevronRight color="white" size={20} />
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>Developed by Hacer Sakiroglu</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  langBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 5, 
    position: 'absolute', 
    top: 60, 
    right: 30, 
    zIndex: 10 
  },
  langText: { color: 'white', fontWeight: 'bold' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  imageContainer: { marginBottom: 50 },
  glowCircle: { width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(37, 99, 235, 0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(96, 165, 250, 0.3)' },
  textContainer: { alignItems: 'center', marginBottom: 60 },
  title: { fontSize: 32, fontWeight: '900', color: 'white', letterSpacing: 2, marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#94A3B8', textAlign: 'center', lineHeight: 24 },
  buttonWrapper: { width: '100%', borderRadius: 15, overflow: 'hidden' },
  button: { height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '700' },
  footerText: { position: 'absolute', bottom: 40, color: '#475569', fontSize: 12 }
});