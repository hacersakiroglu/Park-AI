import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

type AppState = {
  lang: 'tr' | 'en';
  setLang: (lang: 'tr' | 'en') => void;
  userName: string;
  setUserName: (name: string) => void;
  isDark: boolean;
  toggleTheme: () => void;
  totalSlots: number;
  occupiedSlots: number;
  setOccupancy: (occupied: number, total: number) => void;
  loadFromStorage: () => Promise<void>;
};

export const useAppStore = create<AppState>((set, get) => ({
  lang: 'tr',
  setLang: async (lang) => {
    await AsyncStorage.setItem('appLanguage', lang);
    set({ lang });
  },
  userName: '',
  setUserName: async (name) => {
    await AsyncStorage.setItem('userName', name);
    set({ userName: name });
  },
  isDark: true,
  toggleTheme: async () => {
    const next = !get().isDark;
    await AsyncStorage.setItem('isDark', String(next));
    set({ isDark: next });
  },
  totalSlots: 60,
  occupiedSlots: 29,
  setOccupancy: (occupied, total) => {
    set({ occupiedSlots: occupied, totalSlots: total });
  },
  loadFromStorage: async () => {
    const [lang, userName, isDark] = await Promise.all([
      AsyncStorage.getItem('appLanguage'),
      AsyncStorage.getItem('userName'),
      AsyncStorage.getItem('isDark'),
    ]);
    set({
      lang: (lang as 'tr' | 'en') || 'tr',
      userName: userName || '',
      isDark: isDark === null ? true : isDark === 'true',
    });
  },
}));
