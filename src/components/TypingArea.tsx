import React, { useState, useEffect, useRef } from 'react';
import { Keyboard } from './Keyboard';

interface TypingAreaProps {
  text: string;
}

import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export const TypingArea: React.FC<TypingAreaProps & { 
  onComplete?: (wpm: number, accuracy: number) => void,
  onTypingStart?: () => void,
  timeLimit?: number,
  difficulty?: 'normal' | 'expert',
  keyMapper?: (event: React.KeyboardEvent<HTMLInputElement>) => string | null
}> = ({ text: targetText, onComplete, onTypingStart, timeLimit, difficulty = 'normal', keyMapper }) => {
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit || 0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isFinished, setIsFinished] = useState(false);
  const [failed, setFailed] = useState(false);
  const [errorKey, setErrorKey] = useState('');
  const completionSentRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Timer logic
  useEffect(() => {
    let interval: any;
    if (startTime && !isFinished && timeLimit) {
      interval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const remaining = Math.max(0, timeLimit - Math.floor(elapsed));
        setTimeLeft(remaining);
        if (remaining === 0) {
          setIsFinished(true);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, isFinished, timeLimit]);

  useEffect(() => {
    if (timeLimit) setTimeLeft(timeLimit);
  }, [timeLimit]);

  // Initialize audio for mechanical click
  useEffect(() => {
    audioRef.current = new Audio('https://www.soundjay.com/communication/typewriter-key-1.mp3');
    audioRef.current.volume = 0.2;
  }, []);

  const playClick = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (userInput.length === targetText.length && !isFinished && targetText.length > 0) {
      setIsFinished(true);
    }
  }, [userInput, targetText, isFinished]);

  useEffect(() => {
    if (!isFinished || completionSentRef.current) return;
    completionSentRef.current = true;
    if (onComplete) onComplete(wpm, accuracy);
  }, [isFinished, onComplete, wpm, accuracy]);

  useEffect(() => {
    setUserInput("");
    setStartTime(null);
    setWpm(0);
    setAccuracy(100);
    setIsFinished(false);
    setFailed(false);
    setErrorKey('');
    completionSentRef.current = false;
  }, [targetText]);

  const beginTypingIfNeeded = (nextLength: number) => {
    if (!startTime && nextLength > 0) {
      setStartTime(Date.now());
      if (onTypingStart) onTypingStart();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (keyMapper) return;
    const value = e.target.value;
    if (value.length > targetText.length) return;
    beginTypingIfNeeded(value.length);
    
    const lastChar = value[value.length - 1];
    const targetChar = targetText[value.length - 1];
    
    if (difficulty === 'expert' && lastChar && lastChar !== targetChar) {
      setFailed(true);
      setIsFinished(true);
      return;
    }

    if (lastChar && lastChar !== targetChar) {
      setErrorKey(lastChar.toLowerCase());
      setTimeout(() => setErrorKey(''), 180);
    }

    playClick();
    setUserInput(value);
  };

  const handleMappedKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!keyMapper || isFinished) return;

    // Allow tab navigation and modifier shortcuts.
    if (e.key === 'Tab' || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();

    if (e.key === 'Backspace') {
      setUserInput((prev) => prev.slice(0, -1));
      return;
    }

    const mapped = keyMapper(e);
    if (!mapped) return;

    setUserInput((prev) => {
      const next = prev + mapped;
      if (next.length > targetText.length) return prev;

      beginTypingIfNeeded(next.length);

      if (difficulty === 'expert') {
        const expected = targetText.slice(prev.length, prev.length + mapped.length);
        if (expected !== mapped) {
          setErrorKey(mapped.toLowerCase());
          setTimeout(() => setErrorKey(''), 180);
          setFailed(true);
          setIsFinished(true);
          return prev;
        }
      }

      const expected = targetText.slice(prev.length, prev.length + mapped.length);
      if (expected !== mapped) {
        setErrorKey(mapped.toLowerCase());
        setTimeout(() => setErrorKey(''), 180);
      }

      playClick();
      return next;
    });
  };

  useEffect(() => {
    if (startTime && userInput.length > 0) {
      const now = Date.now();
      const timeElapsed = (now - startTime) / 60000;
      const wordsTyped = userInput.length / 5;
      setWpm(Math.round(wordsTyped / timeElapsed));

      let mistakes = 0;
      for (let i = 0; i < userInput.length; i++) {
        if (userInput[i] !== targetText[i]) mistakes++;
      }
      setAccuracy(Math.round(((userInput.length - mistakes) / Math.max(1, userInput.length)) * 100));
    }
  }, [userInput, startTime, targetText]);

  const nextChar = targetText[userInput.length] || '';

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-4xl" onClick={() => inputRef.current?.focus()}>
      {/* Stats Display */}
      <div className={cn(
        "grid gap-4 w-full max-w-md transition-all duration-500",
        timeLimit ? "grid-cols-3" : "grid-cols-2"
      )}>
        {timeLimit !== undefined && (
          <div className="bg-[#141619] border border-zinc-800/50 p-4 rounded-2xl flex flex-col items-center shadow-sm">
            <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">Time</span>
            <span className={cn(
              "text-4xl font-black transition-colors",
              timeLeft < 10 ? "text-red-500 animate-pulse" : "text-zinc-200"
            )}>{timeLeft}s</span>
          </div>
        )}
        <div className="bg-[#141619] border border-zinc-800/50 p-4 rounded-2xl flex flex-col items-center shadow-sm">
          <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">WPM</span>
          <span className="text-4xl font-black text-blue-500/80">{wpm}</span>
        </div>
        <div className="bg-[#141619] border border-zinc-800/50 p-4 rounded-2xl flex flex-col items-center shadow-sm">
          <span className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">Accuracy</span>
          <span className="text-4xl font-black text-emerald-500/80">{accuracy}%</span>
        </div>
      </div>

      {/* Visual Text Display - Scrollable Normal Box */}
      <div className="relative w-full bg-[#0c0d0f] rounded-xl shadow-inner border border-zinc-800/50 h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800">
        <div className="relative p-8 text-xl font-mono leading-[2] tracking-wider text-left whitespace-pre-wrap">
          {targetText.split("").map((char, index) => {
            let color = "text-zinc-700"; // Upcoming
            let decoration = "";
            let caret = "";
            
            if (index < userInput.length) {
              if (userInput[index] === char) {
                color = "text-emerald-500/80";
              } else {
                color = "text-red-500/80";
                decoration = "underline decoration-2";
              }
            } else if (index === userInput.length && !isFinished) {
              color = "text-blue-400";
              caret = "border-l-2 border-blue-500 animate-pulse-slow";
            }
            
            return (
              <span key={index} className={cn(color, decoration, caret, "transition-colors duration-100 px-[0.5px]")}>
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </div>
        
        <input
          ref={inputRef}
          autoFocus
          className="absolute inset-0 opacity-0 cursor-text"
          value={userInput}
          onChange={handleChange}
          onKeyDown={handleMappedKeyDown}
          disabled={isFinished}
        />

        {isFinished && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="sticky bottom-0 left-0 right-0 bg-zinc-900/95 flex flex-col items-center justify-center py-6 border-t border-zinc-800 z-20 backdrop-blur-sm"
          >
            <h3 className={cn(
              "text-xl font-black mb-1",
              failed ? "text-red-500" : "text-white"
            )}>
              {failed ? "Test Failed!" : "Excellent Work!"}
            </h3>
            <p className="text-zinc-500 text-xs mb-4">
              {failed ? "Sudden Death: You made a mistake." : `You reached ${wpm} WPM with ${accuracy}% accuracy.`}
            </p>
            <button 
              onClick={() => { 
                setUserInput(""); 
                setStartTime(null); 
                setIsFinished(false); 
                setFailed(false);
                setErrorKey('');
                completionSentRef.current = false;
                if (timeLimit) setTimeLeft(timeLimit);
              }}
              className={cn(
                "px-6 py-2 text-white rounded-xl font-bold transition-all shadow-lg text-sm",
                failed ? "bg-red-600 hover:bg-red-500 shadow-red-500/20" : "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"
              )}
            >
              Try Again
            </button>
          </motion.div>
        )}
      </div>

      <div className="w-full sticky bottom-2 z-20">
        <Keyboard nextChar={nextChar} errorChar={errorKey} />
      </div>
    </div>
  );
};
