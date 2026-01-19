import Papa from 'papaparse';

export interface CSVComment {
  id: string;
  username: string;
  comment: string;
  timestamp: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

export interface CSVTrendData {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

export interface CSVKeyword {
  text: string;
  value: number;
  sentiment?: 'positive' | 'negative' | 'neutral';
}

export const parseCommentsCSV = (file: File): Promise<CSVComment[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          console.log('📊 CSV Parsing Results:', results);
          console.log('📊 Total rows:', results.data.length);
          console.log('📊 First row sample:', results.data[0]);
          
          const comments = results.data.map((row: any, index: number) => {
            // Flexible sentiment mapping - support berbagai format
            let sentimentValue = (row.sentiment || row.sentimen || row.label || row.polarity || 'neutral').toString().toLowerCase().trim();
            
            // Normalisasi nilai sentiment
            let normalizedSentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
            if (sentimentValue.includes('pos') || sentimentValue === '1' || sentimentValue === 'positif') {
              normalizedSentiment = 'positive';
            } else if (sentimentValue.includes('neg') || sentimentValue === '-1' || sentimentValue === 'negatif') {
              normalizedSentiment = 'negative';
            } else if (sentimentValue.includes('net') || sentimentValue === '0' || sentimentValue === 'netral') {
              normalizedSentiment = 'neutral';
            }
            
            console.log(`Row ${index}: sentiment="${sentimentValue}" → normalized="${normalizedSentiment}"`);
            
            return {
              id: row.id || row.ID || `comment-${index + 1}`,
              username: row.username || row.user || row.nama || row.name || 'Unknown',
              comment: row.comment || row.text || row.komentar || row.content || '',
              timestamp: row.timestamp || row.date || row.tanggal || row.waktu || new Date().toISOString(),
              sentiment: normalizedSentiment,
              confidence: parseFloat(row.confidence || row.score || row.skor || '0.5'),
            };
          });
          
          // Log distribution summary
          const positive = comments.filter(c => c.sentiment === 'positive').length;
          const negative = comments.filter(c => c.sentiment === 'negative').length;
          const neutral = comments.filter(c => c.sentiment === 'neutral').length;
          
          console.log('✅ Parsed comments:', comments);
          console.log('✅ Total parsed:', comments.length);
          console.log('📊 Distribution Summary:');
          console.log(`   - Positive: ${positive}`);
          console.log(`   - Negative: ${negative}`);
          console.log(`   - Neutral: ${neutral}`);
          
          resolve(comments);
        } catch (error) {
          console.error('❌ Error parsing comments CSV:', error);
          reject(error);
        }
      },
      error: (error) => {
        console.error('❌ Papa Parse error:', error);
        reject(error);
      },
    });
  });
};

export const parseTrendCSV = (file: File): Promise<CSVTrendData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          console.log('📊 Trend CSV Parsing Results:', results);
          console.log('📊 Total rows:', results.data.length);
          
          const trendData = results.data.map((row: any) => ({
            date: row.date || row.timestamp || '',
            positive: parseInt(row.positive || row.pos || '0'),
            negative: parseInt(row.negative || row.neg || '0'),
            neutral: parseInt(row.neutral || row.netral || '0'),
          }));
          
          console.log('✅ Parsed trend data:', trendData);
          console.log('✅ Total parsed:', trendData.length);
          resolve(trendData);
        } catch (error) {
          console.error('❌ Error parsing trend CSV:', error);
          reject(error);
        }
      },
      error: (error) => {
        console.error('❌ Papa Parse error:', error);
        reject(error);
      },
    });
  });
};

export const parseKeywordsCSV = (file: File): Promise<CSVKeyword[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          console.log('📊 Keywords CSV Parsing Results:', results);
          console.log('📊 Total rows:', results.data.length);
          
          const keywords = results.data.map((row: any) => ({
            text: row.keyword || row.text || row.word || '',
            value: parseInt(row.count || row.frequency || row.value || '1'),
            sentiment: row.sentiment ? (row.sentiment.toLowerCase() as 'positive' | 'negative' | 'neutral') : undefined,
          }));
          
          console.log('✅ Parsed keywords:', keywords);
          console.log('✅ Total parsed:', keywords.length);
          resolve(keywords);
        } catch (error) {
          console.error('❌ Error parsing keywords CSV:', error);
          reject(error);
        }
      },
      error: (error) => {
        console.error('❌ Papa Parse error:', error);
        reject(error);
      },
    });
  });
};

export const exportToCSV = (data: any[], filename: string) => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};