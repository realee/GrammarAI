
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import GrammarLibrary from './components/GrammarLibrary';
import AITutor from './components/AITutor';
import RoadmapGenerator from './components/RoadmapGenerator';
import { ViewState, Language } from './types';
import { UI_TEXT } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LIBRARY);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lang, setLang] = useState<Language>('zh');

  const renderContent = () => {
    switch (currentView) {
      case ViewState.LIBRARY:
        return <GrammarLibrary lang={lang} />;
      case ViewState.TUTOR:
        return <AITutor lang={lang} />;
      case ViewState.ROADMAP:
        return <RoadmapGenerator lang={lang} />;
      default:
        return <GrammarLibrary lang={lang} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        lang={lang}
        setLang={setLang}
      />
      
      <main className="flex-1 overflow-auto w-full relative">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center px-6 justify-center sticky top-0 z-30 shadow-sm">
           <div className="text-base font-black text-slate-900 tracking-tight">
             {UI_TEXT.appTitle[lang]}
           </div>
        </header>

        <div className="min-h-[calc(100vh-4rem)] lg:min-h-screen">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
