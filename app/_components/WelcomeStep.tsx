import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { translations } from '../_constants/Languages';

export default function WelcomeStep({ onStart }: { onStart: () => void }) {
  return (
    <View style={styles.centerContainer}>
      <View style={styles.iconCircle}><Text style={{fontSize: 60}}>🚗</Text></View>
      <Text style={styles.welcomeTitle}>{translations.tr.welcome}</Text>
      <Text style={styles.welcomeSub}>{translations.tr.welcomeSub}</Text>
      <TouchableOpacity style={styles.mainButton} onPress={onStart}>
        <Text style={styles.buttonText}>{translations.tr.start}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  iconCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(56, 189, 248, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 30, borderWidth: 1, borderColor: '#38BDF8' },
  welcomeTitle: { color: 'white', fontSize: 36, fontWeight: 'bold', textAlign: 'center' },
  welcomeSub: { color: '#94A3B8', fontSize: 14, textAlign: 'center', marginBottom: 40 },
  mainButton: { backgroundColor: '#38BDF8', width: '100%', padding: 20, borderRadius: 16, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});