// app/services/storageService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveDetection = async (type: string, isAlert: boolean) => {
  try {
    // Mevcut istatistikleri çek
    const statsStr = await AsyncStorage.getItem('vg_stats');
    let stats = statsStr ? JSON.parse(statsStr) : { total: 0, alerts: 0 };

    // Verileri güncelle
    stats.total += 1;
    if (isAlert) {
      stats.alerts += 1;
    }

    // Güncel veriyi telefona kaydet
    await AsyncStorage.setItem('vg_stats', JSON.stringify(stats));
    
    console.log("Veri başarıyla kaydedildi:", stats);
    return stats;
  } catch (error) {
    console.error("Depolama hatası:", error);
  }
};