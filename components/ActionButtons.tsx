
import React from 'react';

interface ActionButtonsProps {
  onAbort: () => void;
  onOverride: () => void;
  isAborted: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onAbort, onOverride, isAborted }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button 
        onClick={onAbort}
        className={`group relative overflow-hidden bg-primary/5 border border-primary/30 text-primary py-3 px-6 text-xs font-bold uppercase tracking-[0.2em] rounded-md transition-all active:scale-95 ${isAborted ? 'opacity-20 pointer-events-none' : 'hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-400'}`}
      >
        <span className="relative z-10">ABORT_SEC</span>
        <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
      </button>

      <button 
        onClick={onOverride}
        className="relative group overflow-hidden bg-primary text-black py-3 px-6 text-xs font-bold uppercase tracking-[0.2em] rounded-md shadow-[0_0_15px_#25f447] transition-all hover:shadow-[0_0_25px_#25f447] active:scale-95 animate-pulse"
      >
        <span className="relative z-10">{isAborted ? 'REINITIALIZE' : 'OVERRIDE'}</span>
        <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors"></div>
      </button>
    </div>
  );
};
