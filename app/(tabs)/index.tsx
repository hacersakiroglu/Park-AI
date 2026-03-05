// app/(tabs)/index.tsx — Dashboard
// app/(tabs)/index.tsx — Otopark Dashboard
import { LinearGradient } from 'expo-linear-gradient';
import { Car, Clock, MapPin, TrendingDown, TrendingUp } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { useLanguage } from '../_hooks/useLanguage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock veri
const BLOCKS = [
  { id: 'A', name: 'A Blok', total: 20, dolu: 16, color: '#EF4444', accent: 'rgba(239,68,68,0.1)' },
  { id: 'B', name: 'B Blok', total: 20, dolu: 9,  color: '#F59E0B', accent: 'rgba(245,158,11,0.1)' },
  { id: 'C', name: 'C Blok', total: 20, dolu: 4,  color: '#10B981', accent: 'rgba(16,185,129,0.1)' },
];

const ACTIVITIES = [
  { id: 1, blok: 'A Blok', slot: '#A-07', durum: 'dolu',  sure: '2 dk önce',  conf: 94 },
  { id: 2, blok: 'C Blok', slot: '#C-12', durum: 'bos',   sure: '5 dk önce',  conf: 91 },
  { id: 3, blok: 'B Blok', slot: '#B-03', durum: 'dolu',  sure: '8 dk önce',  conf: 88 },
  { id: 4, blok: 'A Blok', slot: '#A-15', durum: 'bos',   sure: '12 dk önce', conf: 96 },
  { id: 5, blok: 'B Blok', slot: '#B-09', durum: 'dolu',  sure: '18 dk önce', conf: 82 },
];

// Gauge (yarım halka) bileşeni
function GaugeChart({ percent, color }: { percent: number; color: string }) {
  const size = SCREEN_WIDTH * 0.44;
  const radius = size * 0.38;
  const cx = size / 2;
  const cy = size * 0.58;
  const strokeWidth = 14;
  const circumference = Math.PI * radius;
  const filled = (percent / 100) * circumference;
  const animVal = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animVal, { toValue: percent, duration: 1000, useNativeDriver: false }).start();
  }, [percent]);

  // Yarım daire path (sol → sağ)
  const bgPath = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  const angle = (percent / 100) * Math.PI;
  const endX = cx - radius * Math.cos(angle) * -1 + (cx - radius) * 0 ;
  // Hesap: başlangıç (cx-radius, cy), bitiş noktası
  const ex = cx + radius * Math.cos(Math.PI - angle);
  const ey = cy - radius * Math.sin(Math.PI - angle);
  const largearc = angle > Math.PI / 2 ? 1 : 0;
  const fillPath = percent > 0
    ? `M ${cx - radius} ${cy} A ${radius} ${radius} 0 ${percent > 50 ? 1 : 0} 1 ${ex} ${ey}`
    : '';

  return (
    <Svg width={size} height={size * 0.65}>
      {/* Arka plan yayı */}
      <Path d={bgPath} fill="none" stroke="#1E293B" strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Doluluk yayı */}
      {percent > 0 && (
        <Path d={fillPath} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      )}
      {/* Merkez yüzde */}
      <SvgText x={cx} y={cy - 8} textAnchor="middle" fill="white" fontSize="28" fontWeight="bold">
        {percent}%
      </SvgText>
      <SvgText x={cx} y={cy + 12} textAnchor="middle" fill="#64748B" fontSize="11">
        {percent >= 80 ? 'KRİTİK' : percent >= 50 ? 'YOĞUN' : 'MÜSAIT'}
      </SvgText>
    </Svg>
  );
}

