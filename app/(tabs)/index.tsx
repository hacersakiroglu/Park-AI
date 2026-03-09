// app/(tabs)/index.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { AlertCircle, CheckCircle, ChevronRight, MapPin, Navigation, TrendingDown } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const { width: W } = Dimensions.get('window');

const parkingLots = [
  {
    id: 1, name: 'Kızılay Otopark', address: 'Atatürk Bulvarı, Çankaya', totalSlots: 60,
    zones: [
      { id: 'A', name: 'A Blok', total: 20, occupied: 16, color: '#EF4444', freeSlots: ['A-5', 'A-8', 'A-14', 'A-19'] },
      { id: 'B', name: 'B Blok', total: 20, occupied: 9, color: '#F59E0B', freeSlots: ['B-2', 'B-6', 'B-7', 'B-11', 'B-13', 'B-15', 'B-16', 'B-18', 'B-20'] },
      { id: 'C', name: 'C Blok', total: 20, occupied: 4, color: '#10B981', freeSlots: ['C-1', 'C-3', 'C-5', 'C-7', 'C-9', 'C-11', 'C-13', 'C-15', 'C-17', 'C-19'] },
    ],
  },
  {
    id: 2, name: 'Ulus Otopark', address: 'Ulus Meydanı, Altındağ', totalSlots: 40,
    zones: [
      { id: 'A', name: 'A Blok', total: 20, occupied: 5, color: '#10B981', freeSlots: ['A-1', 'A-2', 'A-3', 'A-4', 'A-6', 'A-7', 'A-8', 'A-9', 'A-10'] },
      { id: 'B', name: 'B Blok', total: 20, occupied: 18, color: '#EF4444', freeSlots: ['B-4', 'B-17'] },
    ],
  },
  {
    id: 3, name: 'Çankaya Otopark', address: 'Tunalı Hilmi Cad., Çankaya', totalSlots: 30,
    zones: [
      { id: 'A', name: 'A Blok', total: 15, occupied: 7, color: '#F59E0B', freeSlots: ['A-2', 'A-4', 'A-6', 'A-8', 'A-10', 'A-12', 'A-14'] },
      { id: 'B', name: 'B Blok', total: 15, occupied: 3, color: '#10B981', freeSlots: ['B-1', 'B-2', 'B-3', 'B-4', 'B-5', 'B-6', 'B-7', 'B-8'] },
    ],
  },
  {
    id: 4, name: 'Bahçelievler Otopark', address: 'Bahçelievler Mah., Çankaya', totalSlots: 25,
    zones: [
      { id: 'A', name: 'A Blok', total: 13, occupied: 11, color: '#EF4444', freeSlots: ['A-3', 'A-9'] },
      { id: 'B', name: 'B Blok', total: 12, occupied: 11, color: '#EF4444', freeSlots: ['B-7'] },
    ],
  },
  {
    id: 5, name: 'Maltepe Otopark', address: 'Maltepe Cad., Altındağ', totalSlots: 35,
    zones: [
      { id: 'A', name: 'A Blok', total: 18, occupied: 4, color: '#10B981', freeSlots: ['A-1', 'A-2', 'A-3', 'A-5', 'A-6', 'A-7', 'A-8', 'A-9', 'A-10', 'A-11', 'A-12', 'A-13', 'A-14', 'A-15'] },
      { id: 'B', name: 'B Blok', total: 17, occupied: 4, color: '#10B981', freeSlots: ['B-1', 'B-2', 'B-3', 'B-4', 'B-5', 'B-6', 'B-7', 'B-8', 'B-9', 'B-10', 'B-11', 'B-12', 'B-13'] },
    ],
  },
];

const initialDetections = [
  { slot: '#A-07', zone: 'A Blok', time: 2, status: 'dolu' },
  { slot: '#C-12', zone: 'C Blok', time: 5, status: 'bos' },
  { slot: '#B-03', zone: 'B Blok', time: 8, status: 'dolu' },
  { slot: '#A-15', zone: 'A Blok', time: 12, status: 'dolu' },
];

const demoSlots = ['A-01','A-04','A-11','B-02','B-09','B-14','C-03','C-08','C-16','C-20'];
const demoZones = ['A Blok','B Blok','C Blok'];
const demoStatuses: ('dolu' | 'bos')[] = ['dolu', 'bos'];

