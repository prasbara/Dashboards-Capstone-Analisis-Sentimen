import { useMemo } from 'react';
import { motion } from 'motion/react';
import { CSVKeyword } from '../utils/csvParser';
import { Hash, Upload, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KeywordData {
  text: string;
  value: number;
  sentiment: string;
}

interface KeywordCloudProps {
  csvKeywords?: CSVKeyword[] | null;
}

export function KeywordCloud({ csvKeywords }: KeywordCloudProps) {
  // Use CSV data only
  const keywords: KeywordData[] = useMemo(() => {
    if (csvKeywords && csvKeywords.length > 0) {
      console.log('📊 Using CSV Keywords Data:', csvKeywords.length, 'keywords');
      return csvKeywords.map(item => ({
        text: item.text,
        value: item.value,
        sentiment: item.sentiment || 'neutral'
      }));
    }
    return [];
  }, [csvKeywords]);

  const hasData = csvKeywords && csvKeywords.length > 0;

  // Sort by value and take top 9 keywords for 3x3 grid
  const topKeywords = [...keywords].sort((a, b) => b.value - a.value).slice(0, 9);
  
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return '#10b981';
      case 'negative':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return TrendingUp;
      case 'negative':
        return TrendingDown;
      default:
        return Minus;
    }
  };

  const getMaxValue = () => {
    if (topKeywords.length === 0) return 0;
    return Math.max(...topKeywords.map(k => k.value));
  };

  const maxValue = getMaxValue();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="relative"
    >
      {/* White card */}
      <div className="relative bg-white border border-gray-200 rounded-2xl p-6 shadow-lg h-full">
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-maroon-500/20 to-red-500/20 rounded-xl border border-gray-200">
                <Hash className="w-5 h-5 text-maroon-700" />
              </div>
              <h2 className="text-gray-900 text-xl">Kata Kunci Populer</h2>
            </div>
            {hasData && (
              <span className="text-sm text-gray-500">Top {topKeywords.length} kata kunci</span>
            )}
          </div>

          {/* Keyword cards or Empty State */}
          {!hasData ? (
            <div className="flex flex-col items-center justify-center text-center h-96">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Upload className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-gray-700 text-lg mb-2">Belum Ada Data Keywords</h3>
              <p className="text-gray-500 text-sm">Upload file CSV Keywords untuk melihat kata kunci populer</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topKeywords.map((keyword, index) => {
                const Icon = getSentimentIcon(keyword.sentiment);
                const percentage = maxValue > 0 ? (keyword.value / maxValue) * 100 : 0;
                const color = getSentimentColor(keyword.sentiment);
                
                return (
                  <motion.div
                    key={`${keyword.text}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                    className="relative overflow-hidden border-2 rounded-xl p-4 transition-all duration-200 hover:shadow-lg group"
                    style={{ borderColor: color }}
                  >
                    {/* Background gradient */}
                    <div 
                      className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
                      style={{ backgroundColor: color }}
                    />
                    
                    <div className="relative z-10">
                      {/* Top: Rank badge and Icon */}
                      <div className="flex items-center justify-between mb-3">
                        <div 
                          className="px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ backgroundColor: color }}
                        >
                          #{index + 1}
                        </div>
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${color}20` }}
                        >
                          <Icon className="w-4 h-4" style={{ color }} />
                        </div>
                      </div>

                      {/* Middle: Keyword text */}
                      <div className="mb-3">
                        <h3 className="font-bold text-gray-900 text-lg mb-1 truncate" title={keyword.text}>
                          {keyword.text}
                        </h3>
                        <p className="text-xs text-gray-500 capitalize">{keyword.sentiment}</p>
                      </div>

                      {/* Bottom: Progress bar and count */}
                      <div className="space-y-2">
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.8, delay: 0.8 + index * 0.05 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">Mentions</span>
                          <span className="text-xl font-bold text-gray-900">{keyword.value}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}