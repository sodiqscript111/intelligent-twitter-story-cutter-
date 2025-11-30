import React, { useState, useRef } from 'react';
import { BookOpen, Upload, X } from 'lucide-react';

interface InputSectionProps {
  onProcess: (text: string) => void;
  isProcessing: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onProcess, isProcessing }) => {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleProcessClick = () => {
    if (text.trim()) {
      onProcess(text);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setText(content);
    };
    reader.readAsText(file);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2 text-slate-700">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-semibold">Input Story</h2>
          </div>
          
          <div className="flex items-center space-x-3">
             <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded-md text-slate-500">
               {text.trim() === '' ? 0 : wordCount} words
             </span>
             {text && (
                <button 
                  onClick={() => setText('')}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                  title="Clear text"
                >
                  <X className="w-4 h-4" />
                </button>
             )}
          </div>
        </div>

        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Paste your story chapter here, or upload a text file..."
          className="w-full h-64 md:h-96 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none font-serif text-slate-700 leading-relaxed text-lg placeholder:font-sans placeholder:text-slate-400 outline-none"
          disabled={isProcessing}
        />

        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div>
            <input 
              type="file" 
              accept=".txt,.md" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleFileUpload}
            />
            <button
              onClick={triggerFileUpload}
              disabled={isProcessing}
              className="flex items-center space-x-2 text-sm text-slate-600 hover:text-indigo-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Text File</span>
            </button>
          </div>

          <button
            onClick={handleProcessClick}
            disabled={!text.trim() || isProcessing}
            className={`
              px-8 py-3 rounded-xl font-semibold text-white shadow-lg shadow-indigo-200
              transition-all duration-200 flex items-center space-x-2
              ${!text.trim() || isProcessing 
                ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105 active:scale-95'
              }
            `}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing & Cutting...</span>
              </>
            ) : (
              <span>Slice Story</span>
            )}
          </button>
        </div>
      </div>
      
      <div className="text-center text-slate-400 text-sm">
        <p>AI will analyze narrative flow and cut at ~280 words.</p>
      </div>

    </div>
  );
};

export default InputSection;