function GaugeChart({ percent }: { percent: number }) {
  const cx = 130, cy = 110, radius = 90;
  const clamp = Math.min(Math.max(percent, 0), 100);
  const angle = (clamp / 100) * 180;
  const rad = (angle - 180) * (Math.PI / 180);
  const ex = cx + radius * Math.cos(rad);
  const ey = cy + radius * Math.sin(rad);
  const color = clamp >= 80 ? '#EF4444' : clamp >= 50 ? '#F59E0B' : '#10B981';
  const bgPath = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;
  const fgPath = clamp === 0 ? '' : `M ${cx - radius} ${cy} A ${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 1 ${ex} ${ey}`;
  const label = clamp >= 80 ? 'KRİTİK DOLU' : clamp >= 50 ? 'YARI DOLU' : 'MÜSAİT';
  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={260} height={130}>
        <Path d={bgPath} fill="none" stroke="#1E293B" strokeWidth="16" strokeLinecap="round" />
        {fgPath ? <Path d={fgPath} fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" /> : null}
      </Svg>
      <View style={{ position: 'absolute', bottom: 0, alignItems: 'center' }}>
        <Text style={{ fontSize: 38, fontWeight: '900', color }}>{clamp}%</Text>
        <Text style={{ fontSize: 11, color: '#64748B', letterSpacing: 1.5 }}>{label}</Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedLot, setSelectedLot] = useState(parkingLots[0]);
  const [showLotPicker, setShowLotPicker] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [liveDetections, setLiveDetections] = useState(initialDetections);
  const [liveZones, setLiveZones] = useState(selectedLot.zones);
  const [lastUpdate, setLastUpdate] = useState('Az önce');
  const [secondsAgo, setSecondsAgo] = useState(0);
  const demoRef = useRef<any>(null);
  const timerRef = useRef<any>(null);

  // Seçili otopark değişince zone'ları güncelle
  useEffect(() => {
    setLiveZones(selectedLot.zones);
  }, [selectedLot]);

  // Demo modu başlat/durdur
  useEffect(() => {
    if (demoMode) {
      // Her 4 saniyede yeni tespit ekle
      demoRef.current = setInterval(() => {
        const slot = demoSlots[Math.floor(Math.random() * demoSlots.length)];
        const zone = demoZones[Math.floor(Math.random() * demoZones.length)];
        const status = demoStatuses[Math.floor(Math.random() * 2)];

        setLiveDetections(prev => {
          const updated = [{ slot: `#${slot}`, zone, time: 0, status }, ...prev.slice(0, 3)];
          return updated.map((d, i) => ({ ...d, time: i * 2 }));
        });

        // Doluluk oynasın
        setLiveZones(prev => prev.map(z => {
          const delta = Math.floor(Math.random() * 3) - 1;
          const newOcc = Math.min(Math.max(z.occupied + delta, 0), z.total);
          return { ...z, occupied: newOcc };
        }));

        setSecondsAgo(0);
        setLastUpdate('Az önce');
      }, 4000);

      // Saniye sayacı
      timerRef.current = setInterval(() => {
        setSecondsAgo(s => {
          const next = s + 1;
          setLastUpdate(next < 60 ? `${next} sn önce` : `${Math.floor(next / 60)} dk önce`);
          return next;
        });
      }, 1000);
    } else {
      if (demoRef.current) clearInterval(demoRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
      setLiveZones(selectedLot.zones);
      setLiveDetections(initialDetections);
      setLastUpdate('Az önce');
    }
    return () => {
      if (demoRef.current) clearInterval(demoRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [demoMode]);

  const totalOccupied = liveZones.reduce((s, z) => s + z.occupied, 0);
  const totalSlots = liveZones.reduce((s, z) => s + z.total, 0);
  const occupancyPercent = Math.round((totalOccupied / totalSlots) * 100);

  // En iyi (en boş) bölgeyi bul
  const bestZone = [...liveZones].sort((a, b) =>
    (a.occupied / a.total) - (b.occupied / b.total)
  )[0];
  const bestFreeSlots = bestZone.freeSlots.slice(0, 3);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Otopark Seçici */}
        <TouchableOpacity style={styles.lotSelector} onPress={() => setShowLotPicker(true)} activeOpacity={0.8}>
          <View style={styles.lotSelectorLeft}>
            <View style={styles.lotIcon}>
              <MapPin size={18} color="#60A5FA" />
            </View>
            <View>
              <Text style={styles.lotSelectorLabel}>Seçili Otopark</Text>
              <Text style={styles.lotSelectorName}>{selectedLot.name}</Text>
            </View>
          </View>
          <View style={styles.changeBadge}>
            <Text style={styles.changeBadgeText}>Değiştir</Text>
            <ChevronRight size={14} color="#60A5FA" />
          </View>
        </TouchableOpacity>

        {/* Demo Modu Butonu */}
        <TouchableOpacity
          style={[styles.demoBtn, demoMode && styles.demoBtnActive]}
          onPress={() => setDemoMode(d => !d)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={demoMode ? ['#7C3AED', '#2563EB'] : ['#1E293B', '#1E293B']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={[StyleSheet.absoluteFill, { borderRadius: 14 }]}
          />
          <View style={[styles.demoDot, { backgroundColor: demoMode ? '#A78BFA' : '#475569' }]} />
          <Text style={[styles.demoBtnText, demoMode && { color: 'white' }]}>
            {demoMode ? `Demo Aktif · ${lastUpdate}` : 'Demo Modu Başlat'}
          </Text>
          {demoMode && (
            <View style={styles.demoLivePill}>
              <View style={styles.demoLiveDot} />
              <Text style={styles.demoLiveText}>CANLI</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* EN YAKIN BOŞ YER — öne çıkarılmış kart */}
        <View style={[styles.bestSlotCard, { borderColor: bestZone.color + '40' }]}>
          <LinearGradient colors={[bestZone.color + '20', bestZone.color + '05']} style={[StyleSheet.absoluteFill, { borderRadius: 20 }]} />
          <View style={styles.bestSlotHeader}>
            <View style={[styles.bestSlotIcon, { backgroundColor: bestZone.color + '25' }]}>
              <Navigation size={18} color={bestZone.color} />
            </View>
            <View style={styles.bestSlotInfo}>
              <Text style={styles.bestSlotLabel}>En Yakın Boş Yerler</Text>
              <Text style={[styles.bestSlotZone, { color: bestZone.color }]}>{bestZone.name}</Text>
            </View>
            <View style={[styles.freeBadge, { backgroundColor: bestZone.color + '20', borderColor: bestZone.color + '40' }]}>
              <Text style={[styles.freeBadgeText, { color: bestZone.color }]}>
                {bestZone.total - bestZone.occupied} Boş
              </Text>
            </View>
          </View>
          <View style={styles.slotChips}>
            {bestFreeSlots.map((slot, i) => (
              <View key={i} style={[styles.slotChip, { borderColor: bestZone.color + '50', backgroundColor: bestZone.color + '15' }]}>
                <View style={[styles.slotChipDot, { backgroundColor: bestZone.color }]} />
                <Text style={[styles.slotChipText, { color: bestZone.color }]}>{slot}</Text>
              </View>
            ))}
            {bestZone.freeSlots.length > 3 && (
              <View style={[styles.slotChip, { borderColor: '#334155', backgroundColor: '#1E293B' }]}>
                <Text style={styles.slotChipTextGray}>+{bestZone.freeSlots.length - 3} daha</Text>
              </View>
            )}
          </View>
        </View>

        {/* Gauge Kartı */}
        <View style={styles.gaugeCard}>
          <View style={styles.gaugeHeader}>
            <View>
              <Text style={styles.gaugeTitle}>Genel Doluluk</Text>
              <Text style={styles.gaugeSubtitle}>{selectedLot.address}</Text>
            </View>
            <View style={[styles.statusPill, { borderColor: occupancyPercent >= 80 ? '#EF444440' : occupancyPercent >= 50 ? '#F59E0B40' : '#10B98140' }]}>
              <TrendingDown size={12} color={occupancyPercent >= 80 ? '#EF4444' : occupancyPercent >= 50 ? '#F59E0B' : '#10B981'} />
              <Text style={[styles.statusPillText, { color: occupancyPercent >= 80 ? '#EF4444' : occupancyPercent >= 50 ? '#F59E0B' : '#10B981' }]}>
                {occupancyPercent >= 80 ? 'Kritik' : occupancyPercent >= 50 ? 'Orta' : 'Müsait'}
              </Text>
            </View>
          </View>
          <GaugeChart percent={occupancyPercent} />
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#EF4444' }]}>{totalOccupied}</Text>
              <Text style={styles.statLabel}>Dolu</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#10B981' }]}>{totalSlots - totalOccupied}</Text>
              <Text style={styles.statLabel}>Boş</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#60A5FA' }]}>{totalSlots}</Text>
              <Text style={styles.statLabel}>Toplam</Text>
            </View>
          </View>
        </View>

        {/* Bölge Kartları */}
        <Text style={styles.sectionTitle}>Bölge Durumu</Text>
        <View style={styles.zonesRow}>
          {liveZones.map(zone => {
            const pct = Math.round((zone.occupied / zone.total) * 100);
            const free = zone.total - zone.occupied;
            return (
              <TouchableOpacity key={zone.id} style={[styles.zoneCard, { borderColor: zone.color + '30' }]} onPress={() => router.push('/cameras')} activeOpacity={0.8}>
                <LinearGradient colors={[zone.color + '25', zone.color + '08']} style={[StyleSheet.absoluteFill, { borderRadius: 18 }]} />
                <View style={styles.zoneHeader}>
                  <View style={[styles.zoneIcon, { backgroundColor: zone.color + '30' }]}>
                    <Text style={[styles.zoneIconText, { color: zone.color }]}>{zone.id}</Text>
                  </View>
                  <Text style={[styles.zonePct, { color: zone.color }]}>{pct}%</Text>
                </View>
                <Text style={styles.zoneName}>{zone.name}</Text>
                <View style={styles.zoneProgressBg}>
                  <View style={[styles.zoneProgressFill, { width: `${pct}%` as any, backgroundColor: zone.color }]} />
                </View>
                {/* Boş slot sayısı */}
                <Text style={[styles.zoneFreeText, { color: zone.color }]}>
                  {free > 0 ? `${free} boş yer` : 'Dolu'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Son Aktiviteler — güven değeri kaldırıldı */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Son Aktiviteler</Text>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>CANLI</Text>
          </View>
        </View>
        <View style={styles.detectionList}>
          {liveDetections.map((d, i) => (
            <View key={i} style={styles.detectionItem}>
              <View style={[styles.detectionIcon, { backgroundColor: d.status === 'dolu' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)' }]}>
                {d.status === 'dolu' ? <AlertCircle size={18} color="#EF4444" /> : <CheckCircle size={18} color="#10B981" />}
              </View>
              <View style={styles.detectionInfo}>
                <Text style={styles.detectionSlot}>
                  <Text style={styles.detectionSlotBold}>{d.slot}</Text>
                  <Text style={styles.detectionZone}> · {d.zone}</Text>
                </Text>
                <Text style={styles.detectionTime}>{d.time} dk önce</Text>
              </View>
              <View style={[styles.statusBadge, {
                backgroundColor: d.status === 'dolu' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
                borderColor: d.status === 'dolu' ? '#EF444430' : '#10B98130'
              }]}>
                <Text style={[styles.statusBadgeText, { color: d.status === 'dolu' ? '#EF4444' : '#10B981' }]}>
                  {d.status === 'dolu' ? 'DOLU' : 'BOŞ'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Otopark Seçim Modal */}
      <Modal visible={showLotPicker} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Otopark Seç</Text>
            <Text style={styles.modalSubtitle}>Görüntülemek istediğiniz otoparkı seçin</Text>
            {parkingLots.map(lot => {
              const occ = lot.zones.reduce((s, z) => s + z.occupied, 0);
              const tot = lot.zones.reduce((s, z) => s + z.total, 0);
              const pct = Math.round((occ / tot) * 100);
              const color = pct >= 80 ? '#EF4444' : pct >= 50 ? '#F59E0B' : '#10B981';
              const isSelected = selectedLot.id === lot.id;
              return (
                <TouchableOpacity key={lot.id} style={[styles.lotCard, isSelected && styles.lotCardSelected]}
                  onPress={() => { setSelectedLot(lot); setShowLotPicker(false); }} activeOpacity={0.8}>
                  <View style={styles.lotCardLeft}>
                    <View style={[styles.lotCardIcon, { backgroundColor: color + '20' }]}>
                      <MapPin size={20} color={color} />
                    </View>
                    <View>
                      <Text style={styles.lotCardName}>{lot.name}</Text>
                      <Text style={styles.lotCardAddress}>{lot.address}</Text>
                    </View>
                  </View>
                  <View style={styles.lotCardRight}>
                    <Text style={[styles.lotCardPct, { color }]}>{pct}%</Text>
                    <Text style={styles.lotCardSlots}>{occ}/{tot}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowLotPicker(false)}>
              <Text style={styles.closeButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  content: { padding: 16, paddingBottom: 32 },
  demoBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 14, height: 46, paddingHorizontal: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#1E293B' },
  demoBtnActive: { borderColor: '#7C3AED' },
  demoDot: { width: 8, height: 8, borderRadius: 4 },
  demoBtnText: { flex: 1, fontSize: 13, fontWeight: '600', color: '#475569' },
  demoLivePill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(167,139,250,0.2)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  demoLiveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#A78BFA' },
  demoLiveText: { fontSize: 10, fontWeight: '800', color: '#A78BFA' },

  lotSelector: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#0F172A', borderRadius: 18, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#1E293B' },
  lotSelectorLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  lotIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: 'rgba(96,165,250,0.1)', alignItems: 'center', justifyContent: 'center' },
  lotSelectorLabel: { fontSize: 11, color: '#64748B' },
  lotSelectorName: { fontSize: 15, fontWeight: '700', color: 'white' },
  changeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(96,165,250,0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(96,165,250,0.2)' },
  changeBadgeText: { color: '#60A5FA', fontSize: 12, fontWeight: '600' },

  // En iyi slot kartı
  bestSlotCard: { borderRadius: 20, padding: 16, marginBottom: 12, borderWidth: 1, overflow: 'hidden' },
  bestSlotHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  bestSlotIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  bestSlotInfo: { flex: 1 },
  bestSlotLabel: { fontSize: 11, color: '#64748B' },
  bestSlotZone: { fontSize: 15, fontWeight: '700' },
  freeBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, borderWidth: 1 },
  freeBadgeText: { fontSize: 12, fontWeight: '700' },
  slotChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1 },
  slotChipDot: { width: 6, height: 6, borderRadius: 3 },
  slotChipText: { fontSize: 13, fontWeight: '700' },
  slotChipTextGray: { fontSize: 13, fontWeight: '600', color: '#475569' },

  gaugeCard: { backgroundColor: '#0F172A', borderRadius: 24, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: '#1E293B' },
  gaugeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  gaugeTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  gaugeSubtitle: { fontSize: 12, color: '#64748B', marginTop: 2 },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1, backgroundColor: 'rgba(255,255,255,0.04)' },
  statusPillText: { fontSize: 12, fontWeight: '600' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 8, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#1E293B' },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 26, fontWeight: '900' },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#1E293B' },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 12 },
  zonesRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  zoneCard: { flex: 1, borderRadius: 18, padding: 14, borderWidth: 1, overflow: 'hidden' },
  zoneHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  zoneIcon: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  zoneIconText: { fontSize: 14, fontWeight: '900' },
  zonePct: { fontSize: 20, fontWeight: '900' },
  zoneName: { fontSize: 12, color: '#94A3B8', marginBottom: 8 },
  zoneProgressBg: { height: 5, backgroundColor: '#1E293B', borderRadius: 3, marginBottom: 6, overflow: 'hidden' },
  zoneProgressFill: { height: '100%', borderRadius: 3 },
  zoneFreeText: { fontSize: 11, fontWeight: '700', marginTop: 2 },

  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(239,68,68,0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444' },
  liveText: { color: '#EF4444', fontSize: 11, fontWeight: '700' },
  detectionList: { gap: 8 },
  detectionItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#1E293B', gap: 12 },
  detectionIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  detectionInfo: { flex: 1 },
  detectionSlot: { fontSize: 14 },
  detectionSlotBold: { fontWeight: '700', color: 'white' },
  detectionZone: { color: '#64748B' },
  detectionTime: { fontSize: 12, color: '#475569', marginTop: 3 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  statusBadgeText: { fontSize: 11, fontWeight: '700' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#0F172A', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: '#1E293B', gap: 12 },
  modalHandle: { width: 40, height: 4, backgroundColor: '#334155', borderRadius: 2, alignSelf: 'center', marginBottom: 8 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  modalSubtitle: { fontSize: 13, color: '#64748B', marginBottom: 4 },
  lotCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#1E293B', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#334155' },
  lotCardSelected: { borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.1)' },
  lotCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  lotCardIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  lotCardName: { fontSize: 15, fontWeight: '700', color: 'white' },
  lotCardAddress: { fontSize: 12, color: '#64748B', marginTop: 2 },
  lotCardRight: { alignItems: 'flex-end' },
  lotCardPct: { fontSize: 20, fontWeight: '900' },
  lotCardSlots: { fontSize: 12, color: '#64748B' },
  closeButton: { backgroundColor: '#1E293B', borderRadius: 14, height: 50, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  closeButtonText: { color: '#94A3B8', fontSize: 15, fontWeight: '600' },
});