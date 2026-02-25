import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { translations } from '../_constants/Languages';
import { saveDetection } from '../_services/storageService';

// araç isimlerini Türkçeye çevirmek için bu sözlüğü ekliyoruz
const classMap: { [key: string]: string } = {
  'Car': 'Otomobil',
  'Truck': 'Kamyon/Tır',
  'Bus': 'Otobüs',
  'Motorcycle': 'Motosiklet',
  'Van': 'Panelvan'
};

interface Props {
  language: 'tr' | 'en';
  onBack: () => void;
}

export default function AnalysisStep({ language, onBack }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const cur = translations[language] || translations.tr;

  const analyzeImage = async (base64Data: string) => {
    setLoading(true);
    setResult(null);

    const API_KEY = process.env.EXPO_PUBLIC_API_KEY;
    const PROJECT_ID = process.env.EXPO_PUBLIC_PROJECT_ID;
    
    const url = `https://detect.roboflow.com/${PROJECT_ID}?api_key=${API_KEY}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: base64Data.replace(/^data:image\/(png|jpg|jpeg);base64,/, "")
      });
      
      const data = await response.json();

      if (data.predictions && data.predictions.length > 0) {
        const detection = data.predictions[0];
        setResult(detection);

        await saveDetection(detection.class, detection.class === 'Truck');
        
      } else {
        Alert.alert("Bilgi", cur.placeholder);
      }
    } catch (error) {
      Alert.alert("Hata", "Bağlantı sorunu yaşandı.");
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    let pickResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      base64: true,
      quality: 0.5,
    });

    if (!pickResult.canceled && pickResult.assets[0].base64) {
      setImage(pickResult.assets[0].uri);
      analyzeImage(pickResult.assets[0].base64);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>{cur.header}</Text>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backText}>{cur.change || "Geri"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.previewContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
          ) : (
            <Text style={{color:'#94A3B8', textAlign:'center'}}>{cur.placeholder}</Text>
          )}
        </View>

        {loading && <ActivityIndicator size="large" color="#38BDF8" style={{ marginVertical: 20 }} />}

        {result && (
          <View style={[
            styles.resultCard, 
            result.class === 'Truck' && { borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.1)' }
          ]}>
            <Text style={[styles.resultTitle, result.class === 'Truck' && { color: '#EF4444' }]}>
              {language === 'tr' ? (classMap[result.class] || result.class) : result.class} 
              {" "}%{Math.floor(result.confidence * 100)}
            </Text>
            {result.class === 'Truck' && (
              <Text style={{color: '#EF4444', fontWeight: 'bold', marginTop: 5}}>⚠️ GİRİŞ YASAKLI ARAÇ!</Text>
            )}
          </View>
        )}

        <TouchableOpacity style={styles.btn} onPress={pickImage} disabled={loading}>
          <Text style={{color:'white', fontWeight:'bold'}}>
            {loading ? (cur.processing || "İşleniyor...") : (cur.pick || "Fotoğraf Seç")}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#0F172A' }, // Dashboard ile aynı renk yaptım
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, marginTop: 40 },
  headerText: { fontSize: 24, color: 'white', fontWeight: 'bold' },
  backText: { color: '#38BDF8', fontWeight: 'bold' },
  previewContainer: { 
    height: 350, 
    backgroundColor: '#1E293B', 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#334155' 
  },
  image: { width: '100%', height: '100%', borderRadius: 15 },
  btn: { backgroundColor: '#38BDF8', padding: 20, borderRadius: 15, marginTop: 20, alignItems: 'center' },
  resultCard: { 
    backgroundColor: 'rgba(56,189,248,0.1)', 
    padding: 20, 
    borderRadius: 15, 
    marginTop: 20, 
    borderWidth: 1, 
    borderColor: '#38BDF8',
    alignItems: 'center'
  },
  resultTitle: { color: '#38BDF8', fontSize: 20, fontWeight: 'bold' }
});
