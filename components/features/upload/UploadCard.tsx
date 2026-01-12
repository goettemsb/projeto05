import React, { useState } from 'react';
import { Upload } from 'lucide-react';

interface UploadCardProps {
  onFileUpload: (file: File) => void;
}

const UploadCard: React.FC<UploadCardProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    
    if (selectedFile.type !== 'application/pdf') {
      alert('⚠️ Por favor, selecione um arquivo PDF válido');
      return;
    }
    
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert('⚠️ Arquivo muito grande. Tamanho máximo: 10MB');
      return;
    }
    
    onFileUpload(selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    
    if (droppedFile?.type === 'application/pdf') {
      onFileUpload(droppedFile);
    } else {
      alert('⚠️ Por favor, solte um arquivo PDF');
    }
  };

  return (
    <div 
      className={`bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transition-all ${
        isDragging ? 'ring-4 ring-blue-300 scale-105' : ''
      }`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <Upload className={`w-12 h-12 ${isDragging ? 'animate-bounce' : ''}`} />
        <div>
          <h3 className="font-semibold text-lg">Upload PDF</h3>
          <p className="text-blue-100 text-sm mt-1">
            {isDragging ? 'Solte o arquivo aqui!' : 'Arraste ou clique'}
          </p>
        </div>
        <label className="cursor-pointer bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors w-full">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          Selecionar Arquivo
        </label>
      </div>
    </div>
  );
};

export default UploadCard;