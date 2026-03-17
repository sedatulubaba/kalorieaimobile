# KaloriAI - Expo Mobil Uygulama Kurulum Kılavuzu

## 📋 Özet

KaloriAI projesi artık React Native + Expo ile mobil uygulamaya dönüştürülmüştür! Bu kılavuz sizi adım adım kurulum ve çalıştırma sürecinde yönlendirecek.

## 🏗️ Proje Yapısı

```
calorieai-kopya/
├── index.html                    # Web uygulaması (eski)
├── config.js                    # API anahtarları
├── netlify/
│   └── functions/
│       └── ask.js               # Claude API serverless fonksiyonu
├── calorie-mobile/              # ✨ YENİ: React Native Expo uygulaması
│   ├── app/                     # Expo Router navigasyonu
│   │   ├── _layout.tsx          # Root layout
│   │   └── index.tsx            # Ana sayfa
│   ├── src/                     # Kaynak kod
│   │   ├── screens/
│   │   │   └── HomeScreen.tsx   # Ana ekran bileşeni
│   │   ├── components/          # UI bileşenleri
│   │   │   ├── SummaryCard.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── DateTabs.tsx
│   │   │   ├── FoodList.tsx
│   │   │   ├── FoodInput.tsx
│   │   │   ├── SettingsModal.tsx
│   │   │   └── HistoryModal.tsx
│   │   └── utils/               # Yardımcı fonksiyonlar
│   │       ├── theme.ts         # Renkler ve stil
│   │       ├── storage.ts       # AsyncStorage işlemleri
│   │       └── api.ts           # Claude API çağrıları
│   ├── package.json
│   ├── app.json                 # Expo yapılandırması
│   ├── tsconfig.json            # TypeScript ayarları
│   ├── README-MOBILE.md         # Mobil uygulaması dokümantasyonu
│   └── QUICK_START.md           # Hızlı başlangıç
├── MOBILE_MIGRATION_GUIDE.md    # Web -> Mobil geçiş kılavuzu
└── SETUP.md                     # Bu dosya
```

## 🚀 Hızlı Kurulum (5 Dakika)

