import { CSVComment, CSVTrendData, CSVKeyword } from '../utils/csvParser';

// AI Provider types
export type AIProvider = 'gemini' | 'groq' | 'openai';

// API Keys - WARNING: In production, these should be stored securely in environment variables
const API_KEYS = {
  gemini: 'AIzaSyAQRTMFiHt9XZ5ELXJF6bhmQ0dwoq7CId4',
  groq: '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',
  openai: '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',
};

interface AnalysisData {
  comments?: CSVComment[] | null;
  trendData?: CSVTrendData[] | null;
  keywords?: CSVKeyword[] | null;
}

// Generate prompt for AI analysis
const generateAnalysisPrompt = (data: AnalysisData): string => {
  const { comments, trendData, keywords } = data;
  
  let prompt = `Sebagai ahli analisis sentimen media sosial, analisis data Instagram @pemkotsemarang berikut dan berikan insight mendalam:\n\n`;
  
  // Comments analysis
  if (comments && comments.length > 0) {
    const positive = comments.filter(c => c.sentiment === 'positive').length;
    const negative = comments.filter(c => c.sentiment === 'negative').length;
    const neutral = comments.filter(c => c.sentiment === 'neutral').length;
    const total = comments.length;
    
    prompt += `📊 DATA KOMENTAR (Total: ${total}):\n`;
    prompt += `- Positif: ${positive} (${((positive/total)*100).toFixed(1)}%)\n`;
    prompt += `- Negatif: ${negative} (${((negative/total)*100).toFixed(1)}%)\n`;
    prompt += `- Netral: ${neutral} (${((neutral/total)*100).toFixed(1)}%)\n\n`;
    
    // Sample comments
    const sampleComments = comments.slice(0, 10);
    prompt += `Sample Komentar:\n`;
    sampleComments.forEach((comment, i) => {
      prompt += `${i+1}. [${comment.sentiment.toUpperCase()}] ${comment.comment}\n`;
    });
    prompt += `\n`;
  }
  
  // Trend analysis
  if (trendData && trendData.length > 0) {
    prompt += `📈 DATA TREN SENTIMEN:\n`;
    trendData.slice(0, 7).forEach(trend => {
      prompt += `- ${trend.date}: Pos=${trend.positive}, Neg=${trend.negative}, Net=${trend.neutral}\n`;
    });
    prompt += `\n`;
  }
  
  // Keywords analysis
  if (keywords && keywords.length > 0) {
    prompt += `🔑 KATA KUNCI POPULER (Top 10):\n`;
    keywords.slice(0, 10).forEach((keyword, i) => {
      prompt += `${i+1}. "${keyword.text}" (${keyword.value} mentions, ${keyword.sentiment || 'neutral'})\n`;
    });
    prompt += `\n`;
  }
  
  prompt += `\nBerdasarkan data di atas, berikan analisis komprehensif meliputi:\n`;
  prompt += `1. 📊 Ringkasan Sentimen Keseluruhan - Apakah masyarakat puas dengan layanan @pemkotsemarang?\n`;
  prompt += `2. 📈 Trend & Pola - Identifikasi pola menarik dari data tren sentimen\n`;
  prompt += `3. 🎯 Insight Utama - 3-5 insight penting yang bisa diambil\n`;
  prompt += `4. ⚠️ Area Perhatian - Isu atau keluhan yang sering muncul (jika ada)\n`;
  prompt += `5. 💡 Rekomendasi Aksi - 3-5 langkah konkret untuk meningkatkan engagement dan kepuasan masyarakat\n`;
  prompt += `6. 🌟 Highlights Positif - Hal-hal yang sudah baik dan perlu dipertahankan\n\n`;
  prompt += `Format jawaban dalam Bahasa Indonesia yang jelas, terstruktur, dan actionable untuk tim Pemkot Semarang.`;
  
  return prompt;
};

// Call Gemini API
const callGeminiAPI = async (prompt: string): Promise<string> => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEYS.gemini}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API Error: ${error}`);
  }

  const data = await response.json();
  return data.candidates[0]?.content?.parts[0]?.text || 'No response from Gemini';
};

// Call Groq API
const callGroqAPI = async (prompt: string): Promise<string> => {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEYS.groq}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API Error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || 'No response from Groq';
};

// Call OpenAI API
const callOpenAIAPI = async (prompt: string): Promise<string> => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEYS.openai}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API Error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || 'No response from OpenAI';
};

// Main analysis function
export const analyzeDataWithAI = async (
  data: AnalysisData,
  provider: AIProvider
): Promise<string> => {
  // Validate that we have data
  if (!data.comments && !data.trendData && !data.keywords) {
    throw new Error('Tidak ada data CSV yang tersedia untuk dianalisis. Silakan upload data terlebih dahulu.');
  }

  // Generate prompt
  const prompt = generateAnalysisPrompt(data);
  console.log('📝 Generated prompt for AI analysis');

  // Call appropriate AI provider
  try {
    console.log(`🤖 Calling ${provider.toUpperCase()} API...`);
    
    switch (provider) {
      case 'gemini':
        return await callGeminiAPI(prompt);
      case 'groq':
        return await callGroqAPI(prompt);
      case 'openai':
        return await callOpenAIAPI(prompt);
      default:
        throw new Error(`Unknown AI provider: ${provider}`);
    }
  } catch (error) {
    console.error(`❌ Error calling ${provider} API:`, error);
    throw error;
  }
};

// Auto-fallback function: tries all providers in order
export const analyzeDataWithAutoFallback = async (
  data: AnalysisData
): Promise<{ result: string; usedProvider: AIProvider }> => {
  // Validate that we have data
  if (!data.comments && !data.trendData && !data.keywords) {
    throw new Error('Tidak ada data CSV yang tersedia untuk dianalisis. Silakan upload data terlebih dahulu.');
  }

  // Generate prompt once
  const prompt = generateAnalysisPrompt(data);
  console.log('📝 Generated prompt for AI analysis with auto-fallback');

  // Try providers in order: Gemini -> Groq -> OpenAI
  const providers: AIProvider[] = ['gemini', 'groq', 'openai'];
  const errors: string[] = [];

  for (const provider of providers) {
    try {
      console.log(`🤖 Trying ${provider.toUpperCase()} API...`);
      
      let result: string;
      switch (provider) {
        case 'gemini':
          result = await callGeminiAPI(prompt);
          break;
        case 'groq':
          result = await callGroqAPI(prompt);
          break;
        case 'openai':
          result = await callOpenAIAPI(prompt);
          break;
        default:
          continue;
      }

      // If successful, return immediately
      console.log(`✅ Success with ${provider.toUpperCase()}!`);
      return { result, usedProvider: provider };
      
    } catch (error: any) {
      const errorMsg = error.message || 'Unknown error';
      console.error(`❌ ${provider.toUpperCase()} failed:`, errorMsg);
      errors.push(`${getProviderName(provider)}: ${errorMsg}`);
      
      // Continue to next provider
      continue;
    }
  }

  // If all providers failed
  throw new Error(
    `Semua AI provider gagal:\n\n${errors.map((e, i) => `${i + 1}. ${e}`).join('\n')}`
  );
};

export const getProviderName = (provider: AIProvider): string => {
  switch (provider) {
    case 'gemini':
      return 'Gemini 1.5 Flash';
    case 'groq':
      return 'Llama 3.3 70B';
    case 'openai':
      return 'GPT-4o Mini';
    default:
      return provider;
  }
};