# KaloriAI Mimari Genel Bakış

## 🏛️ Sistem Mimarisi

```
┌─────────────────────────────────────────────────────────────┐
│                     KaloriAI Uygulaması                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────┐              ┌─────────────────┐  │
│  │   React Native       │              │  TypeScript UI  │  │
│  │   (Expo Router)      │              │   Components    │  │
│  └──────────┬───────────┘              └────────┬────────┘  │
│             │                                   │             │
│  ┌──────────▼───────────────────────────────────▼─────────┐  │
│  │            HomeScreen Component                        │  │
│  │  ┌──────────┬───────────┬──────────┬──────────┐       │  │
│  │  │ Summary  │ Progress  │ DateTabs │ FoodList │ ...  │  │
│  │  └──────────┴───────────┴──────────┴──────────┘       │  │
│  └──────────────┬─────────────────────┬──────────────────┘  │
│                 │                     │                      │
│         ┌───────▼──────┐       ┌──────▼──────────┐          │
│         │   State       │       │   AsyncStorage  │          │
│         │ Management    │       │   (Cihaz)       │          │
│         │  (useState)   │       │                 │          │
│         └───────┬──────┘       └──────┬──────────┘          │
│                 │                     │                      │
└─────────────────┼─────────────────────┼──────────────────────┘
                  │                     │
┌─────────────────┼─────────────────────┼──────────────────────┐
│             Network Layer              │                      │
├─────────────────┼─────────────────────┼──────────────────────┤
│  Fetch API      │      REST API       │   JSON Response      │
└────────────┬────┼──────────────────────┼──────┬───────────────┘
             │    │                      │      │
      ┌──────▼────▼──────────────────────▼──────▼──┐
      │   Netlify Functions Endpoint      │ JSON  │
      │  /.netlify/functions/ask          │       │
      └────────┬─────────────────────────────────┘
               │
      ┌────────▼──────────────────────────┐
      │     Claude API (Anthropic)        │
      │                                    │
      │  Request: {prompt, query}         │
      │  Response: {text: "..."}          │
      │                                    │
      │  - Besin analizi                  │
      │  - Kcal hesaplaması               │
      │  - Protein hesaplaması            │
      └────────────────────────────────────┘
```

## 📦 Katman Yapısı

### 1. **Sunum Katmanı (UI)**
```
src/components/
├── SummaryCard.tsx        - Özet kartı (Kcal, Protein, Kalan)
├── ProgressBar.tsx        - İlerleme çubukları
├── DateTabs.tsx           - Tarih sekmesi navigasyonu
├── FoodList.tsx           - Yemek listesi
├── FoodInput.tsx          - Yemek giriş alanı
├── SettingsModal.tsx      - Hedef ayarlama modal
└── HistoryModal.tsx       - Geçmiş görüntüleme modal
```

**Sorumluluklar**:
- UI render etme
- Kullanıcı input alımı
- Visual feedback gösterme

### 2. **Lojik Katmanı (State Management)**
```
src/screens/
└── HomeScreen.tsx
    ├── State (allData, currentDate, goals)
    ├── Callbacks (handleAddFood, removeFood, etc.)
    └── Effects (useEffect for init & lifecycle)
```

**Sorumluluklar**:
- Veri state yönetimi
- Kullanıcı eylemleri işleme
- Component arası iletişim

### 3. **Veri Katmanı**
```
src/utils/storage.ts
├── AsyncStorage operations
├── Data serialization
└── Goals management
```

**Sorumluluklar**:
- Cihaz belleğine kaydetme
- Cihaz belleğinden yükleme
- Veri formatı standardizasyonu

### 4. **API Katmanı**
```
src/utils/api.ts
└── Claude API entegrasyonu
    ├── Prompt oluşturma
    ├── Fetch isteği
    └── Yanıt parse etme
```

**Sorumluluklar**:
- AI API ile iletişim
- Veri dönüşümleri
- Hata yönetimi

### 5. **Tema/Stil Katmanı**
```
src/utils/theme.ts
├── Color palette
├── Spacing system
└── Border radius
```

**Sorumluluklar**:
- Merkezi stil yönetimi
- Tutarlı tasarım sistemi
- Kolay customization

## 🔄 Veri Akışı

### Yemek Ekleme Örneği

