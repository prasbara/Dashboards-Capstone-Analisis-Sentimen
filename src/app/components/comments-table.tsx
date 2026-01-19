import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  ThumbsUp, 
  ThumbsDown, 
  Minus,
  MessageSquare,
  Upload
} from 'lucide-react';
import { CSVComment } from '../utils/csvParser';
import { format } from 'date-fns';

interface Comment {
  id: string;
  username: string;
  comment: string;
  timestamp: string;
  sentiment: string;
  confidence: number;
  likes: number;
}

type SortField = 'timestamp' | 'confidence' | 'likes';
type SortDirection = 'asc' | 'desc';

interface CommentsTableProps {
  csvData?: CSVComment[] | null;
}

export function CommentsTable({ csvData }: CommentsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const itemsPerPage = 10;

  // Convert CSV data to Comment format - only use CSV data
  const comments: Comment[] = useMemo(() => {
    if (csvData && csvData.length > 0) {
      console.log('📊 Using CSV Comments Data:', csvData.length, 'comments');
      return csvData.map(item => ({
        id: item.id,
        username: item.username,
        comment: item.comment,
        timestamp: item.timestamp,
        sentiment: item.sentiment,
        confidence: item.confidence,
        likes: 0 // CSV doesn't have likes, default to 0
      }));
    }
    return [];
  }, [csvData]);

  const hasData = csvData && csvData.length > 0;

  // Filter and sort comments
  const filteredComments = useMemo(() => {
    let filtered = comments.filter((comment) => {
      const matchesSearch = 
        comment.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comment.username.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSentiment = 
        sentimentFilter === 'all' || comment.sentiment === sentimentFilter;
      
      return matchesSearch && matchesSentiment;
    });

    // Sort
    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === 'timestamp') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [comments, searchTerm, sentimentFilter, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredComments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentComments = filteredComments.slice(startIndex, endIndex);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return '#10B981';
      case 'negative':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getRowBg = (index: number) => {
    return index % 2 === 0 ? 'bg-white' : 'bg-gray-50';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="relative mb-8"
    >
      {/* White card with shadow-1 */}
      <div className="relative bg-white rounded-2xl p-6 shadow-sm">
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-maroon-50 rounded-xl">
              <MessageSquare className="w-5 h-5 text-maroon-600" />
            </div>
            <h2 className="text-gray-900 text-xl font-medium">Tabel Komentar & Prediksi</h2>
          </div>

          {/* Filters and search */}
          {!hasData ? (
            <div className="py-16 flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Upload className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-gray-700 text-lg mb-2">Belum Ada Data Komentar</h3>
              <p className="text-gray-500 text-sm">Upload file CSV Komentar untuk melihat tabel komentar dan prediksi sentimen</p>
            </div>
          ) : (
            <>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* Search bar - rounded 8px */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari komentar atau username..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] transition-all shadow-sm"
                  />
                </div>

                {/* Sentiment filter - pill shaped */}
                <div className="flex gap-2">
                  {(['all', 'positive', 'negative', 'neutral'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => {
                        setSentimentFilter(filter);
                        setCurrentPage(1);
                      }}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 shadow-sm ${
                        sentimentFilter === filter
                          ? 'bg-[#1E40AF] text-white shadow-md scale-105'
                          : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {filter === 'positive' && <ThumbsUp className="w-3.5 h-3.5" />}
                      {filter === 'negative' && <ThumbsDown className="w-3.5 h-3.5" />}
                      {filter === 'neutral' && <Minus className="w-3.5 h-3.5" />}
                      {filter === 'all' && <Filter className="w-3.5 h-3.5" />}
                      <span className="text-xs">
                        {filter === 'all' ? 'Semua' : filter.charAt(0).toUpperCase() + filter.slice(1)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Table with sticky header */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                <div className="max-h-[600px] overflow-y-auto">
                  <table className="w-full">
                    <thead className="sticky top-0 bg-gray-100 z-10">
                      <tr>
                        <th className="text-left text-gray-700 text-sm font-medium py-3 px-4">Username</th>
                        <th className="text-left text-gray-700 text-sm font-medium py-3 px-4">Komentar</th>
                        <th className="text-left text-gray-700 text-sm font-medium py-3 px-4">Waktu</th>
                        <th className="text-left text-gray-700 text-sm font-medium py-3 px-4">Sentimen</th>
                        <th className="text-left text-gray-700 text-sm font-medium py-3 px-4">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentComments.map((comment, index) => (
                        <motion.tr
                          key={comment.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.03 }}
                          className={`${getRowBg(index)} hover:bg-[#1E40AF]/5 transition-colors border-l-4`}
                          style={{ borderLeftColor: getSentimentColor(comment.sentiment) }}
                        >
                          <td className="py-3 px-4">
                            <span className="text-gray-900 font-bold text-sm">@{comment.username}</span>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-gray-700 text-[13px] leading-relaxed line-clamp-2 max-w-md">
                              {comment.comment}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-600 text-xs">
                              {format(new Date(comment.timestamp), 'dd MMM yyyy')}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: getSentimentColor(comment.sentiment) }}
                              />
                              <span className="text-gray-900 text-xs font-medium capitalize">
                                {comment.sentiment}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-1.5 w-16">
                                <div
                                  className="bg-[#1E40AF] h-1.5 rounded-full transition-all duration-300"
                                  style={{ width: `${comment.confidence * 100}%` }}
                                />
                              </div>
                              <span className="text-gray-800 text-xs font-medium">
                                {(comment.confidence * 100).toFixed(0)}%
                              </span>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination with circular buttons */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-gray-600 text-sm">
                  Menampilkan {startIndex + 1}-{Math.min(endIndex, filteredComments.length)} dari {filteredComments.length} komentar
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A] hover:shadow-md'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  
                  <div className="flex gap-1">
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let page;
                      if (totalPages <= 5) {
                        page = i + 1;
                      } else if (currentPage <= 3) {
                        page = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        page = totalPages - 4 + i;
                      } else {
                        page = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 shadow-sm ${
                            currentPage === page
                              ? 'bg-[#1E40AF] text-white shadow-md scale-110'
                              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${
                      currentPage === totalPages
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                        : 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A] hover:shadow-md'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
