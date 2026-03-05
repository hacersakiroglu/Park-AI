// app/splash.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Car, ChevronRight, MapPin, ShieldCheck } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from './_hooks/useLanguage';

function ParkingIcon() {
  const pulse = useRef(new Animated.Value(0)).current;
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 1500, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 1500, useNativeDriver: true }),
    ])).start();
    Animated.loop(Animated.sequence([
      Animated.timing(ring1, { toValue: 1, duration: 2000, useNativeDriver: true }),
      Animated.timing(ring1, { toValue: 0, duration: 0, useNativeDriver: true }),
    ])).start();
    setTimeout(() => {
      Animated.loop(Animated.sequence([
        Animated.timing(ring2, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(ring2, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])).start();
    }, 700);
  }, []);

  const ring1Scale = ring1.interpolate({ inputRange: [0, 1], outputRange: [1, 2.2] });
  const ring1Opacity = ring1.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 0.2, 0] });
  const ring2Scale = ring2.interpolate({ inputRange: [0, 1], outputRange: [1, 2.2] });
  const ring2Opacity = ring2.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 0.2, 0] });
  const iconScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1.05] });

  return (
    <View style={styles.iconWrapper}>
      <Animated.View style={[styles.ring, { transform: [{ scale: ring1Scale }], opacity: ring1Opacity }]} />
      <Animated.View style={[styles.ring, { transform: [{ scale: ring2Scale }], opacity: ring2Opacity }]} />
      <Animated.View style={[styles.iconCircle, { transform: [{ scale: iconScale }] }]}>
        <LinearGradient colors={['#1D4ED8', '#2563EB', '#3B82F6']} style={styles.iconGradient}>
          <Car size={52} color="white" strokeWidth={1.5} />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

function ParkingGrid() {
  const slots = [
    { color: '#EF4444', delay: 0 },
    { color: '#10B981', delay: 200 },
    { color: '#EF4444', delay: 400 },
    { color: '#10B981', delay: 600 },
    { color: '#10B981', delay: 800 },
    { color: '#EF4444', delay: 1000 },
  ];

  return (
    <View style={styles.gridRow}>
      {slots.map((slot, i) => {
        const anim = useRef(new Animated.Value(0.4)).current;
        useEffect(() => {
          setTimeout(() => {
            Animated.loop(Animated.sequence([
              Animated.timing(anim, { toValue: 1, duration: 1200, useNativeDriver: true }),
              Animated.timing(anim, { toValue: 0.4, duration: 1200, useNativeDriver: true }),
            ])).start();
          }, slot.delay);
        }, []);
        return <Animated.View key={i} style={[styles.gridSlot, { backgroundColor: slot.color, opacity: anim }]} />;
      })}
    </View>
  );
}

export default function SplashScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0A0F1E', '#0F172A', '#0A1628']} style={StyleSheet.absoluteFill} />

      <Animated.View style={[styles.content, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>

        <View style={styles.badges}>
          <View style={styles.badge}>
            <ShieldCheck size={12} color="#10B981" />
            <Text style={styles.badgeText}>YOLOv8</Text>
          </View>
          <View style={styles.badge}>
            <MapPin size={12} color="#60A5FA" />
            <Text style={styles.badgeText}>Smart Parking</Text>
          </View>
        </View>

        <ParkingIcon />
        <ParkingGrid />

        {/* Lotify başlık */}
        <View style={styles.titleBlock}>
          <Text style={styles.titleL}>L</Text>
          <Text style={styles.titleO}>o</Text>
          <Text style={styles.titleT}>t</Text>
          <Text style={styles.titleI}>i</Text>
          <Text style={styles.titleF}>f</Text>
          <Text style={styles.titleY}>y</Text>
        </View>
        <Text style={styles.tagline}>AI-Powered Parking Intelligence</Text>

        <Text style={styles.subtitle}>{t.welcomeSub}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: '#10B981' }]}>98%</Text>
            <Text style={styles.statLabel}>{t.accuracy}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: '#60A5FA' }]}>YOLOv8</Text>
            <Text style={styles.statLabel}>Model</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: '#F59E0B' }]}>RT</Text>
            <Text style={styles.statLabel}>Real-Time</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.buttonWrapper} onPress={() => router.push('/auth')} activeOpacity={0.85}>
          <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.button}>
            <Text style={styles.buttonText}>{t.getStarted}</Text>
            <ChevronRight color="white" size={22} />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      <Text style={styles.footer}>Developed by Hacer Sakiroglu</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  badges: { flexDirection: 'row', gap: 10, marginBottom: 32 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.06)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  badgeText: { color: '#94A3B8', fontSize: 12, fontWeight: '600' },
  iconWrapper: { width: 140, height: 140, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  ring: { position: 'absolute', width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: '#2563EB' },
  iconCircle: { width: 100, height: 100, borderRadius: 50, overflow: 'hidden' },
  iconGradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  gridRow: { flexDirection: 'row', gap: 8, marginBottom: 28 },
  gridSlot: { width: 36, height: 22, borderRadius: 6 },
  titleBlock: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  titleL: { fontSize: 48, fontWeight: '900', color: '#2563EB' },
  titleO: { fontSize: 48, fontWeight: '900', color: '#3B82F6' },
  titleT: { fontSize: 48, fontWeight: '900', color: '#60A5FA' },
  titleI: { fontSize: 48, fontWeight: '900', color: '#7C3AED' },
  titleF: { fontSize: 48, fontWeight: '900', color: '#8B5CF6' },
  titleY: { fontSize: 48, fontWeight: '900', color: '#A78BFA' },
  tagline: { fontSize: 12, color: '#475569', letterSpacing: 1.5, marginBottom: 14, textTransform: 'uppercase' },
  subtitle: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 22, marginBottom: 28, paddingHorizontal: 10 },
  statsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 20, marginBottom: 32, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', width: '100%' },
  statCard: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 10, color: '#475569', marginTop: 2 },
  statDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.08)' },
  buttonWrapper: { width: '100%', borderRadius: 16, overflow: 'hidden' },
  button: { height: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '700' },
  footer: { textAlign: 'center', paddingBottom: 28, color: '#334155', fontSize: 12 },
});