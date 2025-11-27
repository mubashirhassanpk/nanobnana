import React, { useState, KeyboardEvent } from 'react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isProcessing: boolean;
  hasResult: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isProcessing, hasResult }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = () => {
    if (!prompt.trim() || isProcessing) return;
    onGenerate(prompt.trim());
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={`
      w-full sticky bottom-6 z-40 transition-all duration-500 transform
      ${isProcessing ? 'opacity-80' : 'opacity-100'}
    `}>
      <div className="relative max-w-3xl mx-auto">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-2 flex items-center shadow-2xl">
          <div className="pl-4 pr-2">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
             </svg>
          </div>
          
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe how to change the image (e.g., 'Make it look like a sketch')"
            disabled={isProcessing}
            className="flex-grow bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 py-3 text-lg"
            autoFocus
          />

          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || isProcessing}
            className={`
              ml-2 px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all
              ${!prompt.trim() || isProcessing
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 active:scale-95'}
            `}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <span>Generate</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Helper text */}
      <div className="text-center mt-3 opacity-0 animate-fadeIn" style={{ animationDelay: '0.5s', opacity: 1 }}>
         <p className="text-xs text-slate-500">
           Try: "Add a sunset", "Make it cyberpunk style", or "Remove background objects"
         </p>
      </div>
    </div>
  );
};