import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { ResultViewer } from './components/ResultViewer';
import { processImageEdit } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';
import { EditorState, GeneratedImageResult } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<EditorState>({
    originalImage: null,
    generatedResult: null,
    isProcessing: false,
    error: null,
  });

  const handleImageSelect = useCallback(async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setState(prev => ({
        ...prev,
        originalImage: {
          file,
          previewUrl: base64, // For display
          base64Data: base64.split(',')[1], // Remove data URL prefix for API
          mimeType: file.type,
        },
        generatedResult: null,
        error: null,
      }));
    } catch (err) {
      console.error("Error processing file:", err);
      setState(prev => ({ ...prev, error: "Failed to load image." }));
    }
  }, []);

  const handleGenerate = useCallback(async (prompt: string) => {
    if (!state.originalImage) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));

    try {
      const result = await processImageEdit(
        state.originalImage.base64Data,
        state.originalImage.mimeType,
        prompt
      );

      setState(prev => ({
        ...prev,
        isProcessing: false,
        generatedResult: result,
      }));
    } catch (err: any) {
      console.error("Generation error:", err);
      setState(prev => ({
        ...prev,
        isProcessing: false,
        error: err.message || "An unexpected error occurred during generation.",
      }));
    }
  }, [state.originalImage]);

  const handleReset = useCallback(() => {
    setState({
      originalImage: null,
      generatedResult: null,
      isProcessing: false,
      error: null,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 selection:bg-indigo-500 selection:text-white">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center gap-8 max-w-6xl">
        
        {/* Error Notification */}
        {state.error && (
          <div className="w-full bg-red-500/10 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg flex items-center gap-2 animate-fadeIn">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{state.error}</span>
            <button 
              onClick={() => setState(s => ({ ...s, error: null }))}
              className="ml-auto hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}

        {/* Main Interface */}
        {!state.originalImage ? (
          <div className="w-full max-w-2xl mt-10">
             <div className="text-center mb-8">
               <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                 Reimagine Your Photos
               </h2>
               <p className="text-slate-400 text-lg">
                 Upload an image and use natural language to edit, transform, or enhance it using the power of Gemini 2.5.
               </p>
             </div>
            <ImageUploader onImageSelect={handleImageSelect} />
          </div>
        ) : (
          <div className="w-full flex flex-col gap-6 animate-fadeIn">
            
            <div className="flex justify-between items-center mb-2">
               <button 
                 onClick={handleReset}
                 className="text-slate-400 hover:text-white flex items-center gap-2 text-sm transition-colors"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                 </svg>
                 Upload New Image
               </button>
               {state.generatedResult && !state.isProcessing && (
                  <span className="text-emerald-400 text-sm font-medium flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Generation Complete
                  </span>
               )}
            </div>

            <ResultViewer 
              originalUrl={state.originalImage.previewUrl} 
              resultUrl={state.generatedResult?.previewUrl}
              isLoading={state.isProcessing}
              resultText={state.generatedResult?.text}
            />

            <PromptInput 
              onGenerate={handleGenerate} 
              isProcessing={state.isProcessing}
              hasResult={!!state.generatedResult}
            />
          </div>
        )}
      </main>

      <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-800/50">
        <p>Powered by Google Gemini 2.5 Flash Image ("Nano Banana")</p>
      </footer>
    </div>
  );
};

export default App;