### Ön Koşullar
- **Node.js** v18+ ([indir](https://nodejs.org/))
- **Expo CLI** (global): `npm install -g expo-cli`
- **Git** (isteğe bağlı)

### Adımlar

```bash
# 1. Mobil projesi klasörüne git
cd calorie-mobile

# 2. Bağımlılıkları yükle
npm install

# 3. Uygulamayı başlat
npm start

# 4. Seçeneklerden birini seç:
# - Web tarayıcı: 'w'
# - Android emülatörü: 'a'
# - iOS simülatörü: 'i'
# - Fizik cihaz: QR kodu Expo Go ile tara
```

## 📱 Platform Rehberi

### 🌐 Web Tarayıcıda (En Hızlı Test)
```bash
npm run web
```
- Herhangi bir cihazda çalışır
- Hot reload desteği
- DevTools erişimine sahip

### 📱 Android
```bash
npm run android
```
- Android Studio emülatörü gerekli
- Alternatif: Genymotion, Pixel Emulator

### 🍎 iOS (Mac Gerekli)
```bash
npm run ios
```
- Xcode gerekli
- iPhone simülatörü ile açılır

### 📲 Fizik Cihazda (Tavsiye Edilen)
1. Expo Go uygulamasını indir:
   - iOS: [App Store](https://apps.apple.com/us/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Terminal çıkısındaki QR kodu tara

## 🔧 Yapılandırma

### API Endpoint

**Web aplikasyonu** ile **mobil aplikasyonu** aynı API kullanır. Eğer geliştirme sırasında yerel Netlify fonksiyonlarını kullanmak istiyorsanız:

`src/utils/api.ts`:
```typescript
// Üretim (Deployment)
const API_ENDPOINT = 'https://calorieai.netlify.app/.netlify/functions/ask';

// Geliştirme (Yerel)
const API_ENDPOINT = 'http://localhost:3000/.netlify/functions/ask';
```

### Tema Özelleştirmesi

`src/utils/theme.ts` dosyasında renkler customizable:
```typescript
export const colors = {
  accent: '#c8f060',    // Yeşil
  accent2: '#60d4f0',   // Mavi
  // ...
};
```

## 💾 Veri Yönetimi

### Depolama Sistemi

| Platform | Depolama | Konum |
|----------|----------|-------|
| Web | localStorage | Tarayıcı |
| Mobil iOS | AsyncStorage | Cihaz belleği |
| Mobil Android | AsyncStorage | Cihaz belleği |

### Veri Yapısı

```json
{
  "kalorai_data": {
    "2024-03-17": [
      {
        "name": "2 yumurta",
        "kcal": 186,
        "protein": 16
      }
    ]
  },
  "kalorai_goals": {
    "kcal": 2533,
    "protein": 127
  }
}
```

### Veri Aktarma

Web'den mobil uygulamaya veri taşımak için `MOBILE_MIGRATION_GUIDE.md` okuyun.

## 🛠️ Geliştirme Komutları

```bash
# Uygulamayı başlat (interactive menu)
npm start

# Web tarayıcısında açık (doğrudan)
npm run web

# Android emülatöründe
npm run android

# iOS simülatöründe (Mac)
npm run ios

# Lint (Kod kalitesi kontrolü)
npm run lint

# Tüm node_modules temizle ve yeniden kur
npm run reset-project

```

## 🚨 Sorun Giderme

### Problem: "expo-router" modülü bulunamıyor
```bash
npm install expo-router
```

### Problem: AsyncStorage hatası
```bash
npm install @react-native-async-storage/async-storage
```

### Problem: Build başarısız
```bash
# 1. Node modules temizle
rm -r node_modules package-lock.json

# 2. Yeniden kur
npm install

# 3. Expo önbelleğini temizle
expo cache clean

# 4. Yeniden başla
npm start
```

### Problem: API çağrısı başarısız
- Netlify URL'ini kontrol edin
- Claude API key'in geçerli olduğunu doğrulayın
- Network bağlantısını yazın
- DevTools'da network sekmesini kontrol edin

### Problem: Uygulamada veri görülmüyor
- AsyncStorage API'nin gerektiği - mobil uygulamada localStorage olmaz
- Veri aktarması gerekebilir - `MOBILE_MIGRATION_GUIDE.md` okuyun

## 📚 Dokumentasyon

| Dosya | İçerik |
|-------|--------|
| [QUICK_START.md](calorie-mobile/QUICK_START.md) | 5 dakikalık başlangıç |
| [README-MOBILE.md](calorie-mobile/README-MOBILE.md) | Detaylı teknik dokümantasyon |
| [MOBILE_MIGRATION_GUIDE.md](MOBILE_MIGRATION_GUIDE.md) | Web -> Mobil veri geçişi |

## 🎯 Sonraki Adımlar

### 1. Geliştirme
- Yeni özellik ekleyin
- UI özelleştirin
- API entegrasyonlarını test edin

### 2. Test
- Web, iOS, Android'de test edin
- Offline modda test edin
- Farklı cihazlarda test edin

### 3. Deployment

**Web**:
```bash
npm run build:web
# Netlify/Vercel'e deploy edin
```

**Mobile**:
```bash
# EAS Build kullanılmalı
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```

## 📞 Yardım

1. **Expo Dokümantasyonu**: https://docs.expo.dev/
2. **React Native Rehberi**: https://reactnative.dev/
3. **Expo Community**: https://chat.expo.dev/

## ✅ Kontrol Listesi

- [ ] Node.js v18+ yüklü
- [ ] Expo CLI yüklü (`expo-cli --version`)
- [ ] Proje klonlandı/açıldı
- [ ] `npm install` çalıştırıldı
- [ ] `npm start` başarılı
- [ ] Test platformunda açılıyor
- [ ] Yemek ekleme ve AI çalışıyor
- [ ] Hedefler kaydediliyor
- [ ] Geçmiş görüntüleniyor

## 🎉 Tamamlandı!

Artık KaloriAI mobil uygulamasını geliştirmeye hazırsınız!

**Komut**: `npm start` ve geliştirmeye başlayın! 🚀

---

**Son Güncelleme**: Mart 2026
**Sürüm**: 1.0.0
