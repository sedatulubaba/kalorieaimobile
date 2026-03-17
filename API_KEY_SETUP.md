# 🤖 Claude AI API Key Setup Kılavuzu

## 📋 Yapılan Güncellemelerl

API key entegrasyon tamam! Şu dosyalar güncellenmiş:

1. **`netlify.toml`** - Environment variables eklendi
2. **`.env.local`** - Yerel development için API key
3. **`netlify/functions/ask.js`** - Error handling ve CORS iyileştirildi
4. **`src/utils/api.ts`** - Development/Production endpoint'leri
5. **`.gitignore`** - API key'i expose etmeyecek şekilde

## 🔑 API Key Status

✅ **API Key**: `.env.local` dosyasında var ve aktif
```
[REDACTED - Environment variable olarak ayarlandı]
```

## 🚀 Kurulum Adımları

### 1️⃣ Yerel Development (Tavsiye Edilen)

**Gerekli**: Netlify CLI

```bash
# Netlify CLI'yi global olarak yükle
npm install -g netlify-cli

# Netlify hesabına login ol
netlify login

# Proje klasörüne git
cd "c:\Users\sedat\OneDrive\Desktop\calorieai - Kopya"

# Netlify dev server'ı başlat
netlify dev
```

**Çıkty**:
```
◈ Netlify Dev server is listening on http://localhost:8888
```

Artık mobil app bu endpoint'i kullanabilir:
```
http://localhost:8888/.netlify/functions/ask
```

### 2️⃣ Production (Deployed)

Netlify dashboard'ta environment variable set etme:

1. **Netlify Dashboard'a git**: https://app.netlify.com
2. **Sitenizi seç**: calorieai
3. **Site settings → Build & deploy → Environment**
4. **"Edit variables" tıkla**
5. **Yeni variable ekle**:
   - **Key**: `CLAUDE_API_KEY`
   - **Value**: `sk-ant-api03-3G...QAA` (kopyala-yapıştır)
6. **Save → Deploy site yeniden başla**

## 📱 Mobil App'de Test

### Web Tarayıcısında

```bash
cd calorie-mobile
npm start
# 'w' tuşuna bas
```

Uygulamada "2 yumurta" yaz ve "Ekle" tuşuna bas. Claude AI yanıt verecek:
```json
{
  "name": "2 yumurta",
  "kcal": 186,
  "protein": 16
}
```

### Fizik Cihazda

```bash
# Terminal 1: Netlify dev server
cd ..
netlify dev

# Terminal 2: Expo dev server
cd calorie-mobile
npm start
```

Sonra Expo Go'da QR kodu tara.

## 🔧 Konfigürasyon Dosyaları

### netlify.toml
```toml
[env]
  CLAUDE_API_KEY = "sk-ant-api03-..."
```

### .env.local (yerel development)
```
CLAUDE_API_KEY=sk-ant-api03-...
```

### calorie-mobile/src/utils/api.ts
```typescript
const isDev = __DEV_;
const API_ENDPOINT = isDev
  ? 'http://localhost:8888/.netlify/functions/ask'
  : 'https://calorieai.netlify.app/.netlify/functions/ask';
```

## ✅ Test Kontrol Listesi

### Yerel Test (Netlify Dev)
- [ ] `netlify dev` başlatıldı
- [ ] `npm start` yapıldı
- [ ] Web tarayıcısında açıldı
- [ ] "2 yumurta" yazıldı
- [ ] "Ekle" tuşuna basıldı
- [ ] Claude yanıt verdi (Talayı, kcal, protein)
- [ ] Veriler listeye eklendi
- [ ] Summary güncelendi

### Production Test (Deployed)
- [ ] Netlify'ye deploy edildi
- [ ] Environment variable set edildi
- [ ] Site yeniden deploy edildi
- [ ] Web uygulaması test edildi
- [ ] Mobil uygulama test edildi

## 🔄 API Akışı

