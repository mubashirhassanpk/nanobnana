import React from 'react';

interface ResultViewerProps {
  originalUrl: string;
  resultUrl?: string;
  resultText?: string;
  isLoading: boolean;
}

export const ResultViewer: React.FC<ResultViewerProps> = ({ originalUrl, resultUrl, resultText, isLoading }) => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
      
      {/* Original Image Card */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Original</h3>
        </div>
        <div className="relative group rounded-2xl overflow-hidden border border-slate-700 bg-slate-800/50 aspect-square flex items-center justify-center">
          <img 
            src={originalUrl} 
            alt="Original" 
            className="max-h-full max-w-full object-contain"
          />
        </div>
      </div>

      {/* Generated Result Card */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">
            {isLoading ? 'Processing...' : 'Result'}
          </h3>
          {resultUrl && (
            <a 
              href={resultUrl} 
              download="nano-edit-result.png"
              className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </a>
          )}
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-800/50 aspect-square flex items-center justify-center">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm z-10">
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-700 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-indigo-400 font-medium animate-pulse">Thinking...</p>
              <p className="text-slate-500 text-xs mt-2">Gemini is editing your image</p>
            </div>
          ) : resultUrl ? (
            <img 
              src={resultUrl} 
              alt="Generated" 
              className="max-h-full max-w-full object-contain animate-fadeIn"
            />
          ) : resultText ? (
             <div className="p-6 text-center">
                <p className="text-slate-300 italic">"{resultText}"</p>
                <p className="text-slate-500 text-sm mt-4">The model replied with text instead of an image.</p>
             </div>
          ) : (
            <div className="text-center text-slate-500 p-8 border-2 border-dashed border-slate-700/50 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <p>Enter a prompt below to see the result</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};