// app/(tabs)/map.tsx
import { AlertCircle, CheckCircle, MapPin, Navigation } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';

const { width: W } = Dimensions.get('window');
const MAP_H = W * 0.85;

const parkingLots = [
  { id: 1, name: 'Kızılay Otopark', address: 'Atatürk Bulvarı, Çankaya', x: W * 0.45, y: MAP_H * 0.42, total: 60, occupied: 29, color: '#F59E0B' },
  { id: 2, name: 'Ulus Otopark', address: 'Ulus Meydanı, Altındağ', x: W * 0.65, y: MAP_H * 0.18, total: 40, occupied: 23, color: '#EF4444' },
  { id: 3, name: 'Çankaya Otopark', address: 'Tunalı Hilmi Cad., Çankaya', x: W * 0.25, y: MAP_H * 0.68, total: 30, occupied: 10, color: '#10B981' },
  { id: 4, name: 'Bahçelievler Otopark', address: 'Bahçelievler Mah., Çankaya', x: W * 0.78, y: MAP_H * 0.58, total: 25, occupied: 22, color: '#EF4444' },
  { id: 5, name: 'Maltepe Otopark', address: 'Maltepe Cad., Altındağ', x: W * 0.15, y: MAP_H * 0.35, total: 35, occupied: 8, color: '#10B981' },
];