```
1. Kullanıcı giriş yapar
   └─> TextInput onChange → setInput()
   
2. "Ekle" butonu basılır
   └─> handleAddFood(query) çağrılır
   
3. API çağrısı
   └─> analyzeFoodWithAI(query)
       ├─> Prompt oluştur
       ├─> fetch("/.netlify/functions/ask")
       └─> Claude yanıt verir
       
4. Yanıt işlendikçe
   └─> Food objesi oluştur
       └─> {name, kcal, protein}
       
5. State güncellemesi
   └─> setAllData([...foods, newFood])
       ├─> AsyncStorage'a kaydet
       └─> saveData(updatedData)
       
6. UI yenider
   └─> Summary güncellemesi
       ├─> Toplam kcal
       ├─> Toplam protein
       └─> Kalan kcal
       
7. FoodList render
   └─> Yeni yemek listede görünür
```

### Hedef Ayarlama Akışı

```
1. Hedefleri aç (settings button)
   └─> SettingsModal açılır
   
2. Değerleri gir (kcal, protein)
   └─> TextInput onChange
   
3. Kaydet tuşu
   └─> handleSaveGoals()
   
4. Doğrulama
   └─> Kcal: 500-10000
   └─> Protein: 10-500
   
5. Kayıt
   └─> setState(newGoals)
       └─> AsyncStorage'a kaydet
       
6. UI Güncelle
   └─> Progress bar % güncellemesi
   └─> Summary cards güncellemesi
```

## 🔌 API Entegrasyonu

### Netlify Function (ask.js)

```javascript
Request:
{
  "prompt": "Claude yönergesi...",
  "query": "Kullanıcı girişi"
}

Response:
{
  "text": "{\"name\":\"...\",\"kcal\":...,\"protein\":...}"
}

Error:
{
  "error": "Hata mesajı"
}
```

### Claude Model

- **Model**: claude-haiku-4.5 (hızlı ve ucuz)
- **Tokens**: max_tokens = 150 (kısa yanıtlar)
- **Temperature**: 0.1 (tutarlı sonuçlar)

## 📊 Veri Modeli

### DailyData
```typescript
{
  [date: string]: Food[]
}

// Örnek:
{
  "2024-03-17": [
    {name: "2 yumurta", kcal: 186, protein: 16},
    {name: "Tavuk", kcal: 250, protein: 35}
  ],
  "2024-03-16": [...]
}
```

### Goals
```typescript
{
  kcal: number;    // Günlük kalori hedefi
  protein: number; // Günlük protein hedefi (gr)
}

// Varsayılan:
{
  kcal: 2533,
  protein: 127
}
```

## 🎯 Performance Optimizasyonları

### Yapılan:
- ✅ Callback memoization (useCallback)
- ✅ Component splitting (reusable components)
- ✅ State locality (her component'in kendi state'i)
- ✅ Async operations (UI blocking olmaz)

### Yapılabilir:
- [ ] Redux/Zustand için state management
- [ ] Image caching (resim destek eklene)
- [ ] Lazy loading (tarih seçimi)
- [ ] Offline-first sync stratejisi

## 🔒 Güvenlik

### Yapılan:
- ✅ Environment variables (API key'ler güvenli)
- ✅ Input validation (Prompt oluşturma)
- ✅ Error boundaries (crash prevention)

### Yapılabilir:
- [ ] Encryption for sensitive data
- [ ] Biometric authentication
- [ ] Rate limiting
- [ ] CORS management

## 🧪 Test Stratejisi

### Unit Tests (Components)
```typescript
// SummaryCard.test.tsx
render(<SummaryCard label="Kalori" value={200} />);
expect(screen.getByText('Kalori')).toBeDefined();
```

### Integration Tests
```typescript
// HomeScreen.test.tsx
- Add food flow
- Save goals flow
- Navigation flow
```

### E2E Tests (Detox/Cypress)
```typescript
// E2E: Complete user journey
1. Open app
2. Add food
3. Check summary
4. Set goals
5. View history
```

## 📈 Ölçeklenebilirlik

### Şu an:
- ✅ Single screen app
- ✅ Local data only
- ✅ Daily usage
- ✅ ~50 food items/day

### Gelecek:
- [ ] Multi-screen navigation (tabs)
- [ ] Cloud sync (Firebase)
- [ ] Daily reports (PDF export)
- [ ] Social features (sharing)
- [ ] Repeat meals (history suggestions)
- [ ] Photo recognition (visual besin analizi)

## 🚀 Deployment

### Web
```bash
# Built with npm run build:web
# Deploy to Netlify/Vercel
```

### Mobile
```bash
# EAS Build kullanılır
# App Store / Play Store deploy
```

### Backend
```bash
# Netlify Functions (serverless)
# Already deployed
```

---

**Diyagram Güncellemesi**: Mart 2026
