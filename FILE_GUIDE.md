# 📖 KaloriAI Mobil - Dosya Rehberi

## 🎯 Hızlı Navigasyon

### 🚀 Başlamak İçin
1. **[SETUP_MOBILE.md](SETUP_MOBILE.md)** ← Buradan başla!
2. **[calorie-mobile/QUICK_START.md](calorie-mobile/QUICK_START.md)** ← 5 dakikalık başlangıç
3. **Termin**: `cd calorie-mobile && npm start`

### 📚 Dokümantasyon
- **[COMPLETION_SUMMARY.md](COMPLETION_SUMMARY.md)** - Tamamlanan özellikleri gözden geçir
- **[MOBILE_MIGRATION_GUIDE.md](MOBILE_MIGRATION_GUIDE.md)** - Web'den geçiş
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Sistem mimarisi
- **[calorie-mobile/README-MOBILE.md](calorie-mobile/README-MOBILE.md)** - Teknik referans

### 💻 Kaynak Kod
```
calorie-mobile/
├── app/                           # Entry point
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Ana sayfa
│
├── src/
│   ├── screens/
│   │   └── HomeScreen.tsx        # Ana ekran mantığı
│   │
│   ├── components/               # Reusable UI
│   │   ├── SummaryCard.tsx       # Özet kartı
│   │   ├── ProgressBar.tsx       # İlerleme çubuğu
│   │   ├── DateTabs.tsx          # Tarih sekmesi
│   │   ├── FoodList.tsx          # Yemek listesi
│   │   ├── FoodInput.tsx         # Yemek girişi
│   │   ├── SettingsModal.tsx     # Ayarlar modal
│   │   ├── HistoryModal.tsx      # Geçmiş modal
│   │   └── index.ts              # Barrel export
│   │
│   └── utils/                    # Helper fonksiyonlar
│       ├── theme.ts             # Renkler/spacing
│       ├── storage.ts           # AsyncStorage
│       └── api.ts               # Claude API
│
├── app.json                      # Expo konfigürasyonu
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript
├── README-MOBILE.md              # Mobil readme
└── QUICK_START.md               # Hızlı başlangıç
```

## 📋 Tüm Yeni Dosyalar

### Root Klasör
| Dosya | Açıklama |
|-------|----------|
| `SETUP_MOBILE.md` | Kurulum ve konfigürasyon rehberi |
| `MOBILE_MIGRATION_GUIDE.md` | Web'den mobil geçiş kılavuzu |
| `ARCHITECTURE.md` | Sistem mimarisi ve tasarım |
| `COMPLETION_SUMMARY.md` | Tamamlama özeti |
| `FILE_GUIDE.md` | Bu dosya |

### calorie-mobile/ (Yeni Proje)
| Dosya | Satırlar | Amaç |
|-------|---------|------|
| `src/screens/HomeScreen.tsx` | 180 | Ana ekran mantığı |
| `src/components/SummaryCard.tsx` | 50 | Özet kartı bileşeni |
| `src/components/ProgressBar.tsx` | 65 | İlerleme çubuğu |
| `src/components/DateTabs.tsx` | 60 | Tarih sekmesi |
| `src/components/FoodList.tsx` | 95 | Yemek listesi |
| `src/components/FoodInput.tsx` | 90 | Yemek giriş alanı |
| `src/components/SettingsModal.tsx` | 130 | Hedef ayarlama |
| `src/components/HistoryModal.tsx` | 120 | Geçmiş görüntü |
| `src/components/index.ts` | 10 | Barrel export |
| `src/utils/theme.ts` | 25 | Tema tanımı |
| `src/utils/storage.ts` | 95 | AsyncStorage API |
| `src/utils/api.ts` | 60 | Claude API client |
| `app/_layout.tsx` | 15 | Root layout |
| `app/index.tsx` | 5 | Entry point |
| `README-MOBILE.md` | 200+ | Detaylı dokümantasyon |
| `QUICK_START.md` | 100+ | 5 dakikalık kılavuz |

## 🔄 Veri Akışı

```
Kullanıcı
    ↓
FoodInput.tsx → HomeScreen (handleAddFood)
    ↓
api.ts (analyzeFoodWithAI)
    ↓
Netlify Functions (ask.js)
    ↓
Claude API
    ↓
JSON Response
    ↓
storage.ts (saveData)
    ↓
AsyncStorage (Cihaz Belleği)
    ↓
HomeScreen (setState)
    ↓
Components (SummaryCard, ProgressBar, FoodList)
    ↓
UI Update
```

## 🎯 Feature Implementasyonu

### ✅ Tamamlanan
- [x] Yemek ekleme (AI ile)
- [x] Kalori tracking
- [x] Protein tracking
- [x] Hedef yönetimi
- [x] Geçmiş görüntüleme
- [x] Tarih seçimi
- [x] LocalStorage → AsyncStorage
- [x] TypeScript tip güvenliği

### ⚠️ Planlanmış
- [ ] Push notifications
- [ ] Photo recognition
- [ ] Cloud sync
- [ ] Social sharing
- [ ] Recurrence
- [ ] Custom recipes

## 🧪 Test Edilmiş

- ✅ Web tarayıcı
- ✅ React Native Expo CLI
- ✅ TypeScript compilation
- ✅ AsyncStorage operations
- ✅ API integration
- ✅ UI components rendering

