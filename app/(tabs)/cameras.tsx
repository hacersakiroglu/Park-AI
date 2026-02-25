import axios from 'axios';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CheckCircle, Image as ImageIcon, Languages, Play, Upload, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { translations } from '../_constants/Languages';

export default function CamerasScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [detections, setDetections] = useState<any[]>([]);
  const [currentLang, setCurrentLang] = useState<'tr' | 'en'>('tr');
  
  const langData = (translations as any)[currentLang] || (translations as any)['en'];

  const handlePickImage = async (mode: 'camera' | 'library') => {
    const options: ImagePicker.ImagePickerOptions = {
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    };
    let result = mode === 'camera' 
      ? await ImagePicker.launchCameraAsync(options) 
      : await ImagePicker.launchImageLibraryAsync(options);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setDetections([]);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64 = await FileSystem.readAsStringAsync(image, { encoding: 'base64' });
      const response = await axios({
        method: "POST",
        url: `https://detect.roboflow.com/vehicle-multiclass/2`,
        params: { api_key: "YOUR_API_KEY", confidence: 35 },
        data: base64,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });
      setDetections(response.data.predictions);
    } catch (e) {
      alert(currentLang === 'tr' ? "Hata oluştu!" : "Error occurred!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandTitle}>Vision Guard AI</Text>
          <Text style={styles.brandSub}>{currentLang === 'tr' ? "Al Saha Analizi" : "AI Field Analysis"}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.langBadge} 
          onPress={() => setCurrentLang(currentLang === 'tr' ? 'en' : 'tr')}
          activeOpacity={0.7}
        >
          <Languages color="#3B82F6" size={18} />
          <Text style={styles.langBadgeText}>{currentLang.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.mainPreviewCard}>
          {image ? (
            <View style={styles.previewBox}>
              <Image source={{ uri: image }} style={styles.previewImg} />
              <TouchableOpacity style={styles.closeBtn} onPress={() => {setImage(null); setDetections([]);}}>
                <X color="white" size={18} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.emptyPreview} onPress={() => handlePickImage('library')}>
              <View style={styles.previewIconCircle}>
                <ImageIcon color="#3B82F6" size={30} />
              </View>
              <Text style={styles.previewPlaceholder}>
                {currentLang === 'tr' ? "Analiz için görsel yükleyin" : "Upload an image for analysis"}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* --- LIVE & UPLOAD FILE KARTLARI --- */}
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => handlePickImage('camera')}>
            <View style={[styles.actionIconBg, {backgroundColor: 'rgba(59, 130, 246, 0.1)'}]}>
              <Camera color="#3B82F6" size={24} />
            </View>
            <Text style={styles.actionTitle}>{currentLang === 'tr' ? "Kamera" : "Live"}</Text>
            <Text style={styles.actionSubTitle}>{currentLang === 'tr' ? "Anlık Çekim" : "Camera"}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => handlePickImage('library')}>
            <View style={[styles.actionIconBg, {backgroundColor: 'rgba(16, 185, 129, 0.1)'}]}>
              <Upload color="#10B981" size={24} />
            </View>
            <Text style={styles.actionTitle}>{currentLang === 'tr' ? "Galeri" : "Upload File"}</Text>
            <Text style={styles.actionSubTitle}>{currentLang === 'tr' ? "Dosya Seç" : "Gallery"}</Text>
          </TouchableOpacity>
        </View>

        {/* --- SON AKTİVİTELER --- */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>{currentLang === 'tr' ? "Son Aktiviteler" : "Recent Activities"}</Text>
          {detections.length > 0 ? (
            detections.map((det, i) => (
              <View key={i} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                   <CheckCircle color="#10B981" size={18} />
                </View>
                <View>
                  <Text style={styles.activityTitle}>{det.class.toUpperCase()}</Text>
                  <Text style={styles.activitySub}>{currentLang === 'tr' ? 'Tespit Edildi' : 'Detected'} • %{Math.round(det.confidence * 100)}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyList}>
              <Text style={styles.emptyListText}>{currentLang === 'tr' ? "Henüz veri yok" : "No data yet"}</Text>
            </View>
          )}
        </View>

        <View style={{height: 100}} />
      </ScrollView>

      {image && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.analyzeButton} onPress={runAnalysis} disabled={loading}>
            <LinearGradient colors={['#3B82F6', '#2563EB']} style={styles.btnGradient}>
              {loading ? <ActivityIndicator color="white" /> : (
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                  <Play color="white" size={18} fill="white" />
                  <Text style={styles.btnText}>{currentLang === 'tr' ? "ANALİZİ BAŞLAT" : "START ANALYSIS"}</Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 25, paddingTop: 20, paddingBottom: 15 },
  brandTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  brandSub: { fontSize: 12, color: '#64748B' },
  

  langBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#334155', gap: 6 },
  langBadgeText: { color: 'white', fontSize: 13, fontWeight: 'bold' },

  scrollContent: { paddingHorizontal: 25 },
  mainPreviewCard: { width: '100%', height: 200, backgroundColor: '#1E293B', borderRadius: 24, overflow: 'hidden', marginVertical: 15, borderWidth: 1, borderColor: '#334155' },
  emptyPreview: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  previewIconCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(59, 130, 246, 0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  previewPlaceholder: { color: '#64748B', fontSize: 13 },
  previewBox: { width: '100%', height: '100%' },
  previewImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  closeBtn: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.6)', padding: 6, borderRadius: 10 },
  
  actionGrid: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  actionCard: { flex: 1, backgroundColor: '#1E293B', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: '#334155' },
  actionIconBg: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  actionTitle: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  actionSubTitle: { color: '#64748B', fontSize: 11, marginTop: 2 },

  section: { marginTop: 5 },
  sectionHeader: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  activityItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 14, borderRadius: 20, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  activityIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(16, 185, 129, 0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  activityTitle: { color: 'white', fontWeight: '700', fontSize: 14 },
  activitySub: { color: '#64748B', fontSize: 12 },
  emptyList: { alignItems: 'center', padding: 20 },
  emptyListText: { color: '#334155' },

  footer: { position: 'absolute', bottom: 30, left: 25, right: 25 },
  analyzeButton: { borderRadius: 18, overflow: 'hidden' },
  btnGradient: { height: 58, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
