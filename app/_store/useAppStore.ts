// app/_store/useAppStore.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

type Role = 'customer' | 'security';
type Lang = 'tr' | 'en';

interface AppStore {
  lang: Lang;
  setLang: (lang: Lang) => void;

  userName: string;
  setUserName: (name: string) => void;

  isDark: boolean;
  toggleTheme: () => void;

  totalSlots: number;
  occupiedSlots: number;
  setOccupancy: (total: number, occupied: number) => void;

  // Kullanıcı rolü — 'customer' | 'security'
  userRole: Role;
  setUserRole: (role: Role) => void;

  loadFromStorage: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  lang: 'tr',
  setLang: async (lang) => {
    await AsyncStorage.setItem('appLanguage', lang);
    set({ lang });
  },

  userName: '',
  setUserName: (userName) => set({ userName }),

  isDark: true,
  toggleTheme: () => set((s) => ({ isDark: !s.isDark })),

  totalSlots: 60,
  occupiedSlots: 29,
  setOccupancy: (totalSlots, occupiedSlots) => set({ totalSlots, occupiedSlots }),

  // Varsayılan: müşteri — güvenlik girişinde 'security' yapılır
  userRole: 'customer',
  setUserRole: async (role) => {
    await AsyncStorage.setItem('userRole', role);
    set({ userRole: role });
  },

  loadFromStorage: async () => {
    const lang = await AsyncStorage.getItem('appLanguage');
    const role = await AsyncStorage.getItem('userRole');
    set({
      lang: (lang as Lang) || 'tr',
      userRole: (role as Role) || 'customer',
    });
  },
}));