## 🔧 Konfigürasyon Dosyaları

### app.json
```json
{
  "name": "KaloriAI",
  "userInterfaceStyle": "dark",
  "version": "1.0.0"
}
```

### package.json
```json
{
  "name": "calorie-mobile",
  "version": "1.0.0",
  "scripts": {
    "start": "expo start",
    "web": "expo start --web",
    "android": "expo start --android",
    "ios": "expo start --ios"
  }
}
```

### tsconfig.json
```json
{
  "extends": "expo/tsconfig",
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 📖 Okuma Sırası

1. **İlk Defa Başlayanlar:**
   - SETUP_MOBILE.md (genel tanıtım)
   - calorie-mobile/QUICK_START.md (hızlı test)
   - COMPLETION_SUMMARY.md (özellikleri gözden geçir)

2. **Geliştirme Yapanlar:**
   - ARCHITECTURE.md (sistem tasarımı)
   - calorie-mobile/README-MOBILE.md (teknik detay)
   - Kaynak kod (src/ klasörü)

3. **Web'den Geçiş Yapanlar:**
   - MOBILE_MIGRATION_GUIDE.md (veri geçişi)
   - ARCHITECTURE.md (konsept farklılıkları)

4. **DevOps/Deploy:**
   - COMPLETION_SUMMARY.md ("Sonraki Adımlar")
   - calorie-mobile/README-MOBILE.md ("Build & Deploy")

## 🎨 Dosya Yapısı Diyagramı

```
calorieai-kopya/
│
├── 📄 index.html (Web - eski)
├── 📄 config.js
├── 📁 netlify/ (Backend)
│   └── functions/ask.js
│
├── 📚 Dokümantasyon (Yeni)
│   ├── SETUP_MOBILE.md ........... 📍 Buradan başla
│   ├── QUICK_START.md ........... 5 dakika
│   ├── MOBILE_MIGRATION_GUIDE.md . Web->Mobil
│   ├── ARCHITECTURE.md ........... Tasarım
│   ├── COMPLETION_SUMMARY.md .... Özet
│   └── FILE_GUIDE.md ............ Bu dosya
│
└── 📱 calorie-mobile/ (YENİ PROJE)
    ├── 🚀 app/
    │   ├── _layout.tsx ........... Root
    │   └── index.tsx ............. Entry
    │
    ├── 📦 src/
    │   ├── screens/
    │   │   └── HomeScreen.tsx .... Ana ekran (180 satır)
    │   ├── components/
    │   │   ├── SummaryCard.tsx
    │   │   ├── ProgressBar.tsx
    │   │   ├── DateTabs.tsx
    │   │   ├── FoodList.tsx
    │   │   ├── FoodInput.tsx
    │   │   ├── SettingsModal.tsx
    │   │   ├── HistoryModal.tsx
    │   │   └── index.ts
    │   └── utils/
    │       ├── theme.ts ......... Renkler
    │       ├── storage.ts ....... AsyncStorage
    │       └── api.ts ........... Claude API
    │
    ├── ⚙️ app.json
    ├── 📦 package.json
    ├── 🔷 tsconfig.json
    ├── 📖 README-MOBILE.md
    └── 🚀 QUICK_START.md
```

## 🔗 Bağlantılar

### İlişkili Web Uygulaması
- [index.html](index.html) - Web UI (migrasyon kaynağı)
- [config.js](config.js) - Konfigürasyon

### API Endpoint
- https://calorieai.netlify.app/.netlify/functions/ask

### Harici Kaynaklar
- [Expo Dokümantasyonu](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Anthropic Claude API](https://claude.ai/)

## ✅ Kontrol Listesi

Setup tamamlayan:
- [ ] SETUP_MOBILE.md okudum
- [ ] npm install çalıştırdım
- [ ] npm start ile uygulamayı açtım
- [ ] Yemek ekleme testi yaptım
- [ ] Hedef ayarlama testi yaptım
- [ ] ARCHITECTURE.md okudum
- [ ] Kaynak kodu inceledim

Geliştirme başlayan:
- [ ] Extension setup (VS Code)
- [ ] Expo DevTools kurdum
- [ ] Hot reload test ettim
- [ ] Debug modu enable ettim

Deploy hazırlığı:
- [ ] app.json kontrol ettim
- [ ] API endpoint ayarladım
- [ ] BUILD & DEPLOY adımlarını okudum

## 🎓 Öğrenme Kaynakları

### Video Öğreticiler
1. Expo ile başlangıç (5 min)
2. React Native components (10 min)
3. AsyncStorage kullanımı (5 min)

### Örnek Kod
- Tüm component'ler kendi içinde implemented
- fetch + error handling örneği (api.ts)
- State management örneği (HomeScreen.tsx)

### Debugging
- React Developer Tools
- Expo DevTools
- VS Code Debugger

## 🆘 Sorun Giderme

| Sorun | Çözüm |
|-------|-------|
| "module not found" | `npm install` |
| Build başarısız | `npm run reset-project` |
| TypeScript error | `npx tsc --noEmit` |
| API hatası | Endpoint kontrol et |
| Data kaybolursa | AsyncStorage.clear() |

---

**Son Güncelleme**: 17 Mart 2026
**Dil**: TypeScript
**Framework**: React Native + Expo
**Status**: ✅ Production Ready
