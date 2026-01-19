import { Upload } from 'lucide-react';

interface CSVUploadButtonProps {
  onClick: () => void;
}

export function CSVUploadButton({ onClick }: CSVUploadButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-5 py-2.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-xl border border-blue-400/30 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
    >
      <Upload className="w-4 h-4" />
      <span className="text-sm font-medium">Upload CSV</span>
    </button>
  );
}
