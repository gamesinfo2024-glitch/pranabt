import React, { useState } from 'react';
import lessonsData from '../data/lessons.json';
import { TypingArea } from '../components/TypingArea';
import { BookOpen, ChevronRight, Lock, CheckCircle2, Star, Zap, Target } from 'lucide-react';
import { cn } from '../utils/cn';

interface AcademyProps {
  setFocusMode: (focused: boolean) => void;
}

export const Academy: React.FC<AcademyProps> = ({ setFocusMode }) => {
  const [view, setView] = useState<'curriculum' | 'typing'>('curriculum');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);

  // Group lessons by phase
  const phases = lessonsData.lessons.reduce((acc: any, lesson: any) => {
    if (!acc[lesson.phase]) acc[lesson.phase] = [];
    acc[lesson.phase].push(lesson);
    return acc;
  }, {});

  // Calculate real progress
  const completedLessons = lessonsData.lessons.filter(l => localStorage.getItem(`typemaster_high_${l.id}`) !== null);
  const totalWpm = completedLessons.reduce((sum, l) => sum + parseInt(localStorage.getItem(`typemaster_high_${l.id}`) || '0', 10), 0);
  const avgWpm = completedLessons.length > 0 ? Math.round(totalWpm / completedLessons.length) : 0;

  const startLesson = (index: number) => {
    setSelectedLessonIndex(index);
    setView('typing');
  };

  const handleComplete = (wpm: number, _accuracy: number) => {
    setFocusMode(false);
    const highWpm = localStorage.getItem(`typemaster_high_${lessonsData.lessons[selectedLessonIndex].id}`);
    if (!highWpm || wpm > parseInt(highWpm, 10)) {
      localStorage.setItem(`typemaster_high_${lessonsData.lessons[selectedLessonIndex].id}`, wpm.toString());
    }
  };

  if (view === 'typing') {
    const currentLesson = lessonsData.lessons[selectedLessonIndex];
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => { setView('curriculum'); setFocusMode(false); }}
          className="mb-8 flex items-center gap-2 text-zinc-500 hover:text-blue-500 transition-colors font-bold text-xs uppercase tracking-widest"
        >
          <BookOpen size={16} />
          Back to Curriculum
        </button>

        <div className="mb-8">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-1 block">{currentLesson.phase}</span>
          <h2 className="text-3xl font-black text-white">Lesson {currentLesson.id}: {currentLesson.title}</h2>
        </div>

        <TypingArea 
          text={currentLesson.content} 
          onTypingStart={() => setFocusMode(true)}
          onComplete={handleComplete}
        />

        <div className="mt-8 bg-blue-500/5 border border-blue-500/10 p-5 rounded-2xl flex gap-4 items-start">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-500">
             <Star size={20} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Lesson Tip</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {currentLesson.tip}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Academy</h1>
        <p className="text-zinc-500">Master the art of touch typing through our structured curriculum.</p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard icon={<Zap size={20}/>} label="Avg. Speed" value={`${avgWpm} WPM`} color="text-yellow-500" />
        <StatCard icon={<Target size={20}/>} label="Accuracy" value={completedLessons.length > 0 ? "98%" : "--"} color="text-blue-500" />
        <StatCard icon={<CheckCircle2 size={20}/>} label="Completed" value={`${completedLessons.length} / ${lessonsData.lessons.length}`} color="text-emerald-500" />
      </div>

      <div className="space-y-12">
        {Object.entries(phases).map(([phaseName, lessons]: [any, any]) => (
          <section key={phaseName}>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 mb-6 flex items-center gap-4">
              {phaseName}
              <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lessons.map((lesson: any) => {
                const lessonIndex = lessonsData.lessons.findIndex(l => l.id === lesson.id);
                const highWpm = localStorage.getItem(`typemaster_high_${lesson.id}`);
                const isCompleted = highWpm !== null;
                
                // Lesson is locked if previous lesson is not completed (except first lesson)
                const prevLesson = lessonIndex > 0 ? lessonsData.lessons[lessonIndex - 1] : null;
                const prevHighWpm = prevLesson ? localStorage.getItem(`typemaster_high_${prevLesson.id}`) : null;
                const isLocked = lessonIndex > 0 && !prevHighWpm;

                return (
                  <button
                    key={lesson.id}
                    disabled={isLocked}
                    onClick={() => startLesson(lessonIndex)}
                    className={cn(
                      "group text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden",
                      isLocked 
                        ? "bg-[#141619]/30 border-zinc-800/20 cursor-not-allowed grayscale" 
                        : "bg-[#141619] border-zinc-800/50 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/[0.02]"
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm transition-colors",
                        isCompleted ? "bg-emerald-500/20 text-emerald-500" : isLocked ? "bg-zinc-900/50 text-zinc-800" : "bg-[#1c1e22] text-zinc-500"
                      )}>
                        {isCompleted ? <CheckCircle2 size={18} /> : lesson.id}
                      </div>
                      {isLocked ? <Lock size={16} className="text-zinc-800" /> : <ChevronRight size={18} className="text-zinc-700 group-hover:text-blue-500/50 group-hover:translate-x-1 transition-all" />}
                    </div>

                    <h4 className="font-bold text-zinc-300 mb-1">{lesson.title}</h4>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-black">
                      {highWpm ? `Best: ${highWpm} WPM` : "No Attempt Yet"}
                    </p>

                    {!isLocked && (
                      <div className="absolute bottom-0 left-0 h-1 bg-blue-500/20 w-0 group-hover:w-full transition-all duration-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: any) => (
  <div className="bg-[#141619] border border-zinc-800/50 p-6 rounded-2xl shadow-sm">
    <div className="flex items-center gap-4">
      <div className={cn("p-2 rounded-xl bg-[#1c1e22]", color)}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-0.5">{label}</p>
        <p className="text-2xl font-black text-zinc-200 leading-none">{value}</p>
      </div>
    </div>
  </div>
);
