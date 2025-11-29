
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Sparkles, Loader2 } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, Language } from '../types';
import { UI_TEXT } from '../constants';

interface TutorProps {
  lang: Language;
}

const AITutor: React.FC<TutorProps> = ({ lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: UI_TEXT.chatWelcome[lang],
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome') {
       setMessages([{
          id: 'welcome',
          role: 'model',
          text: UI_TEXT.chatWelcome[lang],
          timestamp: new Date()
       }]);
    }
  }, [lang]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await sendMessageToGemini(userMsg.text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex-1 bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col overflow-hidden relative">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e0e7ff_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"></div>

        {/* Chat Header */}
        <div className="p-6 border-b border-slate-50 bg-white/80 backdrop-blur-md z-10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 ring-4 ring-indigo-50">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg tracking-tight">AI Tutor</h3>
              <p className="text-xs text-emerald-600 flex items-center font-bold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                Gemini 2.5 Active
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold border border-amber-100">
             <Sparkles size={12} className="mr-1" />
             Pro Mode
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 z-10">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                <div className={`flex max-w-[90%] md:max-w-[75%] ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'} items-end space-x-3`}>
                  
                  {/* Avatar */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mb-1 shadow-sm ${
                    isUser ? 'bg-slate-800 text-white' : 'bg-white border border-slate-100 text-indigo-600'
                  }`}>
                    {isUser ? <User size={14} /> : <Bot size={14} />}
                  </div>

                  {/* Bubble */}
                  <div className={`p-5 rounded-2xl text-[15px] leading-7 shadow-sm transition-all ${
                    isUser 
                      ? 'bg-slate-900 text-white rounded-br-sm' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-md'
                  }`}>
                    <span dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }}></span>
                  </div>
                </div>
              </div>
            );
          })}
          {isLoading && (
             <div className="flex justify-start animate-pulse">
               <div className="flex items-end space-x-3">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-slate-100 text-indigo-600 flex items-center justify-center mb-1">
                   <Bot size={14} />
                 </div>
                 <div className="bg-white border border-slate-100 px-6 py-4 rounded-2xl rounded-bl-sm shadow-sm flex items-center space-x-3">
                   <Loader2 size={18} className="animate-spin text-indigo-500" />
                   <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{UI_TEXT.generating[lang]}</span>
                 </div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white z-20">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2 flex items-center space-x-2 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 transition-all shadow-inner">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={UI_TEXT.chatPlaceholder[lang]}
              className="flex-1 bg-transparent border-0 text-slate-800 placeholder-slate-400 focus:ring-0 px-4 py-3 outline-none text-sm font-medium"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className={`p-3 rounded-xl flex items-center justify-center transition-all duration-200 ${
                 !input.trim() || isLoading
                  ? 'bg-slate-200 text-slate-400 scale-95'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 scale-100'
              }`}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
