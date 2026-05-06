import React, { useState } from 'react';
import { TypingArea } from './TypingArea';
import { Clock, Type, Quote as QuoteIcon, Edit3, Shield, Zap, AlertTriangle } from 'lucide-react';
import { cn } from '../utils/cn';

interface PracticeProps {
  setFocusMode: (focused: boolean) => void;
}

type Mode = 'time' | 'words' | 'quote' | 'custom';
type Difficulty = 'normal' | 'expert';

const QUOTES = [
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Stay hungry, stay foolish.",
  "In the middle of every difficulty lies opportunity.",
  "The quick brown fox jumps over the lazy dog."
];

export const Practice: React.FC<PracticeProps> = ({ setFocusMode }) => {
  const [mode, setMode] = useState<Mode>('time');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [duration, setDuration] = useState(30);
  const [wordCount, setWordCount] = useState(25);
  const [customText, setCustomText] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [targetText, setTargetText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const generateText = () => {
    if (mode === 'time' || mode === 'words') {
      const words = ["the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on", "with", "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what"];
      const count = mode === 'time' ? 100 : wordCount;
      let text = "";
      for (let i = 0; i < count; i++) {
        text += words[Math.floor(Math.random() * words.length)] + (i === count - 1 ? "" : " ");
      }
      setTargetText(text);
    } else if (mode === 'quote') {
      setTargetText(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    } else {
      setTargetText(customText || "Paste your custom text here...");
    }
    setIsStarted(true);
  };

  const reset = () => {
    setIsStarted(false);
    setIsTyping(false);
    setFocusMode(false);
  };

  if (!isStarted) {
    return (
      <div className="animate-in fade-in duration-500 max-w-3xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Practice Mode</h1>
          <p className="text-zinc-500 font-medium">Fine-tune your skills with custom configurations.</p>
        </div>

        <div className="bg-[#141619] border border-zinc-800/50 rounded-3xl p-8 space-y-10">
          {/* Mode Selection */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-6 flex items-center gap-4">
              SELECT MODE
              <div className="h-px flex-1 bg-zinc-800/30" />
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ModeButton 
                active={mode === 'time'} 
                onClick={() => setMode('time')} 
                icon={<Clock size={18} />} 
                label="Time" 
              />
              <ModeButton 
                active={mode === 'words'} 
                onClick={() => setMode('words')} 
                icon={<Type size={18} />} 
                label="Words" 
              />
              <ModeButton 
                active={mode === 'quote'} 
                onClick={() => setMode('quote')} 
                icon={<QuoteIcon size={18} />} 
                label="Quote" 
              />
              <ModeButton 
                active={mode === 'custom'} 
                onClick={() => setMode('custom')} 
                icon={<Edit3 size={18} />} 
                label="Custom" 
              />
            </div>
          </section>

          {/* Config Settings */}
          <section className="animate-in slide-in-from-top-2 duration-300">
            {mode === 'time' && (
              <ConfigRow label="Duration">
                {[15, 30, 60, 120].map(v => (
                  <OptionButton key={v} active={duration === v} onClick={() => setDuration(v)} label={`${v}s`} />
                ))}
              </ConfigRow>
            )}
            {mode === 'words' && (
              <ConfigRow label="Word Count">
                {[10, 25, 50, 100].map(v => (
                  <OptionButton key={v} active={wordCount === v} onClick={() => setWordCount(v)} label={v.toString()} />
                ))}
              </ConfigRow>
            )}
            {mode === 'custom' && (
              <textarea 
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Paste your text here..."
                className="w-full h-32 bg-[#0c0d0f] border border-zinc-800/50 rounded-2xl p-4 text-zinc-400 focus:border-blue-500/50 outline-none transition-colors resize-none font-mono text-sm"
              />
            )}
          </section>

          {/* Difficulty Selection */}
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-6 flex items-center gap-4">
              DIFFICULTY
              <div className="h-px flex-1 bg-zinc-800/30" />
            </h3>
            <div className="flex gap-4">
              <button 
                onClick={() => setDifficulty('normal')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border transition-all font-bold text-sm",
                  difficulty === 'normal' ? "bg-zinc-100 text-zinc-900 border-zinc-100" : "bg-[#0c0d0f] text-zinc-600 border-zinc-800/50 hover:border-zinc-700"
                )}
              >
                <Shield size={18} /> Normal
              </button>
              <button 
                onClick={() => setDifficulty('expert')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border transition-all font-bold text-sm",
                  difficulty === 'expert' ? "bg-red-500/80 text-white border-red-500/80 shadow-lg shadow-red-500/10" : "bg-[#0c0d0f] text-zinc-600 border-zinc-800/50 hover:border-red-500/30"
                )}
              >
                <AlertTriangle size={18} /> Expert
              </button>
            </div>
            {difficulty === 'expert' && (
              <p className="mt-3 text-[10px] text-red-500/50 font-bold uppercase tracking-widest text-center">
                Sudden Death: One mistake and the test ends.
              </p>
            )}
          </section>

          <button 
            onClick={generateText}
            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[2rem] font-black text-lg tracking-widest uppercase transition-all shadow-xl shadow-blue-500/20 active:scale-95"
          >
            Start Practice
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className={cn(
        "transition-all duration-700 flex flex-col items-center",
        isTyping ? "scale-105" : "scale-100"
      )}>
        <button 
          onClick={reset}
          className="mb-12 flex items-center gap-2 text-zinc-500 hover:text-red-500 transition-colors font-bold text-xs uppercase tracking-widest"
        >
          <Zap size={16} />
          Cancel Session
        </button>

        <TypingArea 
          text={targetText} 
          timeLimit={mode === 'time' ? duration : undefined}
          difficulty={difficulty}
          onTypingStart={() => {
            setFocusMode(true);
            setIsTyping(true);
          }}
          onComplete={(_wpm, _acc) => {
            setFocusMode(false);
            setIsTyping(false);
          }}
        />
      </div>
    </div>
  );
};

const ModeButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all",
      active ? "bg-blue-600/10 border-blue-500 text-blue-500 shadow-lg shadow-blue-500/5" : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
    )}
  >
    {icon}
    <span className="text-xs font-black uppercase tracking-widest">{label}</span>
  </button>
);

const ConfigRow = ({ label, children }: any) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
    <div className="flex gap-2">
      {children}
    </div>
  </div>
);

const OptionButton = ({ active, onClick, label }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "px-4 py-2 rounded-lg text-xs font-bold transition-all border",
      active ? "bg-zinc-100 text-zinc-900 border-zinc-100" : "bg-zinc-950 text-zinc-500 border-zinc-800 hover:border-zinc-700"
    )}
  >
    {label}
  </button>
);
