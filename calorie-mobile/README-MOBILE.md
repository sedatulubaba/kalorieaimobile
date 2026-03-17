# KaloriAI - Mobil Uygulama

Expo ile React Native olarak yazılmış yapay zeka destekli kalori takip uygulaması.

## Özellikler

- 🤖 **AI Destekli Besin Analizi**: Claude API ile otomatik beslenme değerleri hesaplama
- 📊 **Günlük Takip**: Kalori ve protein hedeflerinize karşı ilerlemenizi izleyin
- 📅 **Geçmiş Görüntüleme**: Önceki günlerinizin kalori verilerini kontrol edin
- ⚙️ **Kişisel Hedefler**: Günlük kalori ve protein hedeflerinizi ayarlayın
- 💾 **Yerel Depolama**: Veriler AsyncStorage'da yerel olarak saklanır

## Teknoloji Stack

- **React Native** - Mobil uygulama framework
- **Expo** - React Native geliştirme platform
- **TypeScript** - Tip güvenliği
- **@react-native-async-storage/async-storage** - Yerel veri depolama
- **Expo Router** - Navigasyon
- **Claude API** - Yapay zeka besin analizi

## Kurulum

### Ön Koşullar

- Node.js (v18+)
- npm veya yarn
- Expo CLI: `npm install -g expo-cli`

### Adımlar

1. **Bağımlılıkları yükleyin**:
```bash
cd calorie-mobile
npm install
```

2. **Uygulamayı başlatın**:

Web üzerinde test etmek için:
```bash
npm run web
```

Android emülatöründe:
```bash
npm run android
```

iOS simulatöründe (macOS):
```bash
npm run ios
```

Physik cihaza Expo Go uygulaması ile:
```bash
npm start
```

## Proje Yapısı

```
src/
├── components/          # Reusable UI components
│   ├── SummaryCard.tsx
│   ├── ProgressBar.tsx
│   ├── DateTabs.tsx
│   ├── FoodList.tsx
│   ├── FoodInput.tsx
│   ├── SettingsModal.tsx
│   └── HistoryModal.tsx
├── screens/            # Ekranlar
│   └── HomeScreen.tsx
└── utils/              # Utility fonksiyonlar
    ├── theme.ts       # Renkler ve spacing
    ├── storage.ts     # AsyncStorage işlemleri
    └── api.ts         # Claude API çağrıları
```

## API Konfigürasyonu

### Claude API

Aplikasyon Netlify serverless function aracılığıyla Claude API'yi çağırır:

```
https://calorieai.netlify.app/.netlify/functions/ask
```

Geliştirme sırasında yerel Netlify fonksiyonlarını kullanmak için [api.ts](src/utils/api.ts) dosyasını düzenleyin:

```typescript
const API_ENDPOINT = 'http://localhost:3000/.netlify/functions/ask';
```

## Yerel Depolama

Uygulama `@react-native-async-storage/async-storage` kullanarak veri saklar:

- **`kalorai_data`**: Tüm gün ve yemek bilgileri
- **`kalorai_goals`**: Günlük kalori ve protein hedefleri

## Tema Özelleştirmesi

Tema renkleri ve spacing değerleri `src/utils/theme.ts` dosyasında tanımlanmıştır:

```typescript
export const colors = {
  bg: '#0e0f11',
  surface: '#16181c',
  accent: '#c8f060',
  accent2: '#60d4f0',
  // ...
};
```

## Geliştirme İpuçları

1. **Hot Reload**: Uygulamayı çalıştırırken kod değişiklikleri otomatik olarak yüklenir
2. **TypeScript**: Ttype güvenliği için TypeScript kullanılıyor
3. **Debugging**: Expo Developer Tools aracılığıyla hata ayıklama yapabilirsiniz

## Build & Deploy

### Web için Production Build:
```bash
npm run build:web
```

### Standalone APK (Android):
```bash
eas build --platform android --auto-commit
```

### Standalone IPA (iOS):
```bash
eas build --platform ios --auto-commit
```

## Kişileştirme Daha İleri

- Web: `web` klasöründen web specific geliştirmeler yapabilirsiniz
- Icon ve Splash: `assets/images/` klasöründe düzenleyin

## Sorun Giderme

### 1. "expo-router entry" hatası
```bash
npm install expo-router
```

### 2. AsyncStorage hataları
Cihazı temizlemek için:
```typescript
await AsyncStorage.clear(); // Tüm veri temizlenir
```

### 3. API bağlantı problemleri
- Netlify URL'sini kontrol edin
- Claude API key'in doğru  olduğundan emin olun
- Network bağlantısını kontrol edin

## Lisans

MIT

## Katkılar

Katkılar memnuniyetle kabul edilir!
