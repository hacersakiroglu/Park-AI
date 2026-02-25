import axios from 'axios';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CheckCircle, Image as ImageIcon, Play, Upload, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { defaultLanguage, translations } from '../_constants/Languages';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_AREA_WIDTH = SCREEN_WIDTH - 50; 
const IMAGE_AREA_HEIGHT = 250; 

export default function CamerasScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [detections, setDetections] = useState([]);
  
  // Dil sabitlerini çekiyoruz
  const t = translations[defaultLanguage];

  const API_KEY = "REPLACE_WITH_YOUR_API_KEY"; 
  const PROJECT_ID = "REPLACE_WITH_YOUR_PROJECT_ID";

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setDetections([]);
    }
  };

  const runYoloInference = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64Image = await FileSystem.readAsStringAsync(image, { encoding: 'base64' });
      const response = await axios({
        method: "POST",
        url: `https://detect.roboflow.com/${MODEL_ID}`,
        params: { api_key: API_KEY, confidence: 35 },
        data: base64Image,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });
      setDetections(response.data.predictions);
    } catch (error) {
      alert("Analiz hatası oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>AI Analysis Input</Text>
        <Text style={styles.subtitle}>Saha fotoğrafını yükleyin ve analizi başlatın.</Text>
        
        <View style={styles.uploadContainer}>
          {image ? (
            <View style={styles.imagePreviewWrapper}>
              <Image source={{ uri: image }} style={styles.imagePreview} />
              
              {/* --- BOUNDING BOXES --- */}
              {detections.map((det: any, index: number) => {
                const imgW = det.image_width || 640;
                const imgH = det.image_height || 640;

                const boxW = (det.width / imgW) * IMAGE_AREA_WIDTH;
                const boxH = (det.height / imgH) * IMAGE_AREA_HEIGHT;
                const boxL = ((det.x - det.width / 2) / imgW) * IMAGE_AREA_WIDTH;
                const boxT = ((det.y - det.height / 2) / imgH) * IMAGE_AREA_HEIGHT;

                return (
                  <View key={index} style={[styles.yoloBox, { left: boxL, top: boxT, width: boxW, height: boxH }]}>
                    <View style={styles.yoloLabel}>
                      <Text style={styles.labelText}>{det.class} %{Math.round(det.confidence * 100)}</Text>
                    </View>
                  </View>
                );
              })}

              <TouchableOpacity style={styles.removeBtn} onPress={() => {setImage(null); setDetections([]);}}>
                <X color="white" size={20} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.uploadPlaceholder} onPress={pickImage}>
              <ImageIcon color="#60A5FA" size={40} />
              <Text style={styles.uploadText}>{t.pick || "Resim Seç"}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* --- TESPİT RAPORU (TÜRKÇE) --- */}
        {detections.length > 0 && (
          <View style={styles.resultList}>
            <Text style={styles.resultTitle}>YOLOv8 Tespit Raporu:</Text>
            {detections.map((det: any, index: number) => (
              <View key={index} style={styles.resultItem}>
                <CheckCircle color="#10B981" size={16} />
                <Text style={styles.resultText}>
                   {det.class.toUpperCase()} tespit edildi! (Doğruluk: %{Math.round(det.confidence * 100)})
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionBtn} onPress={pickImage}>
            <Upload color="white" size={20} />
            <Text style={styles.actionBtnText}>Yükle</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Camera color="white" size={20} />
            <Text style={styles.actionBtnText}>Canlı</Text>
          </TouchableOpacity>
        </View>

        {image && (
          <TouchableOpacity style={styles.testBtn} onPress={runYoloInference} disabled={loading}>
            <LinearGradient colors={['#10B981', '#059669']} style={styles.testBtnGradient}>
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                  <Play color="white" size={20} fill="white" />
                  <Text style={styles.testBtnText}>{t.testModel || "MODELİ TEST ET"}</Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 25 },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#94A3B8', marginBottom: 25 },
  uploadContainer: { width: IMAGE_AREA_WIDTH, height: IMAGE_AREA_HEIGHT, backgroundColor: '#1E293B', borderRadius: 20, overflow: 'hidden', marginBottom: 20, position: 'relative', alignSelf: 'center' },
  uploadPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  uploadText: { color: '#94A3B8', marginTop: 10 },
  imagePreviewWrapper: { width: '100%', height: '100%', position: 'relative' },
  imagePreview: { width: '100%', height: '100%', resizeMode: 'stretch' }, 
  yoloBox: { position: 'absolute', borderWidth: 3, borderColor: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.2)', zIndex: 99 },
  yoloLabel: { position: 'absolute', top: -22, left: -3, backgroundColor: '#10B981', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  labelText: { color: 'white', fontSize: 11, fontWeight: 'bold' },
  removeBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.5)', padding: 5, borderRadius: 15, zIndex: 100 },
  resultList: { padding: 15, backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: 12, borderWidth: 1, borderColor: '#10B981', marginBottom: 20 },
  resultTitle: { color: '#10B981', fontWeight: 'bold', marginBottom: 8, fontSize: 16 },
  resultItem: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 5 },
  resultText: { color: 'white', fontSize: 14 },
  actionGrid: { flexDirection: 'row', gap: 15, marginBottom: 15 },
  actionBtn: { flex: 1, height: 70, backgroundColor: '#1E293B', borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  actionBtnText: { color: 'white', fontSize: 12, marginTop: 5 },
  testBtn: { width: '100%', borderRadius: 15, overflow: 'hidden', marginBottom: 20 },
  testBtnGradient: { height: 55, alignItems: 'center', justifyContent: 'center' },
  testBtnText: { color: 'white', fontWeight: 'bold' },
});
