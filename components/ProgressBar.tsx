
import React from 'react';

interface ProgressBarProps {
  progress: number;
  estTime: number;
  isCompleted: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, estTime, isCompleted }) => {
  const roundedProgress = Math.floor(progress);
  
  // Generating the ASCII bar based on progress (0-10 segments)
  const segments = 10;
  const filledSegments = Math.floor((progress / 100) * segments);
  const barString = '[' + '|'.repeat(filledSegments) + ' '.repeat(segments - filledSegments) + ']';

  return (
    <div className="p-5 border border-primary/40 rounded-lg bg-primary/5 box-glow backdrop-blur-md">
      <div className="flex items-end justify-between mb-4">
        <div className="flex flex-col">
          <span className="text-primary text-xs font-bold uppercase tracking-wider opacity-60">Bar Status</span>
          <p className="text-primary text-xl font-bold font-mono tracking-[0.2em] leading-none">
            {barString}
          </p>
        </div>
        <div className="text-right">
          <span className="text-primary/40 text-[10px] block uppercase mb-1">Total Completion</span>
          <p className="text-primary text-3xl font-bold terminal-glow leading-none">
            {roundedProgress}%
          </p>
        </div>
      </div>

      <div className="relative h-4 w-full bg-primary/10 rounded-full overflow-hidden mb-4 border border-primary/20">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_20px_#25f447]"
          style={{ width: `${progress}%` }}
        >
          {/* Internal shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-primary' : 'bg-primary animate-pulse'}`}></div>
          <span className="text-primary">System Extraction Status</span>
        </div>
        <div className="text-primary/40 flex items-center">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Est. Time: {Math.floor(estTime / 60)}:{String(estTime % 60).padStart(2, '0')}s
        </div>
      </div>
    </div>
  );
};
