// app/_hooks/useLanguage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { translations } from '../_constants/Languages';

export function useLanguage() {
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('appLanguage').then((saved) => {
      if (saved === 'en' || saved === 'tr') setLang(saved);
      setLoaded(true);
    });
  }, []);

  return { t: translations[lang], lang, loaded };
}