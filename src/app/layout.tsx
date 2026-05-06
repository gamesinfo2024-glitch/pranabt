import React, { useState, useEffect } from 'react';
import { Keyboard as KeyboardIcon, Sun, Moon, Globe, MessageCircle } from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';
import type { IndicLanguage } from '../data/keymaps';

interface LayoutProps {
  children: React.ReactNode;
  isFocusMode?: boolean;
  currentView?: 'academy' | 'practice' | 'languages';
  onNavigate?: (view: 'academy' | 'practice' | 'languages') => void;
  selectedLanguage?: IndicLanguage;
  onLanguageChange?: (language: IndicLanguage) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  isFocusMode = false, 
  currentView = 'academy',
  onNavigate,
  selectedLanguage = 'hindi',
  onLanguageChange,
  theme = 'dark',
  onToggleTheme,
}) => {
  const [activeUsers, setActiveUsers] = useState(2458);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => {
        const change = Math.floor(Math.random() * 7) - 3; // Randomly add/subtract up to 3
        const newValue = prev + change;
        return newValue > 2999 ? 2999 : newValue < 1200 ? 1200 : newValue;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        'min-h-screen flex flex-col transition-colors duration-300',
        theme === 'dark' ? 'bg-[#0e1012] text-zinc-400' : 'bg-zinc-100 text-zinc-700'
      )}
    >
      {/* Navigation Bar */}
      <header className={cn(
        cn(
          'h-16 border-b flex items-center justify-between px-8 backdrop-blur-xl sticky top-0 z-50 transition-all duration-700',
          theme === 'dark' ? 'border-zinc-800/20 bg-[#0e1012]/80' : 'border-zinc-300 bg-zinc-100/90'
        ),
        isFocusMode ? "opacity-0 -translate-y-full pointer-events-none" : "opacity-100 translate-y-0"
      )}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <KeyboardIcon size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-black tracking-tighter italic">TYPEMASTER</h1>
          
          <div className="ml-6 flex items-center">
            <div className="flex -space-x-1.5 mr-3">
              {[
                "bg-blue-500",
                "bg-emerald-500",
                "bg-amber-500"
              ].map((color, i) => (
                <div key={i} className={cn("w-5 h-5 rounded-full border-2 shadow-sm flex items-center justify-center", color, theme === 'dark' ? 'border-[#0e1012]' : 'border-zinc-100')}>
                  <div className="w-full h-full rounded-full bg-black/10 flex items-center justify-center">
                     <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none mb-0.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <AnimatePresence mode="wait">
                  <motion.span 
                    key={activeUsers}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className={cn('text-xs font-black tabular-nums', theme === 'dark' ? 'text-zinc-200' : 'text-zinc-700')}
                  >
                    {activeUsers.toLocaleString()}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className={cn('text-[8px] font-black uppercase tracking-widest leading-none', theme === 'dark' ? 'text-zinc-600' : 'text-zinc-500')}>Typing Now</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-[10px] font-black uppercase tracking-widest">
            <button 
              onClick={() => onNavigate?.('practice')}
               className={cn("transition-colors", currentView === 'practice' ? "text-blue-500" : theme === 'dark' ? "text-zinc-500 hover:text-zinc-100" : "text-zinc-500 hover:text-zinc-800")}
            >
              Practice
            </button>
            <button 
              onClick={() => onNavigate?.('academy')}
               className={cn("transition-colors", currentView === 'academy' ? "text-blue-500" : theme === 'dark' ? "text-zinc-500 hover:text-zinc-100" : "text-zinc-500 hover:text-zinc-800")}
            >
              Academy
            </button>
            <button 
              onClick={() => onNavigate?.('languages')}
               className={cn("transition-colors", currentView === 'languages' ? "text-blue-500" : theme === 'dark' ? "text-zinc-500 hover:text-zinc-100" : "text-zinc-500 hover:text-zinc-800")}
            >
              Indic
            </button>
            <button className={cn('transition-colors', theme === 'dark' ? 'text-zinc-500 hover:text-zinc-100' : 'text-zinc-500 hover:text-zinc-800')}>Stats</button>
            <select
              value={selectedLanguage}
              onChange={(e) => {
                onNavigate?.('languages');
                onLanguageChange?.(e.target.value as IndicLanguage);
              }}
              className={cn('text-[10px] px-2 py-1 rounded-md uppercase tracking-widest outline-none border', theme === 'dark' ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' : 'bg-white border-zinc-300 text-zinc-700')}
            >
              <option value="hindi">Hindi</option>
              <option value="bengali">Bengali</option>
              <option value="assamese">Assamese</option>
            </select>
          </div>
          <div className={cn('h-6 w-px', theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-300')} />
          <div className="flex items-center gap-3">
            <button onClick={onToggleTheme} className={cn('p-2 transition-colors', theme === 'dark' ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-600 hover:text-zinc-900')}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className={cn('w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border shadow-sm', theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-300 text-zinc-700')}>
              JD
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Left Ad Sidebar */}
        <aside className={cn(
          cn(
            'hidden xl:flex flex-col w-48 p-4 sticky top-16 h-[calc(100vh-64px)] overflow-hidden transition-opacity duration-700 border-r',
            theme === 'dark' ? 'border-zinc-800/20 bg-[#0e1012]' : 'border-zinc-300 bg-zinc-100'
          ),
          isFocusMode ? "opacity-30" : "opacity-100"
        )}>
          <div className={cn('w-full h-full rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr] border', theme === 'dark' ? 'bg-zinc-900/20 text-zinc-700 border-zinc-800/20' : 'bg-zinc-200 text-zinc-500 border-zinc-300')}>
            VERTICAL AD SLOT
          </div>
        </aside>

        {/* Main Content Area */}
        <main className={cn('flex-1 flex flex-col items-center p-4 lg:p-12 min-w-0', theme === 'dark' ? 'bg-[#0e1012]' : 'bg-zinc-100')}>
          <div className="w-full max-w-5xl mx-auto flex-1">
            {children}
          </div>
        </main>

        {/* Right Ad Sidebar */}
        <aside className={cn(
          cn(
            'hidden xl:flex flex-col w-48 p-4 sticky top-16 h-[calc(100vh-64px)] overflow-hidden transition-opacity duration-700 border-l',
            theme === 'dark' ? 'border-zinc-800/20 bg-[#0e1012]' : 'border-zinc-300 bg-zinc-100'
          ),
          isFocusMode ? "opacity-30" : "opacity-100"
        )}>
          <div className={cn('w-full h-full rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr] border', theme === 'dark' ? 'bg-zinc-900/20 text-zinc-700 border-zinc-800/20' : 'bg-zinc-200 text-zinc-500 border-zinc-300')}>
            VERTICAL AD SLOT
          </div>
        </aside>
      </div>

      {/* Bottom Ad Leaderboard */}
      <div className={cn(
        cn('w-full p-8 border-t flex flex-col items-center gap-6 transition-all duration-700', theme === 'dark' ? 'border-zinc-800/20 bg-[#0e1012]' : 'border-zinc-300 bg-zinc-100'),
        isFocusMode ? "opacity-30 blur-sm" : "opacity-100 blur-0"
      )}>
         <div className={cn('w-full max-w-[728px] h-[90px] rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-[1em] border', theme === 'dark' ? 'bg-zinc-900/50 text-zinc-600 border-zinc-800/30' : 'bg-zinc-200 text-zinc-500 border-zinc-300')}>
           LEADERBOARD AD (728x90)
         </div>
         
         <footer className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between text-zinc-400 text-[10px] font-black uppercase tracking-widest py-4 gap-4">
            <div className="flex items-center gap-6">
              <span>© 2026 TypeMaster. v1.0.4</span>
              <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Privacy</a>
              <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Terms</a>
            </div>
            <div className="flex items-center gap-6">
              <Globe size={14} className="cursor-pointer hover:text-blue-500 transition-colors" />
              <MessageCircle size={14} className="cursor-pointer hover:text-blue-500 transition-colors" />
            </div>
         </footer>
      </div>
    </div>
  );
};
