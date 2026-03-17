// Test dosyası - API endpoint'lerini test etmek için
// Basit fetch kullanarak test

const testEndpoint = async (endpoint: string): Promise<boolean> => {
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

  } catch (error: any) {
    console.error(`Endpoint test hatası: ${error.message}`);
    return false;
  }
};

const testEndpoints = async () => {
  console.log('API Endpoint Testleri Başlıyor...\n');

  const endpoints = [
    'https://calorieai.netlify.app/.netlify/functions/ask',
    'https://calorieai.netlify.app/.netlify/functions/ask/',
    'https://calorieai.netlify.app/netlify/functions/ask',
    'https://calorieai.netlify.app/netlify/functions/ask/',
  ];

  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    console.log(`${endpoint}: ${result ? '✅ Çalışıyor' : '❌ Çalışmıyor'}`);
  }

  console.log('\nTest tamamlandı.');
};

// Test'i çalıştır
testEndpoints();