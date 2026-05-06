import React from 'react';

interface AdSlotProps {
  label?: string;
  className?: string;
  type?: 'vertical' | 'horizontal';
}

export const AdSlot: React.FC<AdSlotProps> = ({ label = "Advertisement", className = "", type = 'vertical' }) => {
  return (
    <div className={`bg-gray-900/30 border border-white/5 rounded-xl flex flex-col items-center justify-center p-4 overflow-hidden group hover:border-white/10 transition-colors ${
      type === 'vertical' ? 'min-h-[400px] w-full' : 'w-full min-h-[100px]'
    } ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="text-[10px] text-gray-600 uppercase font-bold mb-2 tracking-widest relative z-10">{label}</span>
      <div className="w-full flex-1 bg-gray-800/20 rounded-lg border border-dashed border-gray-700/50 flex items-center justify-center relative z-10">
        <p className="text-gray-700 text-xs font-medium">AD_REVENUE_SPACE</p>
      </div>
    </div>
  );
};
