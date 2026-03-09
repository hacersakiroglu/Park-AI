// app/_hooks/useLanguage.ts
import { useEffect, useState } from 'react';
import { translations } from '../_constants/Languages';
import { useAppStore } from '../_store/useAppStore';

export function useLanguage() {
  const lang = useAppStore((s) => s.lang);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const t = translations[lang] || translations['tr'];
  return { t, lang, loaded };
}