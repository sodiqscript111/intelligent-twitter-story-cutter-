import React, { useState } from 'react';
import { Copy, Check, Scissors } from 'lucide-react';
import { Segment } from '../types';

interface ResultCardProps {
  segment: Segment;
  index: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ segment, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(segment.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full group">
      
      {/* Header */}
      <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-md">
            #{index + 1}
          </div>
          <span className="text-slate-400 text-xs font-medium">
             {segment.wordCount} words
          </span>
        </div>
        {segment.wordCount > 280 && (
          <span className="text-amber-500 text-xs font-bold" title="Slightly over limit">
            Over Limit
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-grow">
        <p className="font-serif text-slate-800 leading-relaxed whitespace-pre-line text-lg">
          {segment.content}
        </p>
      </div>

      {/* Footer / Reasoning */}
      <div className="px-5 py-3 bg-white border-t border-slate-100 flex items-center justify-between">
         <div className="flex items-center text-xs text-slate-400 italic max-w-[70%]">
            {segment.reasoning && (
                <>
                    <Scissors className="w-3 h-3 mr-1 inline opacity-50" />
                    <span className="truncate">{segment.reasoning}</span>
                </>
            )}
         </div>

         <button
            onClick={handleCopy}
            className={`
              flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
              ${copied 
                ? 'bg-green-100 text-green-700' 
                : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
              }
            `}
         >
           {copied ? (
             <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
             </>
           ) : (
             <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
             </>
           )}
         </button>
      </div>
    </div>
  );
};

export default ResultCard;