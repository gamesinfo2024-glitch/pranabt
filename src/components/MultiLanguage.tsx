import React, { useState } from 'react';
import { TypingArea } from '../components/TypingArea';
import { Languages, ChevronRight, Star } from 'lucide-react';
import { cn } from '../utils/cn';
import { getIndicKeyMap, type IndicLanguage, type IndicLayout } from '../data/keymaps';

const LANGUAGE_LESSONS = {
  hindi: [
    { id: 1, title: "Home Row Basics", content: "क म न र क म न र", tip: "Place your fingers on the home row keys." },
    { id: 2, title: "Common Words", content: "भारत मेरा देश है और मुझे इससे प्यार है", tip: "Practice the flow of full sentences." },
    { id: 3, title: "Daily Phrases", content: "नमस्ते आप कैसे हैं आज का दिन कैसा था", tip: "Focus on spacing between words." }
  ],
  bengali: [
    { id: 1, title: "Home Row Basics", content: "ক ম ন র ক ম ন র", tip: "Bengali script requires attention to conjunct characters." },
    { id: 2, title: "Common Words", content: "আমার সোনার বাংলা আমি তোমায় ভালোবাসি", tip: "Practice famous literary lines for better engagement." },
    { id: 3, title: "Daily Phrases", content: "শুভ সকাল আপনি কেমন আছেন আজ", tip: "Ensure correct vowel sign placement." }
  ],
  assamese: [
    { id: 1, title: "Home Row Basics", content: "অ আ ই ঈ উ ঊ এ ঐ ও ঔ", tip: "Assamese shares similarities with Bengali but has unique characters." },
    { id: 2, title: "Common Words", content: "মোৰ আপোনাৰ দেশ অসম দেশ", tip: "Practice common regional phrases." },
    { id: 3, title: "Daily Phrases", content: "আপুনি কেনে আছে ভাত খালে নে", tip: "Focus on conversational Assamese." }
  ]
};

interface MultiLanguageProps {
  setFocusMode: (focused: boolean) => void;
  selectedLanguage: IndicLanguage;
  onLanguageChange: (language: IndicLanguage) => void;
}

export const MultiLanguage: React.FC<MultiLanguageProps> = ({
  setFocusMode,
  selectedLanguage,
  onLanguageChange,
}) => {
  const [layoutMode, setLayoutMode] = useState<IndicLayout>('inscript');
  const [activeLesson, setActiveLesson] = useState<number | null>(null);

  const reset = () => {
    setActiveLesson(null);
    setFocusMode(false);
  };

  const mapKeyToIndic = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === ' ') return ' ';
    if (event.key === 'Enter') return '\n';
    const map = getIndicKeyMap(selectedLanguage, layoutMode);
    return map[event.key] ?? null;
  };

  if (activeLesson !== null) {
    const lesson = LANGUAGE_LESSONS[selectedLanguage][activeLesson];
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={reset}
          className="mb-8 flex items-center gap-2 text-zinc-500 hover:text-blue-500 transition-colors font-bold text-[10px] uppercase tracking-widest"
        >
          <ChevronRight size={14} className="rotate-180" />
          Back to Language Selection
        </button>

        <div className="mb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-1 block">
            {selectedLanguage.toUpperCase()} - {layoutMode.toUpperCase()}
          </span>
          <h2 className="text-3xl font-black text-white">{lesson.title}</h2>
        </div>

        <TypingArea 
          text={lesson.content} 
          keyMapper={mapKeyToIndic}
          onTypingStart={() => setFocusMode(true)}
          onComplete={() => setFocusMode(false)}
        />

        <div className="mt-8 bg-blue-500/5 border border-blue-500/10 p-5 rounded-2xl flex gap-4 items-start">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-500">
             <Star size={20} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Language Tip</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {lesson.tip}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Indic Typing</h1>
        <p className="text-zinc-500">Practice typing in your native language.</p>
      </div>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        <div className="bg-[#141619] border border-zinc-800/50 rounded-2xl p-4">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 block mb-2">Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => {
              onLanguageChange(e.target.value as IndicLanguage);
              setActiveLesson(null);
            }}
            className="w-full bg-[#0c0d0f] border border-zinc-800/50 text-zinc-300 text-sm rounded-xl px-3 py-2 outline-none"
          >
            <option value="hindi">Hindi</option>
            <option value="bengali">Bengali</option>
            <option value="assamese">Assamese</option>
          </select>
        </div>

        <div className="bg-[#141619] border border-zinc-800/50 rounded-2xl p-4">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-600 block mb-2">Keyboard Mode</label>
          <select
            value={layoutMode}
            onChange={(e) => setLayoutMode(e.target.value as IndicLayout)}
            className="w-full bg-[#0c0d0f] border border-zinc-800/50 text-zinc-300 text-sm rounded-xl px-3 py-2 outline-none"
          >
            <option value="inscript">Unicode Inscript (Govt Standard)</option>
            {selectedLanguage === 'hindi' && <option value="remington">Remington (Hindi Exams)</option>}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {Object.keys(LANGUAGE_LESSONS).map((lang) => (
          <button
            key={lang}
            onClick={() => {
              onLanguageChange(lang as IndicLanguage);
              setActiveLesson(null);
            }}
            className={cn(
              "group p-8 rounded-[2.5rem] border transition-all duration-300 flex flex-col items-center gap-4 text-center",
              selectedLanguage === lang 
                ? "bg-blue-600/10 border-blue-500 text-blue-500 shadow-xl shadow-blue-500/5" 
                : "bg-[#141619] border-zinc-800/50 text-zinc-500 hover:border-zinc-700"
            )}
          >
            <div className="w-16 h-16 bg-zinc-800 rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
              {lang === 'hindi' ? 'अ' : lang === 'bengali' ? 'ক' : 'অ'}
            </div>
            <div>
              <h3 className="text-xl font-black text-white capitalize">{lang}</h3>
              <p className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">
                {LANGUAGE_LESSONS[lang as keyof typeof LANGUAGE_LESSONS].length} Lessons Available
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedLanguage && (
        <section className="animate-in slide-in-from-top-4 duration-500">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-600 mb-8 flex items-center gap-4">
            {selectedLanguage.toUpperCase()} CURRICULUM
            <div className="h-px flex-1 bg-zinc-800/30" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LANGUAGE_LESSONS[selectedLanguage].map((lesson, idx) => (
              <button
                key={lesson.id}
                onClick={() => setActiveLesson(idx)}
                className="group text-left p-6 rounded-2xl bg-[#141619] border border-zinc-800/50 hover:border-blue-500/30 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#1c1e22] flex items-center justify-center font-black text-xs text-zinc-500">
                    {lesson.id}
                  </div>
                  <ChevronRight size={16} className="text-zinc-700 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
                <h4 className="font-bold text-zinc-300">{lesson.title}</h4>
              </button>
            ))}
          </div>
        </section>
      )}

      {!selectedLanguage && (
        <div className="mt-12 bg-zinc-900/30 border border-zinc-800/50 p-10 rounded-[3rem] text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-6">
            <Languages size={32} />
          </div>
          <h4 className="text-xl font-black text-white mb-2">Select a Language</h4>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Practice touch typing in regional Indian languages. Make sure you have the correct input keyboard enabled on your system.
          </p>
        </div>
      )}
    </div>
  );
};
