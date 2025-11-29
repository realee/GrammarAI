
import React from 'react';
import { ViewState, Language } from '../types';
import { UI_TEXT } from '../constants';
import { BookOpen, GraduationCap, Map, Menu, X, Globe, Sparkles } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen, lang, setLang }) => {
  const navItems = [
    { id: ViewState.LIBRARY, label: UI_TEXT.library[lang], icon: BookOpen },
    { id: ViewState.TUTOR, label: UI_TEXT.tutor[lang], icon: GraduationCap },
    { id: ViewState.ROADMAP, label: UI_TEXT.roadmap[lang], icon: Map },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl shadow-lg shadow-slate-200/50 text-slate-700 border border-slate-100"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Container */}
      <div className={`
        fixed top-0 left-0 h-full bg-[#0f172a] text-white w-72 transition-transform duration-300 z-40 shadow-2xl flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static flex-shrink-0
      `}>
        {/* Header */}
        <div className="p-8 pb-4">
          <div className="flex items-center space-x-2 mb-1">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
               <Sparkles size={16} className="text-white" />
             </div>
             <h1 className="text-xl font-black tracking-tight text-white">
              Grammar<span className="text-indigo-400">Guide</span>
            </h1>
          </div>
          <p className="text-slate-400 text-xs ml-10 font-medium tracking-wide uppercase">
            {UI_TEXT.appSubtitle[lang]}
          </p>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 scale-[1.02]' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Icon size={20} className={`transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`} />
                <span className="font-bold tracking-wide text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer & Language Toggle */}
        <div className="p-6 bg-[#0B1120]">
           <div className="flex items-center justify-between mb-6 bg-slate-900/50 p-1 rounded-xl border border-slate-800/50">
              <button 
                onClick={() => setLang('zh')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${lang === 'zh' ? 'bg-slate-700 text-white shadow ring-1 ring-slate-600' : 'text-slate-500 hover:text-slate-300'}`}
              >
                中文
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${lang === 'en' ? 'bg-slate-700 text-white shadow ring-1 ring-slate-600' : 'text-slate-500 hover:text-slate-300'}`}
              >
                English
              </button>
           </div>
           
           <div className="flex items-center space-x-2 text-[10px] text-slate-600 justify-center">
             <Globe size={12} />
             <span>{UI_TEXT.poweredBy[lang]}</span>
           </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
