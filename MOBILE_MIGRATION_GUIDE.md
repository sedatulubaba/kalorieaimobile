# KaloriAI: Web'den Mobil Uygulamaya Geçiş Kılavuzu

## 📱 Nedir Değişti?

### Web Uygulaması
- **Framework**: HTML/CSS/JavaScript (Vanilla)
- **Hosting**: Netlify
- **Backend**: Netlify Functions
- **Veri Depolama**: Browser localStorage

### Mobil Uygulaması
- **Framework**: React Native (Expo)
- **Platformlar**: iOS, Android, Web
- **Backend**: Aynı Netlify Functions
- **Veri Depolama**: AsyncStorage (React Native)

## 🔄 Veri Senkronizasyonu

### Mevcut Web Verileriniz

Web uygulamanızdaki veriler `localStorage` depolanır. Mobil uygulamaya geçmek için:

1. **Web uygulamasından veri dışarı aktarın**:
```javascript
const data = localStorage.getItem('kalorai_data');
const goals = localStorage.getItem('kalorai_goals');
console.log('Kalorai Data:', data);
console.log('Kalorai Goals:', goals);
```

2. **Mobil uygulamada karşılık gelen AsyncStorage'a yükleyin** (Opsiyonel geçiş scripti):
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Eğer doppelgangerverileriniz varsa, içe aktarabilirsiniz
const importData = async () => {
  const externalData = /* web uygulamasından alınan JSON */;
  await AsyncStorage.setItem('kalorai_data', JSON.stringify(externalData));
};
```

## 🎯 Temel Farklılıklar

| Özellik | Web | Mobil |
|---------|-----|-------|
| Erişim | Tarayıcı | iOS/Android App |
| Sekme Geçişi | Üst kısımda scrollable | Yatay scrollable |
| Modal | Fade animasyonu | Native modal |
| Dokunma | Mouse click | Touch/Tap |
| Depolama | localStorage | AsyncStorage |
| Ağ İsteği | Fetch API | Fetch API (aynı) |

## 🚀 API Entegrasyonu

### Web Uygulaması
```javascript
const response = await fetch('/.netlify/functions/ask', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt, query })
});
```

### Mobil Uygulaması
**Tam olarak aynı:** `src/utils/api.ts` kullanır

```typescript
const response = await fetch(API_ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt, query })
});
```

**Not:** Geliştirme sırasında yerel Netlify fonksiyonlarını test edebilirsiniz.

##   💾 Veri Kayıt Biçimi

Her iki platformda veriler aynı yapıda saklanır:

```json
{
  "2024-03-17": [
    {
      "name": "2 yumurta",
      "kcal": 186,
      "protein": 16
    }
  ],
  "2024-03-16": [
    {
      "name": "1 porsiyon tavuk",
      "kcal": 250,
      "protein": 35
    }
  ]
}
```

## 📋 Kontrol Listesi: İlk Çalıştırma

1. ✅ Expo CLI yüklü mü?
   ```bash
   npm install -g expo-cli
   ```

2. ✅ Bağımlılıklar kurulu mu?
   ```bash
   npm install
   ```

3. ✅ API endpoint doğru ayarlanmış mı?
   - `src/utils/api.ts` dosyasını kontrol edin
   - Netlify URL'si veya local endpoint

4. ✅ Uygulamayı başlat:
   ```bash
   npm start
   ```

5. ✅ Test et:
   - Bir yemek ekle
   - Hedefleri düzenle
   - Geçmişi görüntüle

## 🔧 Özelleştirme

### Tema Rengini Değiştir
`src/utils/theme.ts` dosyasını düzenle:
```typescript
export const colors = {
  accent: '#YOUR_COLOR', // Yeşil yerine başka renk
  // ...
};
```

### API Endpoint Değiştir
`src/utils/api.ts` dosyasında:
```typescript
const API_ENDPOINT = 'YOUR_CUSTOM_ENDPOINT';
```

### Hedef Değerleri Değiştir
`src/utils/storage.ts` dosyasında:
```typescript
return { kcal: 2000, protein: 150 }; // Varsayılan değerleri değiştirin
```

## ✨ Yeni Mobil Özellikleri

Mobil uygulamada web'de olmayan:

1. **Native Modals**: iOS ve Android'e özgü modal animasyonları
2. **Safe Area Support**: Notch ve Dynamic Island desteği
3. **Gesture Handling**: Swipe ve tap gestures
4. **Haptic Feedback**: Titreşim geri bildirimi (eklenebilir)
5. **App Icons & Splash**: Native app simgesi ve açılış ekranı

## 🐛 Sık Sorulan Sorunlar

### Q: Mobile uygulamasında web verilerim görüntülenmez
**A**: Veriler farklı depolama sistemlerinde tutulur. Kontrol listesindeki geçiş adımlarını izleyin.

### Q: API hataları alıyorum
**A**: 
- Network bağlantısı kontrol edin
- API endpoint URL'sini kontrol edin
- Claude API key'in geçerli olduğundan emin olun

### Q: Uygulama açılırken crash oluyor
**A**:
- `npm install` yapın
- Proje temizleyin: `npm run reset-project`
- Yeniden başlayın: `npm start`

## 📞 Destek

Sorun mu yaşıyorsunuz?

1. Terminal çıkısını kontrol edin
2. `src/utils/api.ts` ve `src/utils/storage.ts` dosyalarını kontrol edin
3. Console.log ekleyerek hata giderme yapın
4. Expo Dashboard'ı kullanarak hata inspect edin

## 🎯 Sonraki Adımlar

1. **Test Et**:
   - Farklı cihazlarda test edin
   - Offline modda test edin

2. **Deploy Et**:
   - Web: Netlify/Vercel
   - Mobile: EAS Build

3. **Özellik Ekle**:
   - Fotoğraf çekme ile besin tanıma
   - Desktop senkronizasyonu
   - Cloud backup

---

**Happy tracking! 🥗**
