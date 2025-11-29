
import React from 'react';
import { GrammarSubsection, Language } from '../types';
import { UI_TEXT } from '../constants';
import { Check, X, Share2, Sparkles, Bookmark } from 'lucide-react';

interface ShareCardProps {
  data: GrammarSubsection;
  onClose: () => void;
  lang: Language;
}

const ShareCard: React.FC<ShareCardProps> = ({ data, onClose, lang }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative max-w-sm w-full">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute -top-14 right-0 text-white/70 hover:text-white flex flex-col items-center transition-colors group"
        >
          <div className="p-3 bg-white/10 rounded-full group-hover:bg-white/20 backdrop-blur-md border border-white/10">
             <X size={20} />
          </div>
          <span className="text-[10px] font-medium mt-1">{UI_TEXT.close[lang]}</span>
        </button>

        {/* The Card (Instagram/RedBook Style) */}
        <div className="bg-gradient-to-br from-violet-600 via-fuchsia-500 to-indigo-600 p-1.5 rounded-[32px] shadow-2xl transform transition-all duration-300 hover:scale-[1.01] hover:shadow-indigo-500/50">
          <div className="bg-white rounded-[26px] overflow-hidden flex flex-col min-h-[420px]">
            
            {/* Card Header */}
            <div className="bg-slate-50/80 px-8 py-6 border-b border-slate-100 flex items-start justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100/50 rounded-full -mr-10 -mt-10 blur-2xl"></div>
              
              <div className="relative z-10">
                 <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-wider">
                      Grammar Note
                    </span>
                    {data.difficulty && data.difficulty > 2 && (
                       <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 uppercase tracking-wider">
                         Hard Core
                       </span>
                    )}
                 </div>
                 <div className="text-2xl font-black text-slate-900 leading-tight tracking-tight">{data.title}</div>
              </div>
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-indigo-100 relative z-10">
                <Bookmark size={20} fill="currentColor" className="text-indigo-200" stroke="currentColor" />
                <Share2 size={18} className="absolute text-indigo-600" />
              </div>
            </div>

            {/* Card Body */}
            <div className="p-8 space-y-6 flex-1 bg-white relative">
               {/* Decorative quote marks */}
               <div className="absolute top-6 left-4 text-9xl leading-none text-slate-50 font-serif select-none -z-0">“</div>

               {/* Content */}
               <div className="text-slate-700 text-[15px] leading-7 font-medium relative z-10">
                 {Array.isArray(data.content) ? (
                    <ul className="space-y-3">
                      {data.content.slice(0, 5).map((line, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-fuchsia-500 flex-shrink-0"></span>
                          <span dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<span class="text-indigo-700 bg-indigo-50 px-1 rounded font-bold">$1</span>') }}></span>
                        </li>
                      ))}
                    </ul>
                 ) : (
                   <p>{data.content}</p>
                 )}
               </div>

               {/* Table Snippet (if exists) */}
               {data.table && (
                 <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 shadow-inner">
                    <div className="space-y-3">
                       {data.table.rows.slice(0, 3).map((row, rIdx) => (
                         <div key={rIdx} className="flex justify-between items-center text-xs pb-2 border-b border-slate-200 last:border-0 last:pb-0">
                            <span className="font-bold text-slate-800">{row[0]}</span>
                            <span className="text-slate-500">{row[1]}</span>
                         </div>
                       ))}
                    </div>
                 </div>
               )}
               
               {/* Tags */}
               {data.tags && (
                 <div className="flex flex-wrap gap-2 pt-2">
                   {data.tags.map((tag, i) => (
                     <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-md border border-slate-200 uppercase tracking-wide">
                       #{tag}
                     </span>
                   ))}
                 </div>
               )}
            </div>

            {/* Card Footer */}
            <div className="px-8 py-5 bg-[#1e1b4b] text-white flex justify-between items-center">
               <div className="flex items-center space-x-3">
                 <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 flex items-center justify-center">
                    <Sparkles size={16} />
                 </div>
                 <div>
                   <div className="font-bold text-sm">GrammarGuide Pro</div>
                   <div className="text-[10px] text-indigo-200 font-medium tracking-wide uppercase">AI-Powered Learning</div>
                 </div>
               </div>
               <div className="text-[10px] text-white/40 border border-white/10 px-2 py-1 rounded">
                 Scan to Learn
               </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-6 text-white/60 text-xs font-medium tracking-wide animate-pulse">
           {UI_TEXT.shareTip[lang]}
        </div>
      </div>
    </div>
  );
};

export default ShareCard;
