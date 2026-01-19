import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, MessageSquare } from 'lucide-react';
import { CSVComment } from '../utils/csvParser';
import { useMemo } from 'react';

interface StatsCardsProps {
  csvComments?: CSVComment[] | null;
}

export function StatsCards({ csvComments }: StatsCardsProps) {
  // Calculate distribution from CSV data only
  const distribution = useMemo(() => {
    if (csvComments && csvComments.length > 0) {
      console.log('📊 Using CSV Data for Stats:', csvComments.length, 'comments');
      const positive = csvComments.filter(c => c.sentiment === 'positive').length;
      const negative = csvComments.filter(c => c.sentiment === 'negative').length;
      const neutral = csvComments.filter(c => c.sentiment === 'neutral').length;
      return { positive, negative, neutral };
    }
    return { positive: 0, negative: 0, neutral: 0 };
  }, [csvComments]);

  const total = csvComments?.length || 0;
  
  const stats = [
    {
      title: 'Total Komentar',
      value: total,
      icon: <MessageSquare className="w-6 h-6 text-gray-700" />,
      color: 'from-gray-500/30 to-slate-500/30',
      delay: 0.1
    },
    {
      title: 'Sentimen Positif',
      value: distribution.positive,
      icon: <TrendingUp className="w-6 h-6 text-maroon-700" />,
      color: 'from-maroon-500/30 to-red-500/30',
      delay: 0.2,
      percentage: total > 0 ? Math.round((distribution.positive / total) * 100) : 0
    },
    {
      title: 'Sentimen Negatif',
      value: distribution.negative,
      icon: <TrendingDown className="w-6 h-6 text-red-700" />,
      color: 'from-red-500/30 to-rose-500/30',
      delay: 0.3,
      percentage: total > 0 ? Math.round((distribution.negative / total) * 100) : 0
    },
    {
      title: 'Sentimen Netral',
      value: distribution.neutral,
      icon: <Minus className="w-6 h-6 text-gray-700" />,
      color: 'from-gray-500/30 to-slate-500/30',
      delay: 0.4,
      percentage: total > 0 ? Math.round((distribution.neutral / total) * 100) : 0
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  delay: number;
  percentage?: number;
}

function StatCard({ title, value, icon, color, delay, percentage }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="relative group"
    >
      {/* White card with subtle shadow */}
      <div className="relative bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
        {/* Gradient overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${color} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 bg-gradient-to-br ${color} rounded-xl border border-gray-100`}>
              {icon}
            </div>
            {percentage !== undefined && (
              <span className="text-gray-500 text-sm font-medium">
                {percentage}%
              </span>
            )}
          </div>
          
          <div className="text-3xl text-gray-900 mb-1">
            {value.toLocaleString()}
          </div>
          <div className="text-gray-600 text-sm">
            {title}
          </div>
        </div>
      </div>
    </motion.div>
  );
}