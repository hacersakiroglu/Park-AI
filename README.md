# ParkAI — Akıllı Otopark Doluluk Takip Sistemi

> Real-time parking occupancy detection powered by YOLOv8 + React Native + Firebase

![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green)
![React Native](https://img.shields.io/badge/React%20Native-0.74-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2051-black)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-orange)
![YOLOv8](https://img.shields.io/badge/YOLOv8-Roboflow-purple)

---

## Proje Hakkında

ParkAI, otopark kameralarından alınan görüntüleri YOLOv8 yapay zeka modeli ile analiz ederek hangi park yerinin dolu hangisinin boş olduğunu tespit eden ve bunu kullanıcılara mobil uygulama üzerinden anlık gösteren bir sistemdir.

### Problem
- Otopark arayanlar doluluk bilgisine sahip olmadan geliyor
- Boşuna zaman ve yakıt harcanıyor
- Mevcut sistemler pahalı donanım gerektiriyor

### Çözüm
- Sadece kamera + yapay zeka ile doluluk tespiti
- Düşük maliyet, yüksek doğruluk
- Mobil uygulama üzerinden anlık bilgi

---

## Mimari

```
Kamera → YOLOv8 (Roboflow) → Firebase Firestore → React Native App
```

### Kullanıcı Rolleri
| Rol | Yetkiler |
|-----|----------|
| `customer` | Dashboard, Harita, Analiz, Ayarlar |
| `security` | Müşteri yetkileri + Kameralar sekmesi |

---

## Teknoloji Stack

### Frontend
- **React Native 0.74** + **Expo SDK 51**
- **Expo Router** — Dosya tabanlı navigasyon
- **Zustand** — Global state yönetimi
- **react-native-svg** — Harita ve grafikler
- **expo-camera** — Kamera erişimi
- **lucide-react-native** — İkon seti

### Backend
- **Firebase Authentication** — Kullanıcı yönetimi
- **Firebase Firestore** — Gerçek zamanlı veritabanı
- **Firebase Storage** — Görüntü depolama *(planlanan)*

### Yapay Zeka
- **YOLOv8** — Nesne tespiti
- **Roboflow** — Model eğitimi ve deployment
- **OpenCV** — Video frame çıkarma

---

## Klasör Yapısı

```
app/
├── _components/          # Yeniden kullanılabilir bileşenler
│   ├── LineChart.tsx
│   └── BarChart.tsx
├── _constants/           # Sabit değerler
│   └── Languages.ts      # TR/EN çeviriler
├── _hooks/               # Özel hooklar
│   └── useLanguage.ts
├── _services/            # Dış servisler
│   └── firebase.ts
├── _store/               # Global state (Zustand)
│   └── useAppStore.ts
├── (tabs)/               # Sekme navigasyonu
│   ├── _layout.tsx       # Sekme tanımları + rol kontrolü
│   ├── index.tsx         # Dashboard
│   ├── cameras.tsx       # Kameralar (sadece security)
│   ├── map.tsx           # Harita
│   ├── analytics.tsx     # Analiz
│   └── settings.tsx      # Ayarlar
├── _layout.tsx           # Root layout
├── index.tsx             # Giriş → splash yönlendirme
├── splash.tsx            # Açılış ekranı
└── auth.tsx              # Giriş / Kayıt
```

---

## Kurulum

### Gereksinimler
- Node.js 18+
- Expo CLI
- iOS/Android cihaz veya simülatör

### Adımlar

```bash
# Repoyu klonla
git clone https://github.com/KULLANICI_ADIN/parkai.git
cd parkai

# Bağımlılıkları yükle
npm install

# Uygulamayı başlat
npx expo start
```

### Ortam Değişkenleri

`GoogleService-Info.plist` dosyasını Firebase Console'dan indirip projeye ekle.

> ⚠️ Bu dosyayı kesinlikle GitHub'a yükleme!

---

## 📱 Ekranlar

| Ekran | Açıklama |
|-------|----------|
| Splash | Logo, animasyon, dil seçimi |
| Auth | Firebase ile giriş/kayıt |
| Dashboard | 5 otopark, doluluk gauge, demo modu |
| Harita | SVG Ankara haritası, 5 otopark pini |
| Analiz | Grafikler, istatistikler, dönem seçici |
| Kameralar | YOLOv8 tespiti, bounding box (security only) |
| Ayarlar | Profil, şifre değiştirme, çıkış |

---

## YOLOv8 Model

### Eğitim Süreci
1. Otopark videosu kaydedildi
2. OpenCV ile her 30 frame'de 1 görüntü çıkarıldı
3. Roboflow'a yüklendi ve etiketlendi (`not empty`)
4. YOLOv11 Fast mimarisiyle eğitildi

### Mevcut Sonuçlar
| Metrik | Değer |
|--------|-------|
| mAP@50 | 52.0% |
| Precision | 69.0% |
| Recall | 57.6% |

> Model eğitimi devam etmektedir. Daha fazla veri ile sonuçlar iyileştirilecek.

---

## Yol Haritası

- [x] Firebase Authentication
- [x] Firestore rol tabanlı erişim
- [x] Dashboard demo modu
- [x] SVG Harita (5 Ankara otoparkı)
- [x] YOLOv8 model eğitimi (v1)
- [ ] Firestore gerçek veri entegrasyonu
- [ ] Bildirim sistemi (expo-notifications)
- [ ] Google Maps entegrasyonu
- [ ] Model doğruluk iyileştirmesi
- [ ] EAS Build (App Store / Play Store)

---

## Geliştirici

**Hacer Sakiroglu**  
Yazılım Mühendisliği  
2026

---

