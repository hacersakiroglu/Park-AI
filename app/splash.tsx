// app/splash.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Check, ChevronRight, Globe } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from './_store/useAppStore';

const { width: W, height: H } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const setLang = useAppStore(s => s.setLang);

  const [showBanner, setShowBanner] = useState(false);
  const [selectedLang, setSelectedLang] = useState<'tr' | 'en'>('tr');

  const fade = useRef(new Animated.Value(0)).current;
  const contentY = useRef(new Animated.Value(20)).current;
  const bannerY = useRef(new Animated.Value(-220)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(contentY, { toValue: 0, friction: 10, useNativeDriver: true }),
    ]).start();

    AsyncStorage.getItem('appLanguage').then(lang => {
      if (!lang) {
        setTimeout(() => {
          setShowBanner(true);
          Animated.spring(bannerY, { toValue: 0, friction: 7, tension: 60, useNativeDriver: true }).start();
        }, 800);
      }
    });
  }, []);

  const handleConfirm = async () => {
    await AsyncStorage.setItem('appLanguage', selectedLang);
    setLang(selectedLang);
    Animated.timing(bannerY, { toValue: -220, duration: 280, useNativeDriver: true })
      .start(() => setShowBanner(false));
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#060B18', '#0A0F1E', '#080D1A']} style={StyleSheet.absoluteFill} />

      {/* Ana içerik — tam ortada */}
      <Animated.View style={[styles.center, { opacity: fade, transform: [{ translateY: contentY }] }]}>

        {/* Logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logoGlow} />
          <LinearGradient
            colors={['#1E3A8A', '#2563EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBox}
          >
            {/* Otopark simgesi — yatay çizgiler */}
            <View style={styles.parkIcon}>
              <View style={[styles.parkLine, { width: 28 }]} />
              <View style={[styles.parkLine, { width: 20 }]} />
              <View style={[styles.parkLine, { width: 28 }]} />
            </View>
          </LinearGradient>
        </View>

        {/* İsim */}
        <Text style={styles.brand}>ParkAI</Text>
        <Text style={styles.sub}>Akıllı Otopark Takibi</Text>

        {/* Başlat butonu */}
        <TouchableOpacity
          onPress={() => router.replace('/auth')}
          activeOpacity={0.85}
          style={styles.btnWrap}
        >
          <LinearGradient
            colors={['#1D4ED8', '#4338CA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.btn}
          >
            <Text style={styles.btnText}>Başlat</Text>
            <ChevronRight size={20} color="rgba(255,255,255,0.7)" />
          </LinearGradient>
        </TouchableOpacity>

      </Animated.View>

      {/* Footer */}
      <Text style={[styles.footer, { bottom: insets.bottom + 16 }]}>© 2026 Hacer Sakiroglu</Text>

      {/* Dil Banner */}
      {showBanner && (
        <Animated.View style={[styles.banner, { top: insets.top + 10, transform: [{ translateY: bannerY }] }]}>
          <View style={styles.bannerTop}>
            <View style={styles.bannerIcon}>
              <Globe size={15} color="#60A5FA" />
            </View>
            <View>
              <Text style={styles.bannerTitle}>Dil Seçin</Text>
              <Text style={styles.bannerSub}>Select language</Text>
            </View>
          </View>

          <View style={styles.langRow}>
            {[
              { code: 'tr' as const, flag: '🇹🇷', name: 'Türkçe' },
              { code: 'en' as const, flag: '🇬🇧', name: 'English' },
            ].map(l => (
              <TouchableOpacity
                key={l.code}
                style={[styles.langBtn, selectedLang === l.code && styles.langBtnOn]}
                onPress={() => setSelectedLang(l.code)}
                activeOpacity={0.8}
              >
                <Text style={styles.langFlag}>{l.flag}</Text>
                <Text style={[styles.langName, selectedLang === l.code && { color: 'white' }]}>{l.name}</Text>
                {selectedLang === l.code && (
                  <View style={styles.checkDot}>
                    <Check size={10} color="white" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity onPress={handleConfirm} activeOpacity={0.9} style={styles.confirmWrap}>
            <LinearGradient colors={['#1D4ED8', '#4338CA']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.confirmBtn}>
              <Text style={styles.confirmText}>{selectedLang === 'tr' ? 'Devam Et' : 'Continue'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 28 },

  // Logo
  logoWrap: { alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  logoGlow: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: '#1D4ED8', opacity: 0.12 },
  logoBox: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  parkIcon: { gap: 7, alignItems: 'flex-start' },
  parkLine: { height: 3.5, backgroundColor: 'white', borderRadius: 2 },

  brand: { fontSize: 52, fontWeight: '800', color: 'white', letterSpacing: -2 },
  sub: { fontSize: 14, color: '#334155', letterSpacing: 0.3, marginTop: -8 },

  btnWrap: { marginTop: 16, width: '100%', borderRadius: 16, overflow: 'hidden' },
  btn: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '700' },

  footer: { position: 'absolute', left: 0, right: 0, textAlign: 'center', color: '#1E293B', fontSize: 11 },

  // Banner
  banner: {
    position: 'absolute', left: 14, right: 14,
    backgroundColor: '#0D1526', borderRadius: 20, padding: 14,
    borderWidth: 1, borderColor: '#1E2D45', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 20,
  },
  bannerTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bannerIcon: { width: 32, height: 32, borderRadius: 9, backgroundColor: 'rgba(96,165,250,0.1)', alignItems: 'center', justifyContent: 'center' },
  bannerTitle: { fontSize: 14, fontWeight: '700', color: 'white' },
  bannerSub: { fontSize: 11, color: '#475569' },
  langRow: { flexDirection: 'row', gap: 10 },
  langBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#1E293B', borderRadius: 12, padding: 11, borderWidth: 1.5, borderColor: '#2D3D55' },
  langBtnOn: { borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.12)' },
  langFlag: { fontSize: 20 },
  langName: { flex: 1, fontSize: 13, fontWeight: '600', color: '#64748B' },
  checkDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center' },
  confirmWrap: { borderRadius: 13, overflow: 'hidden' },
  confirmBtn: { height: 44, alignItems: 'center', justifyContent: 'center' },
  confirmText: { color: 'white', fontSize: 14, fontWeight: '700' },
});