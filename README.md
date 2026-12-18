# ParkAI — Akıllı Otopark Doluluk Takip Sistemi

Otopark görüntülerini bilgisayarlı görü ile analiz edip hangi park yerlerinin dolu, hangilerinin boş olduğunu mobil uygulamada gösteren bir proje. Hedef, AVM ya da hastane gibi büyük otoparklara girmeden önce hangi bloğun boş olduğunu görebilmek.

![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-FFCA28?logo=firebase&logoColor=black)
![Roboflow](https://img.shields.io/badge/Roboflow-YOLO-6706CE)

---

## Ekran Görüntüleri

| Açılış ve Dil Seçimi | Dashboard | Bölge Durumu ve Aktivite | Harita |
| :---: | :---: | :---: | :---: |
| <img src="assets/images/screenshots/splash.png" width="180" alt="Açılış ve dil seçimi ekranı" /> | <img src="assets/images/screenshots/dashboard.png" width="180" alt="Dashboard ekranı" /> | <img src="assets/images/screenshots/dashboard-zones.png" width="180" alt="Bölge durumu ve son aktiviteler" /> | <img src="assets/images/screenshots/map.png" width="180" alt="Harita ekranı" /> |

| Analiz (Grafik) | Analiz (Bölge ve Zirve) | Kameralar (İzin) | Ayarlar |
| :---: | :---: | :---: | :---: |
| <img src="assets/images/screenshots/analytics.png" width="180" alt="Analiz grafik ekranı" /> | <img src="assets/images/screenshots/analytics-zones.png" width="180" alt="Bölge karşılaştırması ve zirve saatler" /> | <img src="assets/images/screenshots/camera-permission.png" width="180" alt="Kamera izni ekranı" /> | <img src="assets/images/screenshots/settings.png" width="180" alt="Ayarlar ekranı" /> |

## Problem

Büyük otoparklarda sürücüler doluluk bilgisine sahip olmadan içeri giriyor ve boş yer ararken zaman ve yakıt kaybediyor. Sensör tabanlı çözümler her park yeri için donanım gerektirdiği için pahalı. ParkAI ise tek bir kamera görüntüsünden çok sayıda park yerini tespit etmeyi hedefliyor.

## Şu Anki Durum

Proje aktif geliştirme aşamasında. Neyin çalıştığı ve neyin planlandığı aşağıda açıkça belirtilmiştir.

| Bileşen | Durum |
|---|---|
| Mobil uygulama (giriş/kayıt, dashboard, harita, analiz, ayarlar) | Çalışıyor |
| Firebase Authentication + Firestore üzerinde kullanıcı rolleri | Çalışıyor |
| Çok dilli arayüz (TR / EN) | Çalışıyor |
| Roboflow modeli ile fotoğraftan araç tespiti ve bounding box çizimi | Çalışıyor |
| Dashboard / harita / analiz ekranlarındaki otopark verileri | **Demo verisi** (simülasyon) |
| Kameradan sürekli görüntü akışı ve gerçek zamanlı doluluk | Planlanıyor |
| Doluluk verisinin Firestore'a yazılıp uygulamada canlı gösterilmesi | Planlanıyor |

Şu an tespit, kullanıcının çektiği ya da seçtiği fotoğraf üzerinde çalışıyor. Henüz bir canlı kameraya bağlı değil. Dashboard'daki "demo modu", gerçek zamanlı akışın nasıl görüneceğini simüle ediyor.

---

## Özellikler

- **Park alanı tespiti:** Fotoğraf Roboflow'da eğitilmiş modele gönderilir, dönen kutular görüntü üzerine çizilir ve sonuç sesli olarak okunur.
- **Dashboard:** Otopark seçimi, doluluk göstergesi, blok bazlı (A/B/C) boş-dolu durumu ve demo modu.
- **Harita:** Otoparkların SVG harita üzerinde doluluk yüzdesiyle gösterimi.
- **Analiz:** Doluluk grafikleri ve istatistikler (çizgi ve çubuk grafik).
- **Rol tabanlı erişim:** `customer` rolü dashboard, harita, analiz ve ayarları görür. `security` rolü ek olarak Kameralar sekmesini görür.
- **Kimlik doğrulama:** Firebase ile e-posta/şifre girişi ve kayıt.
- **Çok dil desteği:** Türkçe ve İngilizce.

---

## Mimari

**Bugün:**

```mermaid
flowchart LR
    A[Fotoğraf<br/>kamera / galeri] --> B[Mobil uygulama<br/>React Native]
    B -->|HTTP| C[Roboflow<br/>YOLO modeli]
    C -->|tespit kutuları| B
    B <-->|giriş, kullanıcı rolü| D[(Firebase<br/>Auth + Firestore)]
```

**Hedef (gerçek zamanlı):**

```mermaid
flowchart LR
    K[IP / RTSP kamera] --> E[Uç cihaz veya sunucu<br/>kare al, her ~5-10 sn]
    E --> M[YOLO modeli<br/>Roboflow inference]
    M --> Z[Park yeri bölgeleri<br/>blok bazında say]
    Z --> F[(Firestore)]
    F -->|onSnapshot| U[Mobil uygulama<br/>canlı güncelleme]
```

Hedef mimaride Roboflow çağrısı mobil uygulamadan çıkıp kamera tarafındaki cihaza taşınır. Böylece API anahtarı uygulama paketinde bulunmaz ve mobil uygulama yalnızca Firestore'u dinler.

---

## Yapay Zeka Modeli

### Veri seti ve eğitim
1. Gerçek bir otoparkta yaklaşık 4-5 saatlik video kaydı alındı.
2. OpenCV ile her 30 karede bir görüntü çıkarıldı.
3. Görüntüler Roboflow'a yüklenip etiketlendi (`not empty` = dolu park yeri).
4. Model Roboflow üzerinde YOLO (Fast) mimarisiyle eğitildi.

<!-- İstersen buraya ekle: Veri seti: ... görüntü (eğitim/doğrulama/test: .../.../...) -->

### Sonuçlar (v1)

| Metrik | Değer |
|---|---|
| mAP@50 | %52.0 |
| Precision | %69.0 |
| Recall | %57.6 |

Bu ilk sürüm. Kayıt tek bir otoparktan ve sınırlı koşullardan (tek açı, belirli ışık) geldiği için model henüz farklı ortamlara genellenmiyor. Daha fazla ve çeşitli veri ile iyileştirilmesi planlanıyor.

---

## Kullanılan Teknolojiler

| Katman | Teknoloji |
|---|---|
| Mobil | React Native 0.81, Expo SDK 54, Expo Router, TypeScript |
| State | Zustand, AsyncStorage |
| Arayüz | react-native-svg (harita ve grafikler), lucide-react-native, expo-linear-gradient |
| Backend | Firebase Authentication, Cloud Firestore |
| Yapay zeka | Roboflow (YOLO), OpenCV (kare çıkarma) |
| Diğer | expo-camera, expo-image-picker, expo-speech, expo-localization |

---

## Kurulum

### Gereksinimler
- Node.js 18+
- iOS/Android cihaz (Expo Go) veya simülatör
- Bir Firebase projesi (Authentication ve Firestore açık)
- Bir Roboflow hesabı ve eğitilmiş model

### Adımlar

```bash
git clone https://github.com/hacersakiroglu/Park-AI.git
cd Park-AI
npm install
```

1. `.env.example` dosyasını `.env` olarak kopyala ve kendi değerlerini gir:

   ```bash
   cp .env.example .env
   ```

2. `app/_services/firebase.ts` içindeki Firebase yapılandırmasını kendi projenin bilgileriyle değiştir.

3. Uygulamayı başlat:

   ```bash
   npx expo start
   ```

> **Güvenlik notu:** `.env` dosyası repoya eklenmez. `EXPO_PUBLIC_` ile başlayan değişkenler uygulama paketine gömülür, bu yüzden bu yöntem demo/geliştirme içindir. Üretimde Roboflow çağrısı bir sunucu tarafına (ör. Cloud Function) taşınmalıdır.

---

## Proje Yapısı

```
app/
├── (tabs)/               # Sekmeler: dashboard, harita, analiz, kameralar, ayarlar
├── _components/          # Grafikler, adım bileşenleri, ortak arayüz parçaları
├── _constants/           # Dil çevirileri (TR/EN), tema
├── _hooks/               # useLanguage, tema hook'ları
├── _services/            # firebase, aiService, speechService, storageService
├── _store/               # Zustand global state (kullanıcı rolü, dil)
├── auth.tsx              # Giriş / kayıt
├── splash.tsx            # Açılış ekranı
└── language-select.tsx   # Dil seçimi
assets/images/screenshots/ # README görselleri
```

---

## Yol Haritası

- [x] Firebase Authentication ve rol tabanlı erişim
- [x] Dashboard, harita ve analiz ekranları (demo verisiyle)
- [x] Roboflow modeli ile fotoğraftan tespit (v1)
- [x] TR / EN dil desteği
- [ ] Kameradan kare alıp modele gönderen ve sonucu Firestore'a yazan servis (video kaydıyla "sahte kamera" testi dahil)
- [ ] Park yeri bölgelerinin (polygon) tanımlanması ve blok bazında boş/dolu sayımı
- [ ] Uygulamanın Firestore'u `onSnapshot` ile dinleyip canlı güncellenmesi
- [ ] Roboflow çağrısının sunucu tarafına taşınması
- [ ] Firestore güvenlik kuralları (rol alanının kullanıcı tarafından değiştirilememesi)
- [ ] Daha çeşitli veri ile model iyileştirmesi
- [ ] Bildirim sistemi ve EAS Build ile yayın

---

## Geliştirici

**Hacer Sakiroglu** — Yazılım Mühendisliği, 2026
