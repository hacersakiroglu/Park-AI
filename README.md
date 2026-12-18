```markdown
# ParkAI — Akıllı Otopark Doluluk Takip Sistemi

> Prototip otopark doluluk analizi — Roboflow inference pipeline + React Native + Firebase

![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green)
![React Native](https://img.shields.io/badge/React%20Native-0.74-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2051-black)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-orange)
![Roboflow](https://img.shields.io/badge/Inference-Roboflow%20v1-purple)

---

## Proje Hakkında

ParkAI, otopark görüntülerinden alınan kareleri Roboflow'da eğitilip dağıtıma alınmış model üzerinden analiz ederek dolu/boş durumunu ve doluluk oranını mobil arayüzde göstermeyi amaçlayan bir prototiptir. Mevcut sürüm tek kare tarama (`cameras.tsx`) ve demo verilerle çalışır; canlı kamera akışı ve otomatik veri senkronizasyonu planlanmaktadır.

### Problem
- Otopark arayanlar doluluk bilgisine sahip olmadan geliyor
- Boşuna zaman ve yakıt harcanıyor
- Mevcut sistemler pahalı donanım gerektiriyor

### Çözüm
- Roboflow'da eğitilmiş model ve kamera karesi üzerinden yazılım tabanlı tespit
- Düşük maliyetli prototip altyapı (ek veri ve iyileştirmeyle saha testine aday)
- Rol bazlı mobil görünüm ve doluluk özeti

---

## Mimari

```text
Aktif Prototip:
expo-camera / kare → Roboflow Inference API → Bounding box & doluluk özeti (cameras.tsx)

Planlanan Hat:
Canlı Kamera Akışı (planlanan) → Roboflow / Model → Firestore Otomatik Yazım (planlanan) → React Native App

```

### Kullanıcı Rolleri

| Rol | Yetkiler |
| --- | --- |
| `customer` | Dashboard, Harita, Analiz, Ayarlar |
| `security` | Müşteri yetkileri + Kameralar sekmesi (`users/{uid}` → `role: "security"`) |

---

## Teknoloji Stack

### Frontend

* **React Native 0.74** + **Expo SDK 51**
* **Expo Router** — Dosya tabanlı navigasyon
* **Zustand** — Global state yönetimi
* **react-native-svg** — Harita ve grafikler
* **expo-camera** — Kamera erişimi
* **lucide-react-native** — İkon seti

### Backend

* **Firebase Authentication** — Kullanıcı yönetimi
* **Firebase Firestore** — Rol ve kullanıcı verisi *(otomatik doluluk akışı planlanan)*
* **Firebase Storage** — Görüntü depolama *(planlanan)*

### Yapay Zeka

* **Roboflow** — Model eğitimi, metrik takibi ve inference pipeline
* **OpenCV** — Video frame çıkarma
* **Model ailesi:** Roboflow v1 *(eğitim notlarında YOLOv11 Fast olarak geçiyor; dokümantasyonda tekilleştirilecek)*

---

## Klasör Yapısı

```text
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
│   ├── cameras.tsx       # Kameralar (sadece security için)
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

* Node.js 18+
* Expo CLI
* iOS/Android cihaz veya simülatör

### Adımlar

```bash
# Repoyu klonla
git clone [https://github.com/KULLANICI_ADIN/parkai.git](https://github.com/KULLANICI_ADIN/parkai.git)
cd parkai

# Bağımlılıkları yükle
npm install

# Ortam değişkenlerini ayarla (.env.example üzerinden EXPO_PUBLIC_... değerlerini gir)
# Uygulamayı başlat
npx expo start

```

---

## Ekranlar

| Ekran | Açıklama |
| --- | --- |
| Splash | Logo, animasyon, dil seçimi |
| Auth | Firebase ile giriş/kayıt ve Firestore rol okuma |
| Dashboard | 5 otopark, doluluk gauge, demo modu |
| Harita | SVG Ankara haritası, 5 otopark pini |
| Analiz | Grafikler, istatistikler, dönem seçici |
| Kameralar | Roboflow pipeline ile tek kare tarama, bounding box (`security` only) |
| Ayarlar | Profil, şifre değiştirme, çıkış |

---

## Model ve Pipeline (Roboflow v1)

### Eğitim Süreci

1. Otopark videosu kaydedildi
2. OpenCV ile her 30 frame'de 1 görüntü çıkarıldı
3. Roboflow'a yüklendi ve etiketlendi (`not empty`)
4. Roboflow'da eğitildi ve API hattına bağlandı *(notlarda YOLOv11 Fast ifadesi yer alıyor)*

### Mevcut Sonuçlar

| Metrik | Değer |
| --- | --- |
| mAP@50 | 52.0% |
| Precision | 69.0% |
| Recall | 57.6% |

> Roboflow'dan alınan prototip metrikleridir. Canlı kamera bağlantısı ve ek veriyle iyileştirme planlanmaktadır.

---

## Yol Haritası

* [x] Firebase Authentication
* [x] Firestore rol tabanlı erişim
* [x] Dashboard demo modu
* [x] SVG Harita (5 Ankara otoparkı)
* [x] Roboflow v1 model eğitimi ve `cameras.tsx` pipeline bağlantısı
* [ ] API anahtarlarının env yapısına taşınması ve anahtar rotasyonu *(planlanan)*
* [ ] Canlı / gerçek zamanlı kamera akışı entegrasyonu *(planlanan)*
* [ ] Firestore gerçek zamanlı doluluk akışı *(planlanan)*
* [ ] Bildirim sistemi (`expo-notifications`) *(planlanan)*
* [ ] Google Maps entegrasyonu *(planlanan)*
* [ ] Model doğruluk iyileştirmesi *(planlanan)*
* [ ] EAS Build (App Store / Play Store) *(planlanan)*

---

## Geliştirici

**Hacer Sakiroglu**

Yazılım Mühendisliği

2026

```

```
