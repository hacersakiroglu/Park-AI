// app/(tabs)/analytics.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { Activity, AlertCircle, BarChart2, Clock, TrendingDown, TrendingUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BarChart } from '../_components/BarChart';
import { LineChart } from '../_components/LineChart';

const { width: W } = Dimensions.get('window');

const weeklyData = [
  { label: 'Pzt', pct: 45 }, { label: 'Sal', pct: 62 }, { label: 'Çar', pct: 78 },
  { label: 'Per', pct: 55 }, { label: 'Cum', pct: 88 }, { label: 'Cmt', pct: 72 }, { label: 'Paz', pct: 38 },
];
const hourlyData = [
  { label: '08', pct: 20 }, { label: '10', pct: 55 }, { label: '12', pct: 85 },
  { label: '14', pct: 70 }, { label: '16', pct: 90 }, { label: '18', pct: 65 }, { label: '20', pct: 30 },
];
const monthlyData = [
  { label: 'Oca', pct: 55 }, { label: 'Şub', pct: 60 }, { label: 'Mar', pct: 72 },
  { label: 'Nis', pct: 68 }, { label: 'May', pct: 80 }, { label: 'Haz', pct: 85 },
];
const peakHours = [
  { time: '16:00 – 17:00', label: 'Akşam Çıkışı', pct: 94, color: '#EF4444' },
  { time: '12:00 – 13:00', label: 'Öğle Arası', pct: 87, color: '#F59E0B' },
  { time: '09:00 – 10:00', label: 'Sabah Girişi', pct: 76, color: '#F59E0B' },
  { time: '20:00 – 21:00', label: 'Akşam Yemeği', pct: 52, color: '#10B981' },
];
const zoneStats = [
  { name: 'A Blok', avg: 82, peak: 97, color: '#EF4444' },
  { name: 'B Blok', avg: 61, peak: 88, color: '#F59E0B' },
  { name: 'C Blok', avg: 38, peak: 65, color: '#10B981' },
];

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'haftalik' | 'saatlik' | 'aylik'>('haftalik');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  const chartData = activeTab === 'haftalik' ? weeklyData : activeTab === 'saatlik' ? hourlyData : monthlyData;
  const avgOcc = Math.round(chartData.reduce((s, d) => s + d.pct, 0) / chartData.length);
  const maxOcc = Math.max(...chartData.map(d => d.pct));
  const minOcc = Math.min(...chartData.map(d => d.pct));
  const trend = chartData[chartData.length - 1].pct - chartData[0].pct;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* İstatistik Kartları */}
        <View style={styles.statsGrid}>
          {[
            { label: 'Ort. Doluluk', value: `${avgOcc}%`, icon: Activity, color: '#2563EB' },
            { label: 'Zirve', value: `${maxOcc}%`, icon: TrendingUp, color: '#EF4444' },
            { label: 'En Düşük', value: `${minOcc}%`, icon: TrendingDown, color: '#10B981' },
            { label: 'Trend', value: `${trend > 0 ? '+' : ''}${trend}%`, icon: BarChart2, color: trend > 0 ? '#EF4444' : '#10B981' },
          ].map((s, i) => (
            <View key={i} style={[styles.statCard, { borderColor: s.color + '30' }]}>
              <LinearGradient colors={[s.color + '20', s.color + '05']} style={[StyleSheet.absoluteFill, { borderRadius: 18 }]} />
              <View style={[styles.statIcon, { backgroundColor: s.color + '25' }]}>
                <s.icon size={16} color={s.color} />
              </View>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Grafik Kartı */}
        <View style={styles.chartCard}>
          <View style={styles.tabRow}>
            {(['haftalik', 'saatlik', 'aylik'] as const).map(t => (
              <TouchableOpacity key={t} style={[styles.tab, activeTab === t && styles.tabActive]} onPress={() => setActiveTab(t)}>
                <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>
                  {t === 'haftalik' ? 'Haftalık' : t === 'saatlik' ? 'Saatlik' : 'Aylık'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.chartTypeRow}>
            <TouchableOpacity style={[styles.chartTypeBtn, chartType === 'line' && styles.chartTypeBtnActive]} onPress={() => setChartType('line')}>
              <Activity size={14} color={chartType === 'line' ? '#60A5FA' : '#475569'} />
              <Text style={[styles.chartTypeTxt, chartType === 'line' && styles.chartTypeTxtActive]}>Çizgi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.chartTypeBtn, chartType === 'bar' && styles.chartTypeBtnActive]} onPress={() => setChartType('bar')}>
              <BarChart2 size={14} color={chartType === 'bar' ? '#60A5FA' : '#475569'} />
              <Text style={[styles.chartTypeTxt, chartType === 'bar' && styles.chartTypeTxtActive]}>Bar</Text>
            </TouchableOpacity>
          </View>
          {chartType === 'line' ? <LineChart data={chartData} color="#2563EB" /> : <BarChart data={chartData} />}
        </View>

        {/* Bölge Karşılaştırması */}
        <Text style={styles.sectionTitle}>Bölge Karşılaştırması</Text>
        <View style={styles.zoneCards}>
          {zoneStats.map((z, i) => (
            <View key={i} style={[styles.zoneCard, { borderColor: z.color + '30' }]}>
              <LinearGradient colors={[z.color + '20', z.color + '05']} style={[StyleSheet.absoluteFill, { borderRadius: 16 }]} />
              <View style={styles.zoneCardHeader}>
                <Text style={[styles.zoneCardName, { color: z.color }]}>{z.name}</Text>
                <Text style={[styles.zoneCardAvg, { color: z.color }]}>{z.avg}%</Text>
              </View>
              <Text style={styles.zoneCardLabel}>Ortalama doluluk</Text>
              <View style={styles.zoneProgress}>
                <View style={[styles.zoneProgressFill, { width: `${z.avg}%` as any, backgroundColor: z.color }]} />
              </View>
              <View style={styles.zoneCardFooter}>
                <AlertCircle size={12} color={z.color} />
                <Text style={[styles.zoneCardPeak, { color: z.color }]}>Zirve: %{z.peak}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Zirve Saatler */}
        <Text style={styles.sectionTitle}>Zirve Saatler</Text>
        <View style={styles.peakList}>
          {peakHours.map((p, i) => (
            <View key={i} style={styles.peakItem}>
              <View style={[styles.peakRank, { backgroundColor: p.color + '20' }]}>
                <Text style={[styles.peakRankText, { color: p.color }]}>#{i + 1}</Text>
              </View>
              <View style={styles.peakInfo}>
                <Text style={styles.peakTime}>{p.time}</Text>
                <Text style={styles.peakLabel}>{p.label}</Text>
              </View>
              <View style={styles.peakRight}>
                <View style={styles.peakBarBg}>
                  <View style={[styles.peakBarFill, { width: `${p.pct}%` as any, backgroundColor: p.color }]} />
                </View>
                <Text style={[styles.peakPct, { color: p.color }]}>{p.pct}%</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Son 24 Saat */}
        <View style={styles.summaryCard}>
          <LinearGradient colors={['#1E293B', '#0F172A']} style={[StyleSheet.absoluteFill, { borderRadius: 20 }]} />
          <View style={styles.summaryHeader}>
            <Clock size={18} color="#60A5FA" />
            <Text style={styles.summaryTitle}>Son 24 Saat Özeti</Text>
          </View>
          <View style={styles.summaryRow}>
            {[
              { label: 'Toplam Tespit', value: '1,284', color: '#60A5FA' },
              { label: 'Dolu Tespit', value: '847', color: '#EF4444' },
              { label: 'Boş Tespit', value: '437', color: '#10B981' },
            ].map((s, i) => (
              <View key={i} style={styles.summaryItem}>
                <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
                <Text style={styles.summaryLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  content: { padding: 16, paddingBottom: 32 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  statCard: { width: (W - 42) / 2, borderRadius: 18, padding: 14, borderWidth: 1, overflow: 'hidden' },
  statIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statValue: { fontSize: 26, fontWeight: '900', marginBottom: 2 },
  statLabel: { fontSize: 12, color: '#64748B' },
  chartCard: { backgroundColor: '#0F172A', borderRadius: 24, padding: 16, marginBottom: 24, borderWidth: 1, borderColor: '#1E293B' },
  tabRow: { flexDirection: 'row', backgroundColor: '#1E293B', borderRadius: 12, padding: 3, marginBottom: 14, gap: 2 },
  tab: { flex: 1, paddingVertical: 7, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '#2563EB' },
  tabText: { fontSize: 13, color: '#475569', fontWeight: '600' },
  tabTextActive: { color: 'white' },
  chartTypeRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  chartTypeBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: '#1E293B' },
  chartTypeBtnActive: { borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.1)' },
  chartTypeTxt: { fontSize: 12, color: '#475569', fontWeight: '600' },
  chartTypeTxtActive: { color: '#60A5FA' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 12 },
  zoneCards: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  zoneCard: { flex: 1, borderRadius: 16, padding: 12, borderWidth: 1, overflow: 'hidden' },
  zoneCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  zoneCardName: { fontSize: 13, fontWeight: '700' },
  zoneCardAvg: { fontSize: 20, fontWeight: '900' },
  zoneCardLabel: { fontSize: 10, color: '#475569', marginBottom: 8 },
  zoneProgress: { height: 5, backgroundColor: '#1E293B', borderRadius: 3, marginBottom: 8, overflow: 'hidden' },
  zoneProgressFill: { height: '100%', borderRadius: 3 },
  zoneCardFooter: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  zoneCardPeak: { fontSize: 11, fontWeight: '600' },
  peakList: { gap: 8, marginBottom: 24 },
  peakItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#1E293B', gap: 12 },
  peakRank: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  peakRankText: { fontSize: 13, fontWeight: '800' },
  peakInfo: { flex: 1 },
  peakTime: { fontSize: 14, fontWeight: '700', color: 'white' },
  peakLabel: { fontSize: 12, color: '#64748B', marginTop: 2 },
  peakRight: { alignItems: 'flex-end', gap: 4 },
  peakBarBg: { width: 80, height: 5, backgroundColor: '#1E293B', borderRadius: 3, overflow: 'hidden' },
  peakBarFill: { height: '100%', borderRadius: 3 },
  peakPct: { fontSize: 13, fontWeight: '800' },
  summaryCard: { borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#1E293B', overflow: 'hidden' },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  summaryTitle: { fontSize: 15, fontWeight: '700', color: 'white' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center' },
  summaryValue: { fontSize: 22, fontWeight: '900' },
  summaryLabel: { fontSize: 11, color: '#64748B', marginTop: 3, textAlign: 'center' },
});