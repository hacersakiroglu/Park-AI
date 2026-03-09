import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

export default function Index() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.removeItem('appLanguage').then(() => setReady(true));
  }, []);

  if (!ready) return <View style={{ flex: 1, backgroundColor: '#060B18' }} />;
  return <Redirect href="/splash" />;
}
