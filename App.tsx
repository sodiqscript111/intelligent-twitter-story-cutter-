import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import { splitStory } from './services/geminiService';
import { Segment, ViewMode, ProcessingState } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Input);
  const [segments, setSegments] = useState<Segment[]>([]);
  const [processingState, setProcessingState] = useState<ProcessingState>({
    isProcessing: false,
    error: null,
    progress: 0
  });

  const handleProcess = async (text: string) => {
    setProcessingState({ isProcessing: true, error: null, progress: 10 });
    
    try {
      // Simulate a bit of progress for UX if the API is instant
      const progressInterval = setInterval(() => {
         setProcessingState(prev => ({ 
             ...prev, 
             progress: Math.min(prev.progress + 5, 90) 
         }));
      }, 300);

      const results = await splitStory(text);
      
      clearInterval(progressInterval);
      setSegments(results);
      setProcessingState({ isProcessing: false, error: null, progress: 100 });
      setViewMode(ViewMode.Results);
    } catch (err: any) {
      setProcessingState({ 
        isProcessing: false, 
        error: err.message || "Something went wrong processing your story.",
        progress: 0 
      });
    }
  };

  const handleBack = () => {
    setViewMode(ViewMode.Input);
    setSegments([]);
    setProcessingState({ isProcessing: false, error: null, progress: 0 });
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      {/* Decorative background element */}
      <div className="fixed inset-0 bg-gradient-to-b from-indigo-50/50 to-slate-50/0 pointer-events-none z-0" />

      <div className="relative z-10">
        
        {/* Header */}
        <header className="w-full py-6 px-4 md:px-8 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={handleBack}>
              <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">StorySlicer</h1>
                <p className="text-xs text-slate-500 font-medium hidden sm:block">Intelligent 280-Word Segmentation</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 md:py-12">
          
          {processingState.error && (
            <div className="max-w-4xl mx-auto mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm animate-in slide-in-from-top-2">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-red-700 font-medium">
                    {processingState.error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {viewMode === ViewMode.Input ? (
            <InputSection 
              onProcess={handleProcess} 
              isProcessing={processingState.isProcessing} 
            />
          ) : (
            <ResultsSection 
              segments={segments} 
              onBack={handleBack} 
            />
          )}

        </main>
        
        {/* Footer */}
        <footer className="w-full py-8 text-center text-slate-400 text-sm">
           <p>© {new Date().getFullYear()} StorySlicer. Powered by Gemini 2.5.</p>
        </footer>

      </div>
    </div>
  );
};

export default App;