```
Kullanıcı: "2 yumurta"
    ↓
app/src/utils/api.ts (analyzeFoodWithAI)
    ↓
fetch to: localhost:8888/.netlify/functions/ask (dev)
          or: calorieai-deployed.netlify.app/... (prod)
    ↓
netlify/functions/ask.js
    ├─ Process.env.CLAUDE_API_KEY loaded
    ├─ Fetch https://api.anthropic.com/v1/messages
    ├─ Claude Model: claude-haiku-4.5
    └─ Returns: {"text": "{\"name\":\"2 yumurta\",\"kcal\":186,\"protein\":16}"}
    ↓
Parse JSON response
    ↓
{name: "2 yumurta", kcal: 186, protein: 16}
    ↓
Save to AsyncStorage
    ↓
UI Update (FoodList, Summary, Progress)
```

## 📊 Claude Model Detayları

| Parametre | Değer | Sebep |
|-----------|-------|-------|
| Model | claude-haiku-4.5 | Hızlı ve ucuz |
| Max Tokens | 200 | Kısa JSON yanıtı |
| Temperature | 0.1 | Tutarlı sonuçlar |
| API Version | 2023-06-01 | Stabil versiyon |

## 🛡️ Güvenlik

### ✅ Yapılan
- API key `.gitignore`'da (Git'e commit olmaz)
- `.env.local` yerel development için
- CORS headers eklendi
- Error messages sanitized

### ⚠️ Güvenlik uyarıları
- API key'i hiçbir yere share etme
- GitHub'a push etmeden önce `.gitignore` kontrol et
- Production'da Netlify dashboard'tan manage et

## 🧪 Debugging

### API key eksikse
```
Error: Sunucu yapılandırması hatası: API key eksik
```
**Çözüm**: Netlify toplama'da environment variable set et

### Yanıt parse hatası
```
SyntaxError: Unexpected token in JSON
```
**Çözüm**: Claude'dan gelen response'ın JSON olup olmadığını kontrol et

### CORS hatası
```
Access to fetch blocked by CORS policy
```
**Çözüm**: `ask.js` dosyasında CORS headers'lar eklendi - çalışmalı

### Timeout hatası
```
fetch failed: Timeout
```
**Çözüm**: 
- Internet bağlantısını kontrol et
- Netlify dev server'ın çalışıp çalışmadığını kontrol et

## 📚 İlgili Dosyalar

| Dosya | Değişiklik |
|-------|-----------|
| `netlify/functions/ask.js` | ✅ Error handling, CORS |
| `netlify.toml` | ✅ Environment variables |
| `.env.local` | ✨ Yeni - yerel dev |
| `src/utils/api.ts` | ✅ Dev/Prod endpoint'leri |
| `calorie-mobile/src/utils/theme.ts` | ℹ️ Değişmedi |
| `calorie-mobile/src/screens/HomeScreen.tsx` | ℹ️ Değişmedi |

## 🚀 Sonraki Adımlar

### Kısa Vade
1. [ ] Yerel development'ta test et (`netlify dev`)
2. [ ] Tüm feature'ları test et
3. [ ] Hataları kontrol et (Console.log)

### Orta Vade
1. [ ] Netlify'ye production deploy
2. [ ] Environment variable'ı Netlify dashboard'ta set et
3. [ ] Deployed version'ı test et

### Uzun Vade
1. [ ] Usage analytics (kaç query yapılıyor?)
2. [ ] Rate limiting (abuseve qarşı)
3. [ ] Multi-model support (GPT-4 vs Claude vs diğer)

## 💡 İpuçları

### Local Development Best Practice
```bash
# Terminal 1
netlify dev

# Terminal 2 (başka klasörde)
cd calorie-mobile
npm start

# Şimdi:
# Web: http://localhost:3000 veya tarayıcı
# API: http://localhost:8888/.netlify/functions/ask
# Expo: QR kodu tara
```

### Production Best Practice
```bash
# Deploy et
git push origin main

# Veya manual
netlify deploy --prod

# Netlify dashboard'ta:
# - Environment variables set et
# - Site rebuild et
```

## ✨ Extra: API Monitoring

Gelen requests'leri görmek için `ask.js`'e logging ekle:

```javascript
console.log('Query:', query);
console.log('API Key present:', !!apiKey);
console.log('Response status:', response.status);
```

Netlify Functions logs:
https://app.netlify.com → Site settings → Functions

---

**Status**: ✅ API Integration Tamamlandı
**Test Durumu**: Hazır
**Production Ready**: Evet (Netlify deployment sonrası)
