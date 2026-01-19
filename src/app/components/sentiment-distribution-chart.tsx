import { useMemo } from 'react';
import { motion } from 'motion/react';
import { CSVComment } from '../utils/csvParser';
import { ThumbsUp, ThumbsDown, Minus, Upload, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface SentimentDistributionChartProps {
  csvData?: CSVComment[] | null;
}

export function SentimentDistributionChart({ csvData }: SentimentDistributionChartProps) {
  // Calculate distribution from CSV data only
  const distribution = useMemo(() => {
    if (csvData && csvData.length > 0) {
      console.log('📊 Using CSV Data for Distribution Chart:', csvData.length, 'comments');
      const positive = csvData.filter(c => c.sentiment === 'positive').length;
      const negative = csvData.filter(c => c.sentiment === 'negative').length;
      const neutral = csvData.filter(c => c.sentiment === 'neutral').length;
      return { positive, negative, neutral };
    }
    return { positive: 0, negative: 0, neutral: 0 };
  }, [csvData]);

  const hasData = csvData && csvData.length > 0;

  const total = distribution.positive + distribution.negative + distribution.neutral;
  
  const getPercentage = (value: number) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(1);
  };

  const sentimentCards = [
    {
      label: 'Positif',
      value: distribution.positive,
      percentage: getPercentage(distribution.positive),
      color: '#10B981',
      bgGradient: 'from-green-500/10 to-green-500/5',
      Icon: ThumbsUp,
    },
    {
      label: 'Negatif',
      value: distribution.negative,
      percentage: getPercentage(distribution.negative),
      color: '#EF4444',
      bgGradient: 'from-red-500/10 to-red-500/5',
      Icon: ThumbsDown,
    },
    {
      label: 'Netral',
      value: distribution.neutral,
      percentage: getPercentage(distribution.neutral),
      color: '#6B7280',
      bgGradient: 'from-gray-500/10 to-gray-500/5',
      Icon: Minus,
    },
  ];

  // Data untuk pie chart
  const chartData = [
    {
      name: 'Positif',
      value: distribution.positive,
      percentage: getPercentage(distribution.positive),
      color: '#10B981',
    },
    {
      name: 'Negatif',
      value: distribution.negative,
      percentage: getPercentage(distribution.negative),
      color: '#EF4444',
    },
    {
      name: 'Netral',
      value: distribution.neutral,
      percentage: getPercentage(distribution.neutral),
      color: '#6B7280',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="relative"
    >
      {/* White card with shadow */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {!hasData ? (
          <div className="flex flex-col items-center justify-center text-center py-16">
            <div className="p-4 bg-gray-100 rounded-full mb-4">
              <Upload className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-gray-700 text-lg mb-2">Belum Ada Data</h3>
            <p className="text-gray-500 text-sm">Upload file CSV untuk melihat distribusi sentimen</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-maroon-50 rounded-xl">
                  <PieChartIcon className="w-5 h-5 text-maroon-600" />
                </div>
                <h2 className="text-gray-900 text-xl font-medium">Distribusi Sentimen</h2>
              </div>
              <span className="text-sm text-gray-500">{total} total komentar</span>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              {/* Pie Chart - diameter 240px */}
              <div className="relative mb-6" style={{ width: '240px', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => {
                        // Label persentase di dalam slice - putih bold
                        return (
                          <text
                            x={entry.x}
                            y={entry.y}
                            fill="white"
                            textAnchor="middle"
                            dominantBaseline="central"
                            style={{
                              fontSize: '12px',
                              fontWeight: 'bold',
                              fontFamily: 'Inter, sans-serif',
                            }}
                          >
                            {`${entry.percentage}%`}
                          </text>
                        );
                      }}
                      outerRadius={120}
                      dataKey="value"
                      stroke="#FFFFFF"
                      strokeWidth={3}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend horizontal di bawah */}
              <div className="flex flex-wrap items-center justify-center gap-6">
                {chartData.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2"
                  >
                    {/* Color indicator */}
                    <div
                      className="w-4 h-4 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    
                    {/* Label dan info */}
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900 font-medium text-sm">
                        {item.name}
                      </span>
                      <span className="text-gray-600 text-sm">
                        ({item.value})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}