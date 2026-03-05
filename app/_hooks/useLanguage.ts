// app/_hooks/useLanguage.ts
import { translations } from '../_constants/Languages';
import { useAppStore } from '../_store/useAppStore';

export function useLanguage() {
  const { lang } = useAppStore();
  return {
    t: translations[lang],
    lang,
    loaded: true,
  };
}

  