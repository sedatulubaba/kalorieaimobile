import { Food } from './storage';

// Development vs Production endpoint
// Local: Netlify dev server çalışırken
// Production: Deployed Netlify functions
const isDev = __DEV__;

// Expo Go'da localhost erişimi için IP adresini kullan
// Eğer bu çalışmazsa, bilgisayarınızın IP adresini kullanın
const API_ENDPOINT = isDev
  ? 'http://10.0.2.2:8888/.netlify/functions/ask'  // Android emulator için
  : 'https://calorieai.netlify.app/.netlify/functions/ask';

// Alternatif endpoint'ler (eğer yukarıdaki çalışmazsa)
export const API_ENDPOINTS = {
  localhost: 'http://localhost:8888/.netlify/functions/ask',
  androidEmulator: 'http://10.0.2.2:8888/.netlify/functions/ask',
  iosSimulator: 'http://127.0.0.1:8888/.netlify/functions/ask',
  production: 'https://calorieai.netlify.app/.netlify/functions/ask',
};

// Aktif endpoint'i değiştir (debug için)
export let activeEndpoint = API_ENDPOINT;

// Endpoint değiştirme fonksiyonu
export const setActiveEndpoint = (endpoint: string) => {
  activeEndpoint = endpoint;
  console.log('API endpoint değiştirildi:', endpoint);
};

// Mevcut endpoint'i al
export const getActiveEndpoint = () => activeEndpoint;

export interface APIResponse {
  text?: string;
  error?: string;
}

export const analyzeFoodWithAI = async (query: string): Promise<Food | null> => {
  const prompt = `Sen bir beslenme uzmanısın. Kullanıcı bir yiyecek veya içecek adı söyledi.

SADECE JSON formatında yanıt ver, başka hiçbir şey yazma:

Eğer bu bir yiyecek/içecekse:
{"name": "adı (Türkçe, kısa)", "kcal": sayı, "protein": sayı}

Eğer bu yiyecek değilse:
{"valid": false}

Türkiye standart porsiyonlarını kullan. Gerçekçi tahmin et.

Girdi: ${query}`;

  // Timeout ve retry ayarları
  const timeout = 10000; // 10 saniye
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`API çağrısı denemesi ${attempt + 1}/${maxRetries + 1} - Endpoint: ${API_ENDPOINT}`);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(activeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ prompt, query }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      console.log(`API yanıtı status: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API hatası (${response.status}):`, errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const data: APIResponse = await response.json();
      console.log('API yanıtı alındı:', data);

      if (data.error) {
        throw new Error(data.error || 'API hatası');
      }

      if (!data.text) {
        throw new Error('Boş yanıt alındı');
      }

      const text = data.text.trim();
      const clean = text.replace(/```json|```|`/g, '').trim();

      console.log('Temizlenmiş yanıt:', clean);

      const parsed = JSON.parse(clean);

      if (parsed.valid === false) {
        return null; // Not a valid food item
      }

      const kcal = Math.round(parsed.kcal);
      const protein = Math.round(parsed.protein);

      if (!parsed.name || isNaN(kcal) || isNaN(protein)) {
        throw new Error('Besin değerleri hesaplanamadı');
      }

      return {
        name: parsed.name,
        kcal,
        protein,
      };

    } catch (error) {
      console.error(`API çağrısı hatası (deneme ${attempt + 1}):`, error.message);

      // Son deneme değilse, devam et
      if (attempt < maxRetries) {
        console.log('Yeniden deniyor...');
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1 saniye bekle
        continue;
      }

      // Tüm denemeler başarısız oldu
      throw new Error(`Network hatası: ${error.message}`);
    }
  }

  return null;
};

// Debug fonksiyonu - endpoint'leri test et
export const testEndpoint = async (endpoint: string): Promise<boolean> => {
  try {
    console.log(`Testing endpoint: ${endpoint}`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(endpoint, {
      method: 'OPTIONS', // CORS test için
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    console.log(`Endpoint test sonucu: ${response.status}`);
    return response.status === 200;

  } catch (error) {
    console.error(`Endpoint test hatası: ${error.message}`);
    return false;
  }
};
