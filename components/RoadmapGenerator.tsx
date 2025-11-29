
import React, { useState } from 'react';
import { generateLearningRoadmap } from '../services/geminiService';
import { Calendar, Clock, Loader2, ArrowRight, CheckCircle, Target } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../constants';

interface RoadmapProps {
  lang: Language;
}

const RoadmapGenerator: React.FC<RoadmapProps> = ({ lang }) => {
  const [step, setStep] = useState<number>(1);
  const [level, setLevel] = useState('Intermediate');
  const [time, setTime] = useState('30 mins');
  const [roadmap, setRoadmap] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    const plan = await generateLearningRoadmap(level, time, lang);
    setRoadmap(plan);
    setIsLoading(false);
    setStep(2);
  };

  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  const times = ['15 mins', '30 mins', '1 hour'];

  const renderForm = () => (
    <div className="max-w-2xl mx-auto bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-10 space-y-12 animate-fade-in relative overflow-hidden">
       {/* Decorative bg */}
       <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20"></div>

      <div className="text-center space-y-4 relative z-10">
        <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl mx-auto flex items-center justify-center shadow-inner mb-6">
          <Target size={40} />
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{UI_TEXT.roadmap[lang]}</h2>
        <p className="text-slate-500 font-medium text-lg max-w-md mx-auto">
          {lang === 'zh' ? 'AI 基于高考考纲与你的时间定制专属计划' : 'Customized AI plan based on your schedule and goals'}
        </p>
      </div>

      <div className="space-y-8 relative z-10">
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
            <CheckCircle size={14} className="mr-2 text-emerald-500" />
            {UI_TEXT.currentLevel[lang]}
          </label>
          <div className="grid grid-cols-3 gap-4">
            {levels.map((opt) => (
              <button
                key={opt}
                onClick={() => setLevel(opt)}
                className={`py-4 px-4 rounded-2xl border-2 transition-all text-sm font-bold ${
                  level === opt 
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-500/40 transform scale-105' 
                    : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-200 hover:bg-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
            <Clock size={14} className="mr-2 text-emerald-500" />
            {UI_TEXT.studyTime[lang]}
          </label>
          <div className="grid grid-cols-3 gap-4">
            {times.map((opt) => (
              <button
                key={opt}
                onClick={() => setTime(opt)}
                className={`py-4 px-4 rounded-2xl border-2 transition-all text-sm font-bold ${
                  time === opt 
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-500/40 transform scale-105' 
                    : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-200 hover:bg-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="relative z-10 w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-1 transition-all active:scale-[0.98] flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <Loader2 size={24} className="animate-spin mr-3 text-indigo-400" />
            {UI_TEXT.generating[lang]}
          </>
        ) : (
          <>
            {UI_TEXT.generatePlan[lang]}
            <ArrowRight size={24} className="ml-3 text-indigo-400" />
          </>
        )}
      </button>
    </div>
  );

  const renderRoadmap = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
       <button 
         onClick={() => setStep(1)}
         className="group text-slate-500 hover:text-indigo-600 text-sm font-bold flex items-center px-5 py-3 bg-white rounded-xl shadow-sm border border-slate-100 w-fit transition-all hover:shadow-md"
       >
         <span className="group-hover:-translate-x-1 transition-transform mr-2">←</span> 
         {lang === 'zh' ? '重新生成' : 'New Plan'}
       </button>

       <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 relative overflow-hidden">
         {/* Top decoration */}
         <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

         <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 border-b border-slate-100 pb-8 gap-6">
            <div className="flex items-center space-x-5">
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl shadow-sm border border-indigo-100">
                   <Calendar size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Personalized Roadmap</h2>
                  <p className="text-slate-400 font-medium">Your path to mastery</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wide shadow-lg shadow-slate-900/20">{level}</span>
              <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wide border border-emerald-200">{time}/day</span>
            </div>
         </div>

         <div className="prose prose-slate max-w-none prose-headings:font-black prose-h3:text-indigo-900 prose-h3:text-xl prose-h3:mt-8 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600 prose-strong:text-indigo-600 prose-strong:bg-indigo-50 prose-strong:px-1 prose-strong:rounded">
             {/* Enhanced Markdown simulation */}
             {roadmap?.split('\n').map((line, i) => {
               if (line.startsWith('##')) return <h3 key={i} className="flex items-center"><span className="w-2 h-8 bg-indigo-500 mr-3 rounded-full"></span>{line.replace('##', '')}</h3>
               if (line.startsWith('**Week') || line.startsWith('Week')) return <div key={i} className="bg-slate-50 border border-slate-200 text-slate-800 px-4 py-2 rounded-xl font-bold mt-8 mb-4 inline-block shadow-sm">{line.replace(/\*\*/g, '')}</div>
               if (line.startsWith('-')) return <li key={i} className="ml-4 mb-3 pl-2 border-l-2 border-indigo-100 list-none">{line.replace('-', '')}</li>
               if (line.trim() === '') return <div key={i} className="h-2" />
               return <p key={i} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
             })}
         </div>
         
         <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm font-medium italic">Generated by Google Gemini 2.5</p>
         </div>
       </div>
    </div>
  );

  return (
    <div className="p-6 lg:p-10 pb-24">
       {step === 1 ? renderForm() : renderRoadmap()}
    </div>
  );
};

export default RoadmapGenerator;
