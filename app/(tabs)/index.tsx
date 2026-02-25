import { LinearGradient } from 'expo-linear-gradient';
import { Activity, Bike, Camera, Car, Languages, ShieldCheck, Truck } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Dil verilerini saha analizine uygun genel terimlerle güncelledik
const translations = {
  en: {
    analysis: "AI Field Analysis",         // Trafik yerine Saha Analizi
    totalScan: "Total Detections",        // Toplam Tespit
    accuracy: "Precision Rate",           // Hassasiyet Oranı
    recent: "Latest Activity",            // Son Aktiviteler
    car: "Light Vehicle",                 // Binek yerine Hafif Araç
    truck: "Heavy Equipment",             // Kamyon yerine Ağır Ekipman/Vasıta
    bike: "Two-Wheeler",                  // Motosiklet yerine İki Tekerlekli
    start: "Initialize Scanner",          // Taramayı Başlat
    ago: "mins ago"
  },
  tr: {
    analysis: "AI Saha Analizi",
    totalScan: "Toplam Tespit",
    accuracy: "Hassasiyet Oranı",
    recent: "Son Aktiviteler",
    car: "Hafif Araç",
    truck: "Ağır Ekipman",
    bike: "İki Tekerlekli",
    start: "Analizi Başlat",
    ago: "dk önce"
  }
};

export default function DashboardScreen() {
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const t = translations[lang];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Vision Guard AI</Text>
          <Text style={styles.summaryText}>{t.analysis}</Text> 
        </View>
        
        <TouchableOpacity 
          style={styles.langButton} 
          onPress={() => setLang(lang === 'tr' ? 'en' : 'tr')}
        >
          <Languages color="#60A5FA" size={20} />
          <Text style={styles.langText}>{lang.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Activity color="#60A5FA" size={24} />
            <Text style={styles.statValue}>1,284</Text>
            <Text style={styles.statLabel}>{t.totalScan}</Text>
          </View>
          <View style={styles.statCard}>
            <ShieldCheck color="#10B981" size={24} />
            <Text style={styles.statValue}>98.2%</Text>
            <Text style={styles.statLabel}>{t.accuracy}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t.recent}</Text>
        
        <TouchableOpacity style={styles.detectionCard}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
            <Car color="#3B82F6" size={28} />
          </View>
          <View style={styles.detectionInfo}>
            <Text style={styles.vehicleType}>{t.car}</Text>
            <Text style={styles.detectionTime}>2 {t.ago} • 94%</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.detectionCard}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
            <Truck color="#F59E0B" size={28} />
          </View>
          <View style={styles.detectionInfo}>
            <Text style={styles.vehicleType}>{t.truck}</Text>
            <Text style={styles.detectionTime}>5 {t.ago} • 88%</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.detectionCard}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
            <Bike color="#8B5CF6" size={28} />
          </View>
          <View style={styles.detectionInfo}>
            <Text style={styles.vehicleType}>{t.bike}</Text>
            <Text style={styles.detectionTime}>12 {t.ago} • 91%</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.scanButton}>
          <LinearGradient
            colors={['#2563EB', '#7C3AED']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <Camera color="white" size={20} />
            <Text style={styles.buttonText}>{t.start}</Text>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    marginTop: 20 
  },
  header: { marginBottom: 10 },
  langButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#1E293B', 
    padding: 8, 
    borderRadius: 12, 
    gap: 6,
    borderWidth: 1,
    borderColor: '#334155'
  },
  langText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  scrollContent: { padding: 20 },
  greeting: { fontSize: 28, fontWeight: '900', color: 'white' },
  summaryText: { fontSize: 16, color: '#94A3B8', marginTop: 4 },
  statsGrid: { flexDirection: 'row', gap: 15, marginBottom: 30 },
  statCard: { 
    flex: 1, backgroundColor: '#1E293B', padding: 20, borderRadius: 20,
    borderWidth: 1, borderColor: '#334155', alignItems: 'center' 
  },
  statValue: { fontSize: 22, fontWeight: 'bold', color: 'white', marginTop: 8 },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: 'white', marginBottom: 15 },
  detectionCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B',
    padding: 15, borderRadius: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#334155'
  },
  iconBox: { width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  detectionInfo: { marginLeft: 15 },
  vehicleType: { fontSize: 16, fontWeight: '600', color: 'white' },
  detectionTime: { fontSize: 12, color: '#64748B', marginTop: 2 },
  scanButton: { marginTop: 20, borderRadius: 15, overflow: 'hidden' },
  gradientButton: { 
    height: 55, flexDirection: 'row', alignItems: 'center', 
    justifyContent: 'center', gap: 10 
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' }
});