export default function DashboardScreen() {
  const { lang } = useLanguage();
  const [blocks, setBlocks] = useState(BLOCKS);

  const totalDolu = blocks.reduce((s, b) => s + b.dolu, 0);
  const totalSlot = blocks.reduce((s, b) => s + b.total, 0);
  const totalBos = totalSlot - totalDolu;
  const genelYuzde = Math.round((totalDolu / totalSlot) * 100);
  const genelRenk = genelYuzde >= 80 ? '#EF4444' : genelYuzde >= 50 ? '#F59E0B' : '#10B981';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── GENEL DURUM KARTI ──────────────────── */}
        <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.mainCard}>
          <View style={styles.mainCardTop}>
            <View>
              <Text style={styles.mainCardTitle}>{lang === 'tr' ? 'Genel Doluluk' : 'Total Occupancy'}</Text>
              <Text style={styles.mainCardSub}>{totalSlot} {lang === 'tr' ? 'park yeri' : 'parking slots'}</Text>
            </View>
            <View style={[styles.trendBadge, { backgroundColor: genelYuzde >= 80 ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)' }]}>
              {genelYuzde >= 50
                ? <TrendingUp size={14} color={genelRenk} />
                : <TrendingDown size={14} color={genelRenk} />}
              <Text style={[styles.trendText, { color: genelRenk }]}>
                {genelYuzde >= 80 ? (lang === 'tr' ? 'Kritik' : 'Critical') : genelYuzde >= 50 ? (lang === 'tr' ? 'Yoğun' : 'Busy') : (lang === 'tr' ? 'Müsait' : 'Available')}
              </Text>
            </View>
          </View>

          {/* Gauge */}
          <View style={styles.gaugeWrapper}>
            <GaugeChart percent={genelYuzde} color={genelRenk} />
          </View>

          {/* Özet sayılar */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: '#EF4444' }]}>{totalDolu}</Text>
              <Text style={styles.summaryLabel}>{lang === 'tr' ? 'Dolu' : 'Occupied'}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: '#10B981' }]}>{totalBos}</Text>
              <Text style={styles.summaryLabel}>{lang === 'tr' ? 'Boş' : 'Free'}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: '#60A5FA' }]}>{totalSlot}</Text>
              <Text style={styles.summaryLabel}>{lang === 'tr' ? 'Toplam' : 'Total'}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* ── BLOK KARTLARI ──────────────────────── */}
        <Text style={styles.sectionTitle}>{lang === 'tr' ? 'Bölge Durumu' : 'Zone Status'}</Text>
        <View style={styles.blocksRow}>
          {blocks.map(block => {
            const yuzde = Math.round((block.dolu / block.total) * 100);
            return (
              <TouchableOpacity key={block.id} style={[styles.blockCard, { borderColor: block.color + '40' }]} activeOpacity={0.8}>
                <LinearGradient colors={[block.accent, '#0F172A']} style={styles.blockGradient}>
                  <View style={styles.blockHeader}>
                    <View style={[styles.blockBadge, { backgroundColor: block.color }]}>
                      <Text style={styles.blockBadgeText}>{block.id}</Text>
                    </View>
                    <Text style={[styles.blockPercent, { color: block.color }]}>{yuzde}%</Text>
                  </View>
                  <Text style={styles.blockName}>{block.name}</Text>
                  <View style={styles.blockProgressBg}>
                    <View style={[styles.blockProgressFill, { width: `${yuzde}%` as any, backgroundColor: block.color }]} />
                  </View>
                  <Text style={styles.blockDetail}>
                    {block.dolu}/{block.total} {lang === 'tr' ? 'dolu' : 'occ.'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── SON AKTİVİTELER ────────────────────── */}
        <View style={styles.activityHeader}>
          <Text style={styles.sectionTitle}>{lang === 'tr' ? 'Son Tespitler' : 'Recent Detections'}</Text>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.livePillText}>CANLI</Text>
          </View>
        </View>

        {ACTIVITIES.map(act => (
          <View key={act.id} style={styles.activityCard}>
            <View style={[styles.activityIcon, {
              backgroundColor: act.durum === 'dolu' ? 'rgba(239,68,68,0.12)' : 'rgba(16,185,129,0.12)'
            }]}>
              <Car size={18} color={act.durum === 'dolu' ? '#EF4444' : '#10B981'} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activitySlot}>
                {act.slot}
                <Text style={{ color: '#64748B', fontWeight: '400' }}> • {act.blok}</Text>
              </Text>
              <View style={styles.activityMeta}>
                <Clock size={11} color="#64748B" />
                <Text style={styles.activityTime}>{act.sure}</Text>
                <MapPin size={11} color="#64748B" />
                <Text style={styles.activityConf}>%{act.conf} güven</Text>
              </View>
            </View>
            <View style={[styles.activityBadge, {
              backgroundColor: act.durum === 'dolu' ? 'rgba(239,68,68,0.12)' : 'rgba(16,185,129,0.12)'
            }]}>
              <Text style={[styles.activityBadgeText, {
                color: act.durum === 'dolu' ? '#EF4444' : '#10B981'
              }]}>
                {act.durum === 'dolu' ? (lang === 'tr' ? 'DOLU' : 'FULL') : (lang === 'tr' ? 'BOŞ' : 'FREE')}
              </Text>
            </View>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  scroll: { padding: 16, paddingBottom: 40 },

  // Ana kart
  mainCard: { borderRadius: 24, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: '#1E293B' },
  mainCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  mainCardTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  mainCardSub: { fontSize: 13, color: '#64748B', marginTop: 2 },
  trendBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  trendText: { fontSize: 12, fontWeight: '700' },
  gaugeWrapper: { alignItems: 'center', marginVertical: 4 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#1E293B' },
  summaryItem: { alignItems: 'center' },
  summaryNum: { fontSize: 24, fontWeight: '900' },
  summaryLabel: { fontSize: 11, color: '#64748B', marginTop: 2 },
  summaryDivider: { width: 1, backgroundColor: '#1E293B' },

  // Bloklar
  sectionTitle: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 12 },
  blocksRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  blockCard: { flex: 1, borderRadius: 16, overflow: 'hidden', borderWidth: 1 },
  blockGradient: { padding: 14 },
  blockHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  blockBadge: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  blockBadgeText: { color: 'white', fontSize: 13, fontWeight: '800' },
  blockPercent: { fontSize: 18, fontWeight: '900' },
  blockName: { fontSize: 12, color: '#94A3B8', marginBottom: 8 },
  blockProgressBg: { height: 4, backgroundColor: '#1E293B', borderRadius: 2, marginBottom: 6, overflow: 'hidden' },
  blockProgressFill: { height: '100%', borderRadius: 2 },
  blockDetail: { fontSize: 11, color: '#64748B' },

  // Aktiviteler
  activityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(239,68,68,0.12)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444' },
  livePillText: { color: '#EF4444', fontSize: 11, fontWeight: '700' },
  activityCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#1E293B' },
  activityIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  activityInfo: { flex: 1 },
  activitySlot: { fontSize: 14, fontWeight: '700', color: 'white', marginBottom: 4 },
  activityMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  activityTime: { fontSize: 11, color: '#64748B', marginRight: 6 },
  activityConf: { fontSize: 11, color: '#64748B' },
  activityBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  activityBadgeText: { fontSize: 11, fontWeight: '700' },
});
