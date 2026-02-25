// components/CameraModule.tsx
import { CameraView } from 'expo-camera';
import React, { useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CameraModuleProps {
  onCapture: (photo: any) => void;
  onClose: () => void;
}

export const CameraModule = ({ onCapture, onClose }: CameraModuleProps) => {
  const cameraRef = useRef<any>(null);

  const handleTakePic = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.5 });
      onCapture(photo);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef}>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.btnText}>EXIT</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shutterBtn} onPress={handleTakePic}>
            <View style={styles.shutterInner} />
          </TouchableOpacity>
          
          <View style={{ width: 60 }} />
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  camera: { flex: 1, justifyContent: 'flex-end' },
  controls: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 40, 
    backgroundColor: 'rgba(15, 23, 42, 0.8)' 
  },
  shutterBtn: { 
    width: 80, height: 80, borderRadius: 40, 
    borderWidth: 5, borderColor: 'white', 
    justifyContent: 'center', alignItems: 'center' 
  },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'white' },
  closeBtn: { padding: 12, backgroundColor: '#EF4444', borderRadius: 12 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 12 }
});