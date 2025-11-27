import React, { useRef, useState } from 'react';
import { validateImageFile } from '../utils/imageUtils';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    setError(null);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setError(null);
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (validateImageFile(file)) {
      onImageSelect(file);
    } else {
      setError("Please select a valid image (JPEG, PNG, WEBP).");
    }
  };

  return (
    <div className="w-full">
      <div 
        className={`
          relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300
          flex flex-col items-center justify-center min-h-[300px]
          ${isDragging 
            ? 'border-indigo-500 bg-indigo-500/10' 
            : 'border-slate-700 hover:border-slate-500 bg-slate-800/30 hover:bg-slate-800/50'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/png, image/jpeg, image/webp" 
          className="hidden" 
        />
        
        <div className="bg-slate-800 p-4 rounded-full mb-4 shadow-xl border border-slate-700">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        </div>

        <h3 className="text-xl font-semibold text-slate-200 mb-2">
          Drop your image here
        </h3>
        <p className="text-slate-500 text-sm max-w-xs mx-auto">
          Or click to browse from your device. Supports JPG, PNG, WEBP.
        </p>

        {error && (
          <p className="mt-4 text-red-400 text-sm font-medium animate-pulse">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};