exports.handler = async (event) => {
  // CORS headers
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // OPTIONS request
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: 'OK' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const { prompt, query } = JSON.parse(event.body);

    if (!prompt || !query) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'prompt ve query gerekli' }),
      };
    }

    // API key kontrol et
    const apiKey = process.env.CLAUDE_API_KEY;
    if (!apiKey) {
      console.error('HATA: CLAUDE_API_KEY environment variable set edilmedi!');
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: 'Sunucu yapılandırması hatası: API key eksik',
        }),
      };
    }

    // Claude API çağrısı
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 200,
        temperature: 0.1,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Claude API hatası:', data);
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: data.error?.message || 'Claude API hatası',
        }),
      };
    }

    if (!data.content || !data.content[0]) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Beklenmeyen API yanıtı' }),
      };
    }

    // Başarılı yanıt
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ text: data.content[0].text }),
    };
  } catch (error) {
    console.error('Sunucu hatası:', error.message);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: error.message || 'Sunucu hatası',
      }),
    };
  }
};
