import { useState, useRef } from 'react';
import { Upload, FileText, Check } from 'lucide-react';

interface CSVUploaderProps {
  onFileUpload: (file: File) => void;
  title: string;
  description: string;
  exampleFile?: string;
}

export function CSVUploader({ onFileUpload, title, description, exampleFile }: CSVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].name.endsWith('.csv')) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    onFileUpload(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col">
      <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>
      <p className="text-white/60 text-sm mb-3">{description}</p>
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-xl p-6 
          transition-all duration-300 cursor-pointer
          ${isDragging 
            ? 'border-blue-400 bg-blue-500/10' 
            : uploadedFile 
              ? 'border-green-400 bg-green-500/10' 
              : 'border-white/30 bg-white/5 hover:border-white/50 hover:bg-white/10'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <div className="flex flex-col items-center justify-center text-center">
          {uploadedFile ? (
            <>
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-3">
                <Check className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-white text-sm font-medium mb-1">{uploadedFile.name}</p>
              <p className="text-white/60 text-xs">Click to change file</p>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
                <Upload className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-white text-sm font-medium mb-1">Drop CSV here</p>
              <p className="text-white/60 text-xs">or click to browse</p>
            </>
          )}
        </div>
      </div>

      {exampleFile && (
        <a
          href={exampleFile}
          download
          className="flex items-center gap-2 mt-3 text-blue-400 hover:text-blue-300 text-sm transition-colors"
        >
          <FileText className="w-4 h-4" />
          <span>Download contoh file</span>
        </a>
      )}
    </div>
  );
}
