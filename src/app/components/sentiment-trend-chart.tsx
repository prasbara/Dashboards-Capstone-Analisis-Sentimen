import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CSVTrendData } from '../utils/csvParser';
import { Calendar, TrendingUp, Upload } from 'lucide-react';

type PeriodType = 'daily' | 'weekly' | 'monthly';

interface SentimentTrendData {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

interface SentimentTrendChartProps {
  csvTrendData?: CSVTrendData[] | null;
}

export function SentimentTrendChart({ csvTrendData }: SentimentTrendChartProps) {
  const [period, setPeriod] = useState<PeriodType>('daily');
  
  // Use CSV data only
  const trendData: SentimentTrendData[] = useMemo(() => {
    if (csvTrendData && csvTrendData.length > 0) {
      console.log('📊 Using CSV Trend Data:', csvTrendData.length, 'items');
      return csvTrendData.map(item => ({
        date: item.date,
        positive: item.positive,
        negative: item.negative,
        neutral: item.neutral
      }));
    }
    return [];
  }, [csvTrendData]);

  const hasData = csvTrendData && csvTrendData.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="relative"
    >
      {/* White card */}
      <div className="relative bg-white border border-gray-200 rounded-2xl p-6 shadow-lg h-full">
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-maroon-500/20 to-red-500/20 rounded-xl border border-gray-200">
                <TrendingUp className="w-5 h-5 text-maroon-700" />
              </div>
              <h2 className="text-gray-900 text-xl">Tren Sentimen</h2>
            </div>
            <div className="flex gap-2">
              {(['daily', 'weekly', 'monthly'] as PeriodType[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    period === p
                      ? 'bg-maroon-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Chart or Empty State */}
          {!hasData ? (
            <div className="flex flex-col items-center justify-center text-center h-96">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Upload className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-gray-700 text-lg mb-2">Belum Ada Data Tren</h3>
              <p className="text-gray-500 text-sm">Upload file CSV Tren untuk melihat grafik sentimen</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                <YAxis 
                  stroke="#6b7280"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  labelStyle={{ color: '#1f2937', fontWeight: 600 }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="line"
                />
                <Line 
                  type="monotone" 
                  dataKey="positive" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Positif"
                />
                <Line 
                  type="monotone" 
                  dataKey="negative" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  dot={{ fill: '#ef4444', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Negatif"
                />
                <Line 
                  type="monotone" 
                  dataKey="neutral" 
                  stroke="#6b7280" 
                  strokeWidth={3}
                  dot={{ fill: '#6b7280', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Netral"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </motion.div>
  );
}
