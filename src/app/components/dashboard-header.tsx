import { Instagram, TrendingUp, Calendar, Database } from 'lucide-react';
import { motion } from 'motion/react';
import { RefreshButton } from './refresh-button';
import { ExportButton } from './export-button';
import { NetworkGraphButton } from './network-graph-button';
import { CSVUploadButton } from './csv-upload-button';
import { AIAnalysisButton } from './ai-analysis-button';
// import tuguMudaImage from 'figma:asset/02fa6a16f8d3ff279d947724d4b0914c0673f794.png';
const tuguMudaImage = ''; // Placeholder for Figma asset

interface DashboardHeaderProps {
  onUploadClick: () => void;
  onAIAnalysisClick: () => void;
  onNetworkGraphClick: () => void;
  hasData: boolean;
}

export function DashboardHeader({ onUploadClick, onAIAnalysisClick, onNetworkGraphClick, hasData }: DashboardHeaderProps) {
  // Get current date
  const currentDate = new Date().toLocaleDateString('id-ID', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative mb-8"
    >
      {/* Hero section with Tugu Muda background */}
      <div className="relative rounded-3xl p-12 shadow-2xl overflow-hidden">
        {/* Background Image Layer - Tugu Muda */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${tuguMudaImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        
        {/* Maroon Gradient Overlay - Semi-transparent */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(to bottom right, rgba(127, 29, 29, 0.85), rgba(153, 27, 27, 0.80), rgba(127, 29, 29, 0.85))'
          }}
        />
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-800/20 rounded-full blur-3xl z-0" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-800/20 rounded-full blur-3xl z-0" />
        
        {/* Content */}
        <div className="relative z-10">
          {/* CSV Data Badge - positioned absolutely for centered layout */}
          {hasData && (
            <div className="absolute top-0 right-0 flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-400/30 rounded-xl backdrop-blur-sm">
              <Database className="w-4 h-4 text-green-300" />
              <span className="text-green-300 text-sm font-medium">CSV Data Active</span>
            </div>
          )}
          
          <div className="text-center max-w-4xl mx-auto">
            {/* Instagram Icon - centered */}
            <div className="inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-6">
              <Instagram className="w-8 h-8 text-white" />
            </div>
            
            {/* Hero Title - Montserrat ExtraBold 42px */}
            <h1 
              className="text-white mb-4"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 800,
                fontSize: '42px',
                letterSpacing: '-0.02em',
                lineHeight: '1.2'
              }}
            >
              Unveil Public Voices, Drive Better Decisions
            </h1>
            
            {/* Description - centered */}
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Dashboard Analisis Sentimen Instagram @pemkotsemarang - Monitor sentimen komentar untuk meningkatkan engagement dan kepuasan masyarakat
            </p>
            
            {/* Action Buttons - centered */}
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                <TrendingUp className="w-4 h-4 text-white/80" />
                <span className="text-white/90 text-sm">Live Analytics</span>
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                <Calendar className="w-4 h-4 text-white/80" />
                <span className="text-white/90 text-sm">Updated: {currentDate}</span>
              </div>
              <RefreshButton />
              <ExportButton />
              <NetworkGraphButton onClick={onNetworkGraphClick} />
              <CSVUploadButton onClick={onUploadClick} />
              <AIAnalysisButton onClick={onAIAnalysisClick} disabled={!hasData} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}