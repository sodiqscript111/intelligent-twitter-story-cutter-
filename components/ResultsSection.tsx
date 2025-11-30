import React from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { Segment } from '../types';
import ResultCard from './ResultCard';

interface ResultsSectionProps {
  segments: Segment[];
  onBack: () => void;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ segments, onBack }) => {
  
  const handleExport = () => {
    const fullText = segments.map((s, i) => `--- SEGMENT ${i + 1} (${s.wordCount} words) ---\n\n${s.content}\n`).join('\n');
    const blob = new Blob([fullText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'story-slices.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 pb-20">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <button 
          onClick={onBack}
          className="group flex items-center space-x-2 text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <div className="p-2 bg-white rounded-full border border-slate-200 shadow-sm group-hover:border-indigo-200 group-hover:bg-indigo-50">
             <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-medium">Slice Another Story</span>
        </button>

        <div className="flex items-center space-x-4">
             <div className="text-right">
                <h2 className="text-2xl font-bold text-slate-900">{segments.length} Segments Created</h2>
                <p className="text-sm text-slate-500">Ready for publishing</p>
             </div>
             <button 
                onClick={handleExport}
                className="p-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl shadow-sm transition-all hover:border-indigo-300 hover:text-indigo-600"
                title="Download all as Text File"
             >
                <Download className="w-5 h-5" />
             </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {segments.map((segment, index) => (
          <ResultCard key={segment.id} segment={segment} index={index} />
        ))}
      </div>

    </div>
  );
};

export default ResultsSection;