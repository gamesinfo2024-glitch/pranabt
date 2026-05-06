import React from 'react';
import { Timer, Target, Zap } from 'lucide-react';

interface StatsProps {
  wpm: number;
  accuracy: number;
  mistakes: number;
}

export const Stats: React.FC<StatsProps> = ({ wpm, accuracy, mistakes }) => {
  return (
    <div className="flex gap-4 mb-6">
      <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex items-center gap-3">
        <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400">
          <Zap size={24} />
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Speed</p>
          <p className="text-2xl font-black text-white">{wpm} <span className="text-sm font-normal text-gray-400">WPM</span></p>
        </div>
      </div>

      <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex items-center gap-3">
        <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
          <Target size={24} />
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Accuracy</p>
          <p className="text-2xl font-black text-white">{accuracy}%</p>
        </div>
      </div>

      <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex items-center gap-3">
        <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
          <Timer size={24} />
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Mistakes</p>
          <p className="text-2xl font-black text-white">{mistakes}</p>
        </div>
      </div>
    </div>
  );
};
