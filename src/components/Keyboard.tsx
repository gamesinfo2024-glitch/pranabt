import React, { useState, useEffect } from 'react';
import { cn } from '../utils/cn';

interface KeyboardProps {
  nextChar: string;
  errorChar?: string;
}

const keyboardLayout = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  ['space']
];

const fingerMap: Record<string, string> = {
  'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky',
  'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring',
  'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle',
  'r': 'left-index', 'f': 'left-index', 'v': 'left-index',
  't': 'left-index', 'g': 'left-index', 'b': 'left-index',
  'y': 'right-index', 'h': 'right-index', 'n': 'right-index',
  'u': 'right-index', 'j': 'right-index', 'm': 'right-index',
  'i': 'right-middle', 'k': 'right-middle', ',': 'right-middle',
  'o': 'right-ring', 'l': 'right-ring', '.': 'right-ring',
  'p': 'right-pinky', ';': 'right-pinky', '/': 'right-pinky',
  '[': 'right-pinky', ']': 'right-pinky', "'": 'right-pinky',
  ' ': 'thumb'
};

export const Keyboard: React.FC<KeyboardProps> = ({ nextChar, errorChar = '' }) => {
  const [isRgb, setIsRgb] = useState(() => localStorage.getItem('typemaster_rgb') === 'true');
  const normalizedNextChar = nextChar.toLowerCase();
  const activeFinger = fingerMap[normalizedNextChar] || '';

  useEffect(() => {
    localStorage.setItem('typemaster_rgb', isRgb.toString());
  }, [isRgb]);

  return (
    <div className="w-full mt-0 p-5 md:p-7 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-[32px] shadow-[inset_0_2px_10px_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.5)] border border-zinc-700/50 relative overflow-visible">
      {/* RGB Toggle Switch */}
      <button 
        onClick={() => setIsRgb(!isRgb)}
        className={cn(
          "absolute top-3 right-4 md:right-8 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase transition-all flex items-center gap-2 border z-10",
          isRgb 
            ? "bg-gradient-to-r from-red-500 via-green-500 to-blue-500 text-white border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
            : "bg-zinc-800 text-zinc-500 border-zinc-700 hover:text-zinc-300"
        )}
      >
        RGB {isRgb ? 'ON' : 'OFF'}
      </button>

      {/* Keyboard Case */}
      <div className="bg-[#1a1a1b] p-4 md:p-6 rounded-[24px] shadow-[inset_0_4px_12px_rgba(0,0,0,0.5),0_1px_1px_rgba(255,255,255,0.05)] border border-zinc-800">
        <div className="flex flex-col gap-2.5">
          {keyboardLayout.map((row, rowIndex) => (
            <div key={rowIndex} className={cn(
              "flex gap-2.5 justify-center",
              rowIndex === 1 ? "mr-4" : rowIndex === 2 ? "mr-8" : ""
            )}>
              {row.map((key) => {
                const isActive = (key === 'space' && normalizedNextChar === ' ') || key === normalizedNextChar;
                const isError = (key === 'space' && errorChar === ' ') || key === errorChar;
                return (
                  <div
                    key={key}
                    className={cn(
                      "relative group transition-all duration-75",
                      key === 'space' ? "w-52 md:w-80" : "w-10 md:w-14",
                      "h-10 md:h-14 rounded-xl",
                      isActive ? "translate-y-1" : ""
                    )}
                  >
                    {/* Key Shadow/Side */}
                    <div className={cn(
                      "absolute inset-0 rounded-xl transition-all duration-100",
                      isError
                        ? "bg-red-700 shadow-[0_0_10px_rgba(239,68,68,0.25)]"
                        : isActive 
                        ? (isRgb ? "bg-cyan-600 shadow-[0_0_10px_rgba(6,182,212,0.25)]" : "bg-blue-700 shadow-[0_0_8px_rgba(59,130,246,0.25)]") 
                        : "bg-[#28292b] shadow-[0_5px_0_rgba(0,0,0,0.4)]"
                    )} />
                    
                    {/* Key Top */}
                    <div className={cn(
                      "absolute inset-0 mb-1 rounded-xl flex items-center justify-center font-bold text-xs md:text-sm uppercase transition-all duration-100 border-t border-white/5",
                      isError
                        ? "bg-red-500 text-white translate-y-0.5"
                        : isActive 
                        ? (isRgb ? "bg-cyan-400 text-white translate-y-0.5" : "bg-blue-500 text-white translate-y-0.5") 
                        : "bg-gradient-to-b from-[#3c3e42] to-[#2d2f33] text-zinc-400 group-hover:from-[#4a4d52]"
                    )}>
                      {key === 'space' ? '' : key}
                      
                      {/* Realistic Keycap Indentation */}
                      {!isActive && (
                        <div className="absolute inset-1.5 rounded-[10px] bg-gradient-to-t from-black/20 to-transparent opacity-40" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      
      {/* Ghost Hands Area */}
      <div className="mt-5 md:mt-6 flex justify-center gap-8 md:gap-16 relative">
        {/* Left Hand */}
        <div className="relative flex flex-col items-center">
          <div className="flex gap-2 md:gap-3 items-end h-20 md:h-24">
            {[
              { id: 'left-pinky', h: 'h-16' },
              { id: 'left-ring', h: 'h-22' },
              { id: 'left-middle', h: 'h-26' },
              { id: 'left-index', h: 'h-24' },
              { id: 'thumb', h: 'h-14', w: 'w-12' }
            ].map((f) => {
              const isActive = activeFinger === f.id || (f.id === 'thumb' && activeFinger === 'thumb');
              return (
                <div 
                  key={f.id} 
                  className={cn(
                    "w-6 md:w-8 rounded-t-3xl border-2 transition-all duration-100 relative", 
                    f.h, 
                    f.w || "w-9",
                    isActive 
                      ? "bg-blue-500/20 border-blue-400/70 shadow-[0_-8px_16px_rgba(59,130,246,0.18)]" 
                      : "bg-zinc-400/10 border-zinc-500/20"
                  )} 
                >
                  {/* Finger Joints/Lines */}
                  <div className="absolute top-1/3 left-0 w-full h-px bg-white/5" />
                  <div className="absolute top-2/3 left-0 w-full h-px bg-white/5" />
                  {isActive && <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400/80 rounded-full" />}
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-[10px] text-zinc-500 font-black tracking-widest uppercase">Left Hand</div>
        </div>

        {/* Right Hand */}
        <div className="relative flex flex-col items-center">
          <div className="flex gap-2 md:gap-3 items-end h-20 md:h-24 flex-row-reverse">
            {[
              { id: 'right-pinky', h: 'h-16' },
              { id: 'right-ring', h: 'h-22' },
              { id: 'right-middle', h: 'h-26' },
              { id: 'right-index', h: 'h-24' },
              { id: 'thumb', h: 'h-14', w: 'w-12' }
            ].map((f) => {
              const isActive = activeFinger === f.id || (f.id === 'thumb' && activeFinger === 'thumb');
              return (
                <div 
                  key={f.id} 
                  className={cn(
                    "w-6 md:w-8 rounded-t-3xl border-2 transition-all duration-100 relative", 
                    f.h, 
                    f.w || "w-9",
                    isActive 
                      ? "bg-blue-500/20 border-blue-400/70 shadow-[0_-8px_16px_rgba(59,130,246,0.18)]" 
                      : "bg-zinc-400/10 border-zinc-500/20"
                  )} 
                >
                  <div className="absolute top-1/3 left-0 w-full h-px bg-white/5" />
                  <div className="absolute top-2/3 left-0 w-full h-px bg-white/5" />
                  {isActive && <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400/80 rounded-full" />}
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-[10px] text-zinc-500 font-black tracking-widest uppercase">Right Hand</div>
        </div>
      </div>
    </div>
  );
};
