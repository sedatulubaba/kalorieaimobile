# KaloriAI Mobil - Hızlı Başlangıç

## 🎯 5 Dakikalık Kurulum

### 1. Proje Klasörüne Git
```bash
cd calorie-mobile
```

### 2. Bağımlılıkları Yükle
```bash
npm install
```

### 3. Web'de Çalıştır
```bash
npm start
# Sonra tarayıcıda açılan URL'ye gidin veya 'w' tuşuna basın
```

## 📱 Farklı Platformlarda Çalıştırma

### Android
```bash
npm run android
```
*(Android Studio emülatörü veya Genymotion gerekli)*

### iOS (Mac'te)
```bash
npm run ios
```

### Fizik Cihazda (Tavsiye Edilen)
1. Expo Go uygulamasını indir (App Store / Play Store)
2. Terminalinde çalıştır:
   ```bash
   npm start
   ```
3. Telefonunla QR kodu tara

## ✅ İlk Test

1. **Uygulamayı Aç** → HomeScreen görünmeli
2. **Yemek Ekle** → "2 yumurta" yazıp "Ekle" tuşuna bas
3. **AI Cevap Bekle** → Beslenme değerleri hesaplanmalı
4. **Hedefleri Ayarla** → Sağ üstteki dişli simgesine tıkla

## 🔧 Geliştirme İpuçları

| Kısayol | Açıklama |
|---------|----------|
| `r` | Uygulamayı yeniden yükle |
| `j` | Dev menu (web) |
| `i` | iOS simulatörü |
| `a` | Android emülatörü |
| `w` | Web tarayıcı |

## 🚨 Sorun Mu?

```bash
# Temizle ve yeniden başla
npm run reset-project
npm start
```

```bash
# Tüm node_modules'ı yeniden kur
rm -r node_modules package-lock.json
npm install
```

## 📁 Önemli Dosyalar

| Dosya | Amaç |
|-------|------|
| `app.json` | Expo yapılandırması |
| `src/screens/HomeScreen.tsx` | Ana ekran |
| `src/utils/api.ts` | Claude API çağrıları |
| `src/utils/theme.ts` | Renkler ve stilleri |

## 🎨 UI Özelleştirme

Hoşuna gitmeyen bir rengi değiştirmek için `src/utils/theme.ts` açıp:

```typescript
accent: '#c8f060',  // Yeşil rengi değiştir
```

## 📚 Daha Fazla Bilgi

- [README-MOBILE.md](README-MOBILE.md) - Detaylı dokümantasyon
- [MOBILE_MIGRATION_GUIDE.md](../MOBILE_MIGRATION_GUIDE.md) - Web'den geçiş kılavuzu

## 🎉 Hazırım!

Artık React Native'de geliştirmeye başlayabilirsin. İyi şanslar! 🚀
