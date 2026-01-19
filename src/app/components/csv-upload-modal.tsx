import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CSVUploader } from './csv-uploader';

interface CSVUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCommentsUpload: (file: File) => void;
  onTrendUpload: (file: File) => void;
  onKeywordsUpload: (file: File) => void;
}

export function CSVUploadModal({ 
  isOpen, 
  onClose, 
  onCommentsUpload,
  onTrendUpload,
  onKeywordsUpload 
}: CSVUploadModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-transparent rounded-2xl pointer-events-none" />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-white text-2xl mb-2">Upload Data CSV</h2>
                      <p className="text-white/60 text-sm">
                        Upload file CSV untuk visualisasi data sentimen Instagram
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6 text-white" />
                    </button>
                  </div>

                  {/* Uploaders Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <CSVUploader
                      onFileUpload={onCommentsUpload}
                      title="Komentar"
                      description="Upload data komentar dengan prediksi sentimen"
                    />
                    
                    <CSVUploader
                      onFileUpload={onTrendUpload}
                      title="Tren Sentimen"
                      description="Upload data tren sentimen dari waktu ke waktu"
                    />
                    
                    <CSVUploader
                      onFileUpload={onKeywordsUpload}
                      title="Keywords"
                      description="Upload data keyword cloud dan frekuensi"
                    />
                  </div>

                  {/* Info */}
                  <div className="backdrop-blur-xl bg-cyan-500/10 border border-cyan-400/30 rounded-xl p-4">
                    <h3 className="text-cyan-300 text-sm mb-2">📝 Format CSV</h3>
                    <div className="text-white/70 text-xs space-y-1">
                      <p><strong>Komentar:</strong> id, username, comment, timestamp, sentiment, confidence</p>
                      <p><strong>Tren:</strong> date, positive, negative, neutral</p>
                      <p><strong>Keywords:</strong> keyword, count, sentiment</p>
                      <p className="mt-2 text-cyan-300">
                        Lihat <code className="bg-black/30 px-1 py-0.5 rounded">/CSV_FORMAT_GUIDE.md</code> untuk detail lengkap
                      </p>
                    </div>
                  </div>

                  {/* Example Files */}
                  <div className="mt-4 text-center">
                    <p className="text-white/60 text-sm mb-2">Contoh file CSV tersedia di:</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      <code className="bg-black/30 px-3 py-1 rounded text-cyan-300 text-xs">/public/examples/comments.csv</code>
                      <code className="bg-black/30 px-3 py-1 rounded text-cyan-300 text-xs">/public/examples/trend.csv</code>
                      <code className="bg-black/30 px-3 py-1 rounded text-cyan-300 text-xs">/public/examples/keywords.csv</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
