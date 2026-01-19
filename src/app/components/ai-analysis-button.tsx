import { Sparkles } from 'lucide-react';

interface AIAnalysisButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function AIAnalysisButton({ onClick, disabled = false }: AIAnalysisButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all duration-300 backdrop-blur-sm ${
        disabled 
          ? 'bg-gray-500/10 text-gray-500 border-gray-500/20 cursor-not-allowed opacity-50' 
          : 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border-purple-400/30 hover:scale-105'
      }`}
    >
      <Sparkles className="w-4 h-4" />
      <span className="text-sm font-medium">AI Analysis</span>
    </button>
  );
}
