import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { DashboardHeader } from './components/dashboard-header';
import { StatsCards } from './components/stats-cards';
import { SentimentTrendChart } from './components/sentiment-trend-chart';
import { SentimentDistributionChart } from './components/sentiment-distribution-chart';
import { KeywordCloud } from './components/keyword-cloud';
import { CommentsTable } from './components/comments-table';
import { CSVUploadModal } from './components/csv-upload-modal';
import { AIAnalysisModal } from './components/ai-analysis-modal';
import { NetworkGraphPage } from './components/network-graph-page';
import { parseCommentsCSV, parseTrendCSV, parseKeywordsCSV, CSVComment, CSVTrendData, CSVKeyword } from './utils/csvParser';
// import cityscapeImage from 'figma:asset/589efbb9aab6a44fe9d7da834dc0d7fccef64683.png';
const cityscapeImage = ''; // Placeholder for Figma asset

type Page = 'dashboard' | 'network-graph';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [showCSVUploader, setShowCSVUploader] = useState(false);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [csvComments, setCsvComments] = useState<CSVComment[] | null>(null);
  const [csvTrendData, setCsvTrendData] = useState<CSVTrendData[] | null>(null);
  const [csvKeywords, setCsvKeywords] = useState<CSVKeyword[] | null>(null);

  const handleCommentsUpload = async (file: File) => {
    try {
      console.log('🚀 Uploading comments file:', file.name);
      const data = await parseCommentsCSV(file);
      setCsvComments(data);
      toast.success(`✅ ${data.length} komentar berhasil di-load dari CSV`, {
        description: `File: ${file.name}`,
        duration: 4000,
      });
      console.log('✅ Comments state updated:', data.length, 'items');
    } catch (error: any) {
      console.error('❌ Error uploading comments:', error);
      toast.error('Gagal membaca file komentar', {
        description: error.message,
        duration: 5000,
      });
    }
  };

  const handleTrendUpload = async (file: File) => {
    try {
      console.log('🚀 Uploading trend file:', file.name);
      const data = await parseTrendCSV(file);
      setCsvTrendData(data);
      toast.success(`✅ ${data.length} data tren berhasil di-load dari CSV`, {
        description: `File: ${file.name}`,
        duration: 4000,
      });
      console.log('✅ Trend state updated:', data.length, 'items');
    } catch (error: any) {
      console.error('❌ Error uploading trend:', error);
      toast.error('Gagal membaca file tren', {
        description: error.message,
        duration: 5000,
      });
    }
  };

  const handleKeywordsUpload = async (file: File) => {
    try {
      console.log('🚀 Uploading keywords file:', file.name);
      const data = await parseKeywordsCSV(file);
      setCsvKeywords(data);
      toast.success(`✅ ${data.length} keywords berhasil di-load dari CSV`, {
        description: `File: ${file.name}`,
        duration: 4000,
      });
      console.log('✅ Keywords state updated:', data.length, 'items');
    } catch (error: any) {
      console.error('❌ Error uploading keywords:', error);
      toast.error('Gagal membaca file keywords', {
        description: error.message,
        duration: 5000,
      });
    }
  };

  return (
    <>
      {/* Conditional Page Rendering */}
      {currentPage === 'network-graph' ? (
        <NetworkGraphPage onBackToDashboard={() => setCurrentPage('dashboard')} />
      ) : (
        <>
          {/* Background */}
          <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 relative overflow-hidden">
            {/* Cityscape Background */}
            <div 
              className="absolute inset-0 opacity-5 bg-center bg-cover bg-no-repeat"
              style={{
                backgroundImage: `url(${cityscapeImage})`,
                filter: 'grayscale(100%)',
              }}
            />

            {/* Content */}
            <div className="relative z-10">
              {/* Header */}
              <DashboardHeader 
                onUploadClick={() => setShowCSVUploader(true)}
                onAIAnalysisClick={() => setShowAIAnalysis(true)}
                onNetworkGraphClick={() => setCurrentPage('network-graph')}
                hasData={!!(csvComments || csvTrendData || csvKeywords)}
              />

              {/* Main Dashboard */}
              <main id="dashboard-content" className="container mx-auto px-4 py-8 space-y-8">
                {/* Stats Cards */}
                <StatsCards csvComments={csvComments} />

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <SentimentTrendChart csvTrendData={csvTrendData} />
                  <SentimentDistributionChart csvData={csvComments} />
                </div>

                {/* Keyword Cloud */}
                <KeywordCloud csvKeywords={csvKeywords} />

                {/* Comments Table */}
                <CommentsTable csvData={csvComments} />
              </main>
            </div>
          </div>
        </>
      )}

      {/* CSV Upload Modal */}
      <CSVUploadModal
        isOpen={showCSVUploader}
        onClose={() => setShowCSVUploader(false)}
        onCommentsUpload={handleCommentsUpload}
        onTrendUpload={handleTrendUpload}
        onKeywordsUpload={handleKeywordsUpload}
      />

      {/* AI Analysis Modal */}
      <AIAnalysisModal
        isOpen={showAIAnalysis}
        onClose={() => setShowAIAnalysis(false)}
        csvComments={csvComments}
        csvTrendData={csvTrendData}
        csvKeywords={csvKeywords}
      />

      {/* Toast Notifications */}
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            background: 'white',
            color: '#1f2937',
            border: '1px solid #e5e7eb',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          },
        }}
      />
    </>
  );
}