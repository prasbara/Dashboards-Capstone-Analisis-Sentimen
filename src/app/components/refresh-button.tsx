import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

export function RefreshButton() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    window.location.reload();
  };

  return (
    <button
      onClick={handleRefresh}
      disabled={isRefreshing}
      className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-all duration-300 hover:scale-105 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <RotateCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
      <span className="text-sm font-medium">Refresh</span>
    </button>
  );
}