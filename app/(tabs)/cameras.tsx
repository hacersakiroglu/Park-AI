// app/(tabs)/cameras.tsx
import axios from 'axios';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CheckCircle, Image as ImageIcon, Play, Upload, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../_hooks/useLanguage';

export default function CamerasScreen() {
  const { t, lang } = useLanguage();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [detections, setDetections] = useState<any[]>([]);

  const handlePickImage = async (mode: 'camera' | 'library') => {
    const options: ImagePicker.ImagePickerOptions = { allowsEditing: true, aspect: [16, 9] as [number, number], quality: 0.7 };
    const result = mode === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
    if (!result.canceled) { setImage(result.assets[0].uri); setDetections([]); }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64 = await FileSystem.readAsStringAsync(image, { encoding: 'base64' });
      const response = await axios({
        method: 'POST',
        url: 'https://detect.roboflow.com/visionguard-ai/1',
        params: { api_key: 'KENDI_API_KEYIN', confidence: 35 },
        data: base64,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      setDetections(response.data.predictions);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.mainPreviewCard}>
          {image ? (
            <View style={styles.previewBox}>
              <Image source={{ uri: image }} style={styles.previewImg} />
              <TouchableOpacity style={styles.closeBtn} onPress={() => { setImage(null); setDetections([]); }}>
                <X color="white" size={18} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.emptyPreview} onPress={() => handlePickImage('library')}>
              <View style={styles.previewIconCircle}><ImageIcon color="#3B82F6" size={30} /></View>
              <Text style={styles.previewPlaceholder}>{t.pick}</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => handlePickImage('camera')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(59,130,246,0.1)' }]}><Camera color="#3B82F6" size={24} /></View>
            <Text style={styles.actionTitle}>{lang === 'tr' ? 'Kamera' : 'Camera'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => handlePickImage('library')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(16,185,129,0.1)' }]}><Upload color="#10B981" size={24} /></View>
            <Text style={styles.actionTitle}>{lang === 'tr' ? 'Galeri' : 'Gallery'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>{t.recent}</Text>
          {detections.length === 0 && <Text style={styles.emptyText}>{t.placeholder}</Text>}
          {detections.map((det, i) => (
            <View key={i} style={styles.activityItem}>
              <View style={styles.activityIcon}><CheckCircle color="#10B981" size={18} /></View>
              <View>
                <Text style={styles.activityTitle}>{det.class.toUpperCase()}</Text>
                <Text style={styles.activitySub}>%{Math.round(det.confidence * 100)} {t.accuracy}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.analyzeButton, (!image || loading) && { opacity: 0.5 }]} onPress={runAnalysis} disabled={loading || !image}>
          <LinearGradient colors={['#3B82F6', '#2563EB']} style={styles.btnGradient}>
            {loading ? <ActivityIndicator color="white" /> : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Play color="white" size={18} fill="white" />
                <Text style={styles.btnText}>{t.start}</Text>
              </View>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  mainPreviewCard: { width: '100%', height: 220, backgroundColor: '#1E293B', borderRadius: 24, overflow: 'hidden', marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  previewBox: { width: '100%', height: '100%' },
  previewImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  emptyPreview: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  previewIconCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(59,130,246,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  previewPlaceholder: { color: '#64748B', fontSize: 13 },
  closeBtn: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.5)', padding: 5, borderRadius: 10 },
  actionGrid: { flexDirection: 'row', gap: 15, marginBottom: 20 },
  actionCard: { flex: 1, backgroundColor: '#1E293B', padding: 20, borderRadius: 24, borderWidth: 1, borderColor: '#334155' },
  actionIconBg: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  actionTitle: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  section: { marginTop: 10 },
  sectionHeader: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  emptyText: { color: '#64748B', fontSize: 13, textAlign: 'center', paddingVertical: 20 },
  activityItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 16, borderRadius: 20, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  activityIcon: { marginRight: 15 },
  activityTitle: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  activitySub: { color: '#64748B', fontSize: 12 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingTop: 10, backgroundColor: '#0F172A' },
  analyzeButton: { borderRadius: 18, overflow: 'hidden' },
  btnGradient: { height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});