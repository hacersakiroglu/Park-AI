# VisionGuard-AI 

VisionGuard-AI, şantiye ve saha güvenliğini artırmak amacıyla geliştirilmiş, YOLOv8 tabanlı bir nesne tespit mobil uygulamasıdır. Bu proje, yapay zeka ve mobil teknolojileri birleştirerek iş güvenliği standartlarını dijitalleştirmeyi hedefler.

## Özellikler
* **Gerçek Zamanlı Nesne Tespiti:** YOLOv8 (VisionGuard-AI/1) modeli ile yüksek doğrulukta analiz.
* **Akıllı Bounding Box:** Tespit edilen nesnelerin görsel üzerinde dinamik ve oranlı olarak işaretlenmesi.
* **Çoklu Dil Desteği:** Türkçe ve İngilizce dil seçenekleri.
* **Modern UI/UX:** React Native (Expo) ve Tailwind CSS esintili şık karanlık tema tasarımı.

## Teknolojiler
* **Frontend:** React Native, Expo, Lucide Icons
* **AI Model:** YOLOv8 (Hosted on Roboflow)
* **API & Backend:** Axios, Roboflow Inference API
* **Language:** TypeScript

## Kurulum ve Çalıştırma
1. Depoyu klonlayın: `git clone https://github.com/hacersakiroglu/VisionGuard-AI.git`
2. Bağımlılıkları yükleyin: `npm install`
3. Uygulamayı başlatın: `npx expo start`

## Güvenlik Notu
Güvenlik nedeniyle API anahtarları kaynak koddan kaldırılmıştır. Uygulamanın tam fonksiyonel çalışması için geçerli bir Roboflow API Key'i çevre değişkeni olarak tanımlanmalıdır.

---
*Bu proje Ostim Teknik Üniversitesi Yazılım Mühendisliği staj görevi kapsamında geliştirilmiştir.*