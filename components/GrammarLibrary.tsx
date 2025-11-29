
import React, { useState } from 'react';
import { GRAMMAR_DATA, UI_TEXT } from '../constants';
import { Language, GrammarSubsection } from '../types';
import { ChevronDown, Share2, Zap, Bookmark, BookOpen } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis } from 'recharts';
import ShareCard from './ShareCard';

interface LibraryProps {
  lang: Language;
}

const GrammarLibrary: React.FC<LibraryProps> = ({ lang }) => {
  const [expandedSection, setExpandedSection] = useState<string>(GRAMMAR_DATA[0].id);
  const [shareItem, setShareItem] = useState<GrammarSubsection | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? '' : id);
  };

  // Data for the charts
  const chartData = GRAMMAR_DATA.map(section => ({
    name: lang === 'zh' ? section.title.split(' ')[0] : section.titleEn.split(' ')[0],
    full: lang === 'zh' ? section.title : section.titleEn,
    value: section.subsections.length
  }));
  
  const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 animate-fade-in pb-20">
      {shareItem && (
        <ShareCard data={shareItem} onClose={() => setShareItem(null)} lang={lang} />
      )}

      {/* Hero Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Banner */}
        <div className="lg:col-span-2 bg-gradient-to-r from-indigo-600 to-violet-700 rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-indigo-200/50 relative overflow-hidden text-white flex flex-col justify-between min-h-[280px]">
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
              <BookOpen size={12} className="mr-2" />
              Gemini 2.5 Inside
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">{UI_TEXT.knowledgeBase[lang]}</h2>
            <p className="text-indigo-100 text-lg max-w-lg leading-relaxed opacity-90">
              {UI_TEXT.knowledgeDesc[lang]}
            </p>
          </div>

          <div className="flex gap-8 mt-8 relative z-10">
             <div>
                <div className="text-4xl font-black">{GRAMMAR_DATA.length}</div>
                <div className="text-xs text-indigo-200 font-bold uppercase tracking-widest opacity-70">{UI_TEXT.modules[lang]}</div>
             </div>
             <div className="w-px h-10 bg-white/20 my-auto"></div>
             <div>
                <div className="text-4xl font-black">
                  {GRAMMAR_DATA.reduce((acc, curr) => acc + curr.subsections.length, 0)}+
                </div>
                <div className="text-xs text-indigo-200 font-bold uppercase tracking-widest opacity-70">{UI_TEXT.topics[lang]}</div>
             </div>
          </div>
        </div>

        {/* Analytics Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col relative overflow-hidden">
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">{UI_TEXT.topicBalance[lang]}</h3>
             <div className="flex-1 min-h-[180px]">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{fontSize: 10, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{fill: '#f1f5f9', radius: 8}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                    />
                    <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
        </div>
      </div>

      {/* Accordion Content */}
      <div className="space-y-6">
        {GRAMMAR_DATA.map((section, sIdx) => (
          <div key={section.id} className="group bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-indigo-100/50 hover:border-indigo-100">
            <button
              onClick={() => toggleSection(section.id)}
              className={`w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors relative overflow-hidden ${
                expandedSection === section.id ? 'bg-slate-50/80' : 'bg-white'
              }`}
            >
              {expandedSection === section.id && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500"></div>}
              
              <div className="flex items-center space-x-6 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-300 ${
                  expandedSection === section.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-110' 
                    : 'bg-slate-100 text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-500'
                }`}>
                  {sIdx + 1}
                </div>
                <div>
                  <span className={`block text-xl md:text-2xl font-bold transition-colors ${expandedSection === section.id ? 'text-indigo-900' : 'text-slate-700 group-hover:text-slate-900'}`}>
                    {lang === 'zh' ? section.title.split('(')[0] : section.titleEn}
                  </span>
                  <span className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wider mt-1 block">
                    {lang === 'zh' ? section.titleEn : section.title.split('(')[0]}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-full transition-all duration-300 ${expandedSection === section.id ? 'bg-indigo-100 text-indigo-600 rotate-180' : 'text-slate-300 group-hover:text-slate-500'}`}>
                <ChevronDown size={24} />
              </div>
            </button>

            {expandedSection === section.id && (
              <div className="p-6 md:p-10 bg-white space-y-12 animate-slide-down relative">
                 <div className="absolute left-10 top-0 bottom-10 w-px bg-slate-100 hidden md:block"></div>
                 
                {section.subsections.map((sub, idx) => (
                  <div key={idx} className="relative md:pl-16 group/item">
                    {/* Timeline Node */}
                    <div className="absolute left-[33px] top-2 w-4 h-4 rounded-full bg-white border-4 border-indigo-100 z-10 hidden md:block group-hover/item:border-indigo-500 transition-colors duration-300"></div>
                    
                    {/* Sub Header */}
                    <div className="flex items-start justify-between mb-4">
                       <div>
                          <h3 className="text-xl font-bold text-slate-800 flex items-center flex-wrap gap-3">
                            {sub.title}
                            {sub.difficulty && sub.difficulty === 3 && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-red-50 text-red-600 border border-red-100 uppercase tracking-wide">
                                <Zap size={10} className="mr-1" fill="currentColor" /> Hard
                              </span>
                            )}
                          </h3>
                       </div>
                       <button 
                         onClick={() => setShareItem(sub)}
                         className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all text-xs font-bold uppercase tracking-wide group/btn"
                         title={UI_TEXT.share[lang]}
                       >
                         <span className="opacity-0 group-hover/btn:opacity-100 transition-opacity hidden sm:inline">{UI_TEXT.share[lang]}</span>
                         <Share2 size={16} />
                       </button>
                    </div>
                    
                    {/* Text Content */}
                    <div className="text-slate-600 leading-relaxed bg-slate-50/60 p-6 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors">
                      {Array.isArray(sub.content) ? (
                        <ul className="space-y-3">
                          {sub.content.map((line, i) => (
                            <li key={i} className="flex items-start">
                              <span className="mr-3 mt-2 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0"></span>
                              <span className="text-[15px]" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-700 font-bold">$1</strong>').replace(/\*(.*?)\*/g, '<em class="text-slate-500 italic">$1</em>') }}></span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[15px]">{sub.content}</p>
                      )}
                    </div>

                    {/* Table Content */}
                    {sub.table && (
                      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 shadow-sm ring-1 ring-slate-100">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm text-left text-slate-600">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 border-b border-slate-200">
                              <tr>
                                {sub.table.headers.map((h, i) => (
                                  <th key={i} className="px-6 py-4 font-bold tracking-wider">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {sub.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-white hover:bg-indigo-50/30 transition-colors">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-6 py-4 font-medium">
                                      {cIdx === 0 ? <span className="font-bold text-slate-800">{cell}</span> : cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Tags */}
                     {sub.tags && (
                        <div className="flex flex-wrap gap-2 mt-4 pl-1">
                          {sub.tags.map((t, i) => (
                            <span key={i} className="text-[10px] font-bold uppercase px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md shadow-sm">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrammarLibrary;
