import * as Speech from 'expo-speech';

export const speakDetection = (label: string) => {
  // Aynı şeyin sürekli tekrarlanmaması için bir kontrol eklenebilir
  const options = {
    language: 'tr', // Varsayılan Türkçe
    pitch: 1.0,
    rate: 0.9,
  };

  Speech.speak(`${label} tespit edildi`, options);
};