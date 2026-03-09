// app/(tabs)/cameras.tsx
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { Activity, AlertCircle, Camera, CheckCircle, FlipHorizontal, RefreshCw, Wifi } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Animated, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { useLanguage } from '../_hooks/useLanguage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAMERA_HEIGHT = SCREEN_WIDTH * 0.75;

type Detection = { id: number; x: number; y: number; w: number; h: number; class: string; conf: number; };

export default function ParkingCameraScreen() {
  const { t, lang } = useLanguage();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [detections, setDetections] = useState<Detection[]>([]);
  const [scanning, setScanning] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('—');
  const [errorMsg, setErrorMsg] = useState('');
  const cameraRef = useRef<CameraView>(null);
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  // Hesaplamalar
  const dolu = detections.filter(d => d.class === 'not empty' || d.class === 'dolu').length;
  const bos = detections.filter(d => d.class === 'empty' || d.class === 'bos').length;
  const total = detections.length;
  const dolulukYuzde = total > 0 ? Math.round((dolu / total) * 100) : 0;
  
  const dolulukRenk = dolulukYuzde >= 80 ? '#EF4444' : dolulukYuzde >= 50 ? '#F59E0B' : '#10B981';
  const dolulukLabel = lang === 'tr'
    ? dolulukYuzde >= 80 ? 'Kritik Dolu' : dolulukYuzde >= 50 ? 'Yarı Dolu' : 'Müsait'
    : dolulukYuzde >= 80 ? 'Critical' : dolulukYuzde >= 50 ? 'Half Full' : 'Available';

  const startScanAnimation = () => {
    scanLineAnim.setValue(0);
    Animated.timing(scanLineAnim, { toValue: 1, duration: 1500, useNativeDriver: false }).start();
  };

  const scanLineY = scanLineAnim.interpolate({ inputRange: [0, 1], outputRange: [0, CAMERA_HEIGHT] });

  const handleScan = async () => {
    if (!cameraRef.current || scanning) return;
    
    setScanning(true);
    setErrorMsg('');
    startScanAnimation();

    try {
      // Fotoğraf çekimi
      const photo = await cameraRef.current.takePictureAsync({ 
        base64: true, 
        quality: 0.5 // Boyutu optimize etmek için 0.5 idealdir
      });

      if (!photo?.base64) {
        setErrorMsg('Fotoğraf verisi alınamadı');
        setScanning(false);
        return;
      }

      // --- ROBOFLOW AYARLARI ---
      const projectID = "park-s8eey"; // Buraya proje adını yaz (örn: otopark-tespiti)
      const version = "1";    // Buraya versiyon numarasını yaz
      const apiKey = "Biq2rHSf7ETHvduAlhfx";    // Buraya Private API Key yaz
      
      const url = `https://detect.roboflow.com/${projectID}/${version}?api_key=${apiKey}&confidence=80`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: photo.base64,
      });

      // Gelen yanıtı önce metin olarak al (Hata ayıklama için kritik)
      const responseText = await response.text();

      if (!response.ok) {
        // Eğer HTTP hatası varsa (401, 404, 500 vb.)
        console.error('Roboflow API Hatası:', responseText);
        setErrorMsg(`API Hatası: ${response.status}`);
        setScanning(false);
        return;
      }

      const data = JSON.parse(responseText);

      if (!data.predictions) {
        setErrorMsg('Tahmin verisi alınamadı');
        setScanning(false);
        return;
      }

      // Koordinatları ekran boyutuna göre ölçeklendir
      const imgW = data.image?.width || 640;
      const imgH = data.image?.height || 480;
      const scaleX = SCREEN_WIDTH / imgW;
      const scaleY = CAMERA_HEIGHT / imgH;

      const mapped: Detection[] = data.predictions.map((p: any, i: number) => ({
        id: i + 1,
        x: (p.x - p.width / 2) * scaleX,
        y: (p.y - p.height / 2) * scaleY,
        w: p.width * scaleX,
        h: p.height * scaleY,
        class: p.class,
        conf: p.confidence,
      }));

      setDetections(mapped);
      setLastUpdate(lang === 'tr' ? 'Az önce' : 'Just now');
      
    } catch (e: any) {
      console.error('İşlem Hatası:', e);
      setErrorMsg(e.message.includes('JSON') ? 'Sunucu geçersiz yanıt döndürdü' : 'Bağlantı hatası');
    } finally {
      setScanning(false);
    }
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Camera size={48} color="#60A5FA" />
        <Text style={styles.permissionText}>
          {lang === 'tr' ? 'Otopark tespiti için kamera izni gerekli' : 'Camera permission required'}
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>{lang === 'tr' ? 'İzin Ver' : 'Grant Permission'}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Üst Panel */}
      <View style={styles.topPanel}>
        <View style={styles.occupancyRow}>
          <View style={styles.occupancyLeft}>
            <View style={[styles.statusDot, { backgroundColor: dolulukRenk }]} />
            <View>
              <Text style={styles.occupancyLabel}>{lang === 'tr' ? 'Doluluk Durumu' : 'Occupancy Status'}</Text>
              <Text style={[styles.occupancyStatus, { color: dolulukRenk }]}>
                {total > 0 ? dolulukLabel : (lang === 'tr' ? 'Tarama Bekleniyor' : 'Awaiting Scan')}
              </Text>
            </View>
          </View>
          <View style={styles.occupancyRight}>
            <Text style={[styles.occupancyPercent, { color: dolulukRenk }]}>{dolulukYuzde}%</Text>
            <Text style={styles.occupancyDetail}>{dolu}/{total > 0 ? total : '—'} {lang === 'tr' ? 'dolu' : 'occupied'}</Text>
          </View>
        </View>
        
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${dolulukYuzde}%`, backgroundColor: dolulukRenk }]} />
        </View>

        {errorMsg ? <Text style={styles.errorText}>⚠️ {errorMsg}</Text> : null}

        <View style={styles.statsRow}>
          {[
            { icon: CheckCircle, num: bos, label: lang === 'tr' ? 'Boş' : 'Free', color: '#10B981' },
            { icon: AlertCircle, num: dolu, label: lang === 'tr' ? 'Dolu' : 'Full', color: '#EF4444' },
            { icon: Activity, num: total || '—', label: lang === 'tr' ? 'Toplam' : 'Total', color: '#60A5FA' },
            { icon: Wifi, num: 'CANLI', label: 'Mod', color: '#94A3B8' },
          ].map((s, i) => (
            <View key={i} style={[styles.statChip, { borderColor: s.color + '40' }]}>
              <s.icon size={13} color={s.color} />
              <Text style={[styles.statChipNum, { color: s.color }]}>{s.num}</Text>
              <Text style={styles.statChipLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Kamera Alanı */}
      <View style={styles.cameraContainer}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
        
        {/* Tespit Çerçeveleri */}
        {detections.length > 0 && (
          <Svg width={SCREEN_WIDTH} height={CAMERA_HEIGHT} style={StyleSheet.absoluteFill} pointerEvents="none">
            {detections.map(det => {
              const isFull = det.class === 'not empty' || det.class === 'dolu';
              const color = isFull ? '#EF4444' : '#10B981';
              const bgColor = isFull ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)';
              return (
                <React.Fragment key={det.id}>
                  <Rect x={det.x} y={det.y} width={det.w} height={det.h} fill={bgColor} />
                  <Rect x={det.x} y={det.y} width={det.w} height={det.h} fill="none" stroke={color} strokeWidth="2" rx="4" />
                  <Rect x={det.x} y={det.y - 22} width={Math.max(det.w, 60)} height={20} fill={color} rx="3" />
                  <SvgText x={det.x + 5} y={det.y - 7} fill="white" fontSize="10" fontWeight="bold">
                    {isFull ? (lang === 'tr' ? 'DOLU' : 'FULL') : (lang === 'tr' ? 'BOŞ' : 'FREE')} {Math.round(det.conf * 100)}%
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
        )}

        {scanning && <Animated.View style={[styles.scanLine, { top: scanLineY }]} pointerEvents="none" />}

        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>● CANLI</Text>
        </View>

        <TouchableOpacity style={styles.flipButton} onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}>
          <FlipHorizontal size={20} color="white" />
        </TouchableOpacity>

        <View style={styles.updateBadge}>
          <RefreshCw size={10} color="#94A3B8" />
          <Text style={styles.updateText}>{lastUpdate}</Text>
        </View>
      </View>

      {/* Alt Panel */}
      <View style={styles.bottomPanel}>
        {detections.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.detailScroll}>
            {detections.map(det => (
              <View key={det.id} style={[styles.detailCard, {
                borderColor: (det.class === 'not empty' || det.class === 'dolu') ? '#EF444440' : '#10B98140',
                backgroundColor: (det.class === 'not empty' || det.class === 'dolu') ? 'rgba(239,68,68,0.08)' : 'rgba(16,185,129,0.08)'
              }]}>
                <Text style={[styles.detailSlot, { color: (det.class === 'not empty' || det.class === 'dolu') ? '#EF4444' : '#10B981' }]}>
                  #{det.id} { (det.class === 'not empty' || det.class === 'dolu') ? (lang === 'tr' ? 'Dolu' : 'Full') : (lang === 'tr' ? 'Boş' : 'Free')}
                </Text>
                <Text style={styles.detailConf}>%{Math.round(det.conf * 100)}</Text>
              </View>
            ))}
          </ScrollView>
        )}

        <TouchableOpacity style={[styles.scanButton, scanning && { opacity: 0.6 }]} onPress={handleScan} disabled={scanning}>
          <LinearGradient colors={scanning ? ['#334155', '#1E293B'] : ['#2563EB', '#1D4ED8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.scanGradient}>
            {scanning ? <ActivityIndicator color="white" /> : <Camera size={20} color="white" />}
            <Text style={styles.scanText}>
              {scanning ? (lang === 'tr' ? 'Analiz Ediliyor...' : 'Analyzing...') : (lang === 'tr' ? 'Otoparkı Tara' : 'Scan Parking')}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Styles kısmında doluluk barı için küçük bir düzeltme yaptım (flex: undefined hatasını önlemek için)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  permissionContainer: { flex: 1, backgroundColor: '#0A0F1E', alignItems: 'center', justifyContent: 'center', padding: 30, gap: 20 },
  permissionText: { color: '#94A3B8', fontSize: 16, textAlign: 'center', lineHeight: 24 },
  permissionButton: { backgroundColor: '#2563EB', paddingHorizontal: 30, paddingVertical: 14, borderRadius: 14 },
  permissionButtonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  topPanel: { backgroundColor: '#0F172A', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#1E293B' },
  occupancyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  occupancyLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  occupancyLabel: { fontSize: 11, color: '#64748B' },
  occupancyStatus: { fontSize: 15, fontWeight: '700' },
  occupancyRight: { alignItems: 'flex-end' },
  occupancyPercent: { fontSize: 28, fontWeight: '900' },
  occupancyDetail: { fontSize: 12, color: '#64748B' },
  progressBg: { height: 6, backgroundColor: '#1E293B', borderRadius: 3, marginBottom: 10, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  errorText: { color: '#F59E0B', fontSize: 12, marginBottom: 8, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statChip: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#1E293B', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 6, borderWidth: 1 },
  statChipNum: { fontSize: 12, fontWeight: '700' },
  statChipLabel: { fontSize: 10, color: '#64748B' },
  cameraContainer: { flex: 1, position: 'relative', overflow: 'hidden' },
  camera: { flex: 1 },
  scanLine: { position: 'absolute', left: 0, right: 0, height: 2, backgroundColor: '#60A5FA', opacity: 0.8, zIndex: 10 },
  liveBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444' },
  liveText: { color: '#EF4444', fontSize: 11, fontWeight: '700' },
  flipButton: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.6)', padding: 8, borderRadius: 12 },
  updateBadge: { position: 'absolute', bottom: 12, right: 12, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  updateText: { color: '#94A3B8', fontSize: 10 },
  bottomPanel: { backgroundColor: '#0F172A', paddingTop: 10, paddingHorizontal: 16, paddingBottom: 12, borderTopWidth: 1, borderTopColor: '#1E293B', gap: 10 },
  detailScroll: { marginBottom: 2 },
  detailCard: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, marginRight: 8, borderWidth: 1, alignItems: 'center' },
  detailSlot: { fontSize: 12, fontWeight: '700' },
  detailConf: { fontSize: 11, color: '#64748B', marginTop: 2 },
  scanButton: { borderRadius: 14, overflow: 'hidden' },
  scanGradient: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  scanText: { color: 'white', fontSize: 16, fontWeight: '700' },
});