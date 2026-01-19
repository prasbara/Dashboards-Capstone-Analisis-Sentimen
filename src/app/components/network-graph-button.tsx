import { Network } from 'lucide-react';

interface NetworkGraphButtonProps {
  onClick: () => void;
}

export function NetworkGraphButton({ onClick }: NetworkGraphButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
    >
      <Network className="w-4 h-4" />
      <span className="text-sm font-medium">Network Graph</span>
    </button>
  );
}