const roads = [
  { x1: 0, y1: MAP_H * 0.42, x2: W, y2: MAP_H * 0.42 },
  { x1: W * 0.45, y1: 0, x2: W * 0.45, y2: MAP_H },
  { x1: 0, y1: MAP_H * 0.68, x2: W, y2: MAP_H * 0.68 },
  { x1: W * 0.25, y1: 0, x2: W * 0.25, y2: MAP_H },
  { x1: W * 0.72, y1: 0, x2: W * 0.72, y2: MAP_H },
];

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const [selectedLot, setSelectedLot] = useState<typeof parkingLots[0] | null>(null);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>

      {/* Harita */}
      <View style={styles.mapContainer}>
        <Svg width={W} height={MAP_H}>
          {/* Arka plan bloklar */}
          <Rect x={0} y={0} width={W} height={MAP_H} fill="#0A0F1E" />
          {/* Bloklar */}
          {[
            { x: W * 0.05, y: MAP_H * 0.05, w: W * 0.15, h: MAP_H * 0.3 },
            { x: W * 0.05, y: MAP_H * 0.48, w: W * 0.15, h: MAP_H * 0.18 },
            { x: W * 0.3, y: MAP_H * 0.05, w: W * 0.1, h: MAP_H * 0.3 },
            { x: W * 0.5, y: MAP_H * 0.05, w: W * 0.18, h: MAP_H * 0.1 },
            { x: W * 0.5, y: MAP_H * 0.25, w: W * 0.18, h: MAP_H * 0.12 },
            { x: W * 0.77, y: MAP_H * 0.05, w: W * 0.18, h: MAP_H * 0.45 },
            { x: W * 0.3, y: MAP_H * 0.48, w: W * 0.1, h: MAP_H * 0.25 },
            { x: W * 0.5, y: MAP_H * 0.48, w: W * 0.18, h: MAP_H * 0.25 },
            { x: W * 0.05, y: MAP_H * 0.73, w: W * 0.35, h: MAP_H * 0.22 },
            { x: W * 0.5, y: MAP_H * 0.78, w: W * 0.45, h: MAP_H * 0.17 },
          ].map((b, i) => (
            <Rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="#0F172A" rx="4" />
          ))}
          {/* Yollar */}
          {roads.map((r, i) => (
            <Line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#1E293B" strokeWidth="12" />
          ))}
          {/* Yol çizgileri */}
          {roads.map((r, i) => (
            <Line key={`d${i}`} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#334155" strokeWidth="1" strokeDasharray="8,8" />
          ))}
          {/* Otopark pinleri */}
          {parkingLots.map(lot => {
            const pct = Math.round((lot.occupied / lot.total) * 100);
            const isSelected = selectedLot?.id === lot.id;
            return (
              <React.Fragment key={lot.id}>
                {/* Glow */}
                <Circle cx={lot.x} cy={lot.y} r={isSelected ? 28 : 20} fill={lot.color} opacity="0.15" />
                <Circle cx={lot.x} cy={lot.y} r={isSelected ? 20 : 14} fill={lot.color} opacity="0.9" />
                <SvgText x={lot.x} y={lot.y + 5} fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">{pct}%</SvgText>
              </React.Fragment>
            );
          })}
          {/* Konum (kullanıcı) */}
          <Circle cx={W * 0.45} cy={MAP_H * 0.65} r={8} fill="#2563EB" />
          <Circle cx={W * 0.45} cy={MAP_H * 0.65} r={16} fill="#2563EB" opacity="0.2" />
        </Svg>

        {/* Otopark pin butonları — SVG üstüne */}
        {parkingLots.map(lot => (
          <TouchableOpacity
            key={lot.id}
            style={[styles.pinHitArea, { left: lot.x - 22, top: lot.y - 22 }]}
            onPress={() => setSelectedLot(selectedLot?.id === lot.id ? null : lot)}
          />
        ))}

        {/* Legend */}
        <View style={styles.legend}>
          {[
            { color: '#10B981', label: 'Müsait' },
            { color: '#F59E0B', label: 'Orta' },
            { color: '#EF4444', label: 'Dolu' },
          ].map((l, i) => (
            <View key={i} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: l.color }]} />
              <Text style={styles.legendText}>{l.label}</Text>
            </View>
          ))}
        </View>

        {/* Konum butonu */}
        <TouchableOpacity style={styles.locationBtn}>
          <Navigation size={18} color="#60A5FA" />
        </TouchableOpacity>
      </View>

      {/* Seçili otopark bilgisi */}
      {selectedLot && (
        <View style={styles.selectedCard}>
          <View style={styles.selectedHeader}>
            <View style={[styles.selectedIcon, { backgroundColor: selectedLot.color + '20' }]}>
              <MapPin size={20} color={selectedLot.color} />
            </View>
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedName}>{selectedLot.name}</Text>
              <Text style={styles.selectedAddress}>{selectedLot.address}</Text>
            </View>
            <View style={styles.selectedPctBox}>
              <Text style={[styles.selectedPct, { color: selectedLot.color }]}>
                {Math.round((selectedLot.occupied / selectedLot.total) * 100)}%
              </Text>
            </View>
          </View>
          <View style={styles.selectedStats}>
            <View style={styles.selectedStat}>
              <AlertCircle size={14} color="#EF4444" />
              <Text style={styles.selectedStatText}>{selectedLot.occupied} Dolu</Text>
            </View>
            <View style={styles.selectedStat}>
              <CheckCircle size={14} color="#10B981" />
              <Text style={styles.selectedStatText}>{selectedLot.total - selectedLot.occupied} Boş</Text>
            </View>
            <View style={styles.selectedStat}>
              <MapPin size={14} color="#60A5FA" />
              <Text style={styles.selectedStatText}>{selectedLot.total} Toplam</Text>
            </View>
          </View>
        </View>
      )}

      {/* Otopark listesi */}
      <ScrollView style={styles.list} contentContainerStyle={{ padding: 16, gap: 10 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.listTitle}>Tüm Otoparklar</Text>
        {parkingLots.map(lot => {
          const pct = Math.round((lot.occupied / lot.total) * 100);
          return (
            <TouchableOpacity key={lot.id} style={[styles.listItem, selectedLot?.id === lot.id && styles.listItemSelected]} onPress={() => setSelectedLot(selectedLot?.id === lot.id ? null : lot)} activeOpacity={0.8}>
              <View style={[styles.listIcon, { backgroundColor: lot.color + '20' }]}>
                <MapPin size={16} color={lot.color} />
              </View>
              <View style={styles.listInfo}>
                <Text style={styles.listName}>{lot.name}</Text>
                <View style={styles.listProgressBg}>
                  <View style={[styles.listProgressFill, { width: `${pct}%` as any, backgroundColor: lot.color }]} />
                </View>
              </View>
              <View style={styles.listRight}>
                <Text style={[styles.listPct, { color: lot.color }]}>{pct}%</Text>
                <Text style={styles.listSlots}>{lot.occupied}/{lot.total}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  mapContainer: { position: 'relative', height: MAP_H, borderBottomWidth: 1, borderBottomColor: '#1E293B' },
  pinHitArea: { position: 'absolute', width: 44, height: 44 },
  legend: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', gap: 10, backgroundColor: 'rgba(0,0,0,0.7)', padding: 8, borderRadius: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: '#94A3B8', fontSize: 11 },
  locationBtn: { position: 'absolute', bottom: 12, right: 12, backgroundColor: 'rgba(15,23,42,0.9)', padding: 10, borderRadius: 12, borderWidth: 1, borderColor: '#1E293B' },
  selectedCard: { backgroundColor: '#0F172A', margin: 12, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#1E293B' },
  selectedHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  selectedIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  selectedInfo: { flex: 1 },
  selectedName: { fontSize: 15, fontWeight: '700', color: 'white' },
  selectedAddress: { fontSize: 12, color: '#64748B', marginTop: 2 },
  selectedPctBox: { alignItems: 'center' },
  selectedPct: { fontSize: 24, fontWeight: '900' },
  selectedStats: { flexDirection: 'row', gap: 16 },
  selectedStat: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  selectedStatText: { color: '#94A3B8', fontSize: 13 },
  list: { flex: 1 },
  listTitle: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 8 },
  listItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#1E293B', gap: 12 },
  listItemSelected: { borderColor: '#2563EB' },
  listIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  listInfo: { flex: 1, gap: 6 },
  listName: { fontSize: 14, fontWeight: '600', color: 'white' },
  listProgressBg: { height: 4, backgroundColor: '#1E293B', borderRadius: 2, overflow: 'hidden' },
  listProgressFill: { height: '100%', borderRadius: 2 },
  listRight: { alignItems: 'flex-end' },
  listPct: { fontSize: 16, fontWeight: '800' },
  listSlots: { fontSize: 11, color: '#64748B', marginTop: 2 },
});