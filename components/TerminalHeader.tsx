
import React from 'react';

export const TerminalHeader: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-primary/30 bg-black/80 backdrop-blur-sm z-50">
      <div className="flex items-center space-x-3">
        <div className="text-primary flex items-center justify-center p-1 border border-primary/30 rounded">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
        </div>
        <h2 className="text-primary text-sm font-bold tracking-widest uppercase terminal-glow flex items-center">
          ROOT@SYSTEM_BYPASS:~$ <span className="ml-2 w-2 h-4 bg-primary animate-pulse inline-block"></span>
        </h2>
      </div>
      
      <div className="hidden sm:flex items-center space-x-4 text-primary/60 text-[10px] font-mono">
        <div className="flex flex-col items-end">
          <span>ENC: AES-256</span>
          <span className="text-primary/40">ID: #99021</span>
        </div>
        <div className="h-8 w-px bg-primary/20"></div>
        <div className="text-right">
          <span className="block">SYS: NEXUS_OS</span>
          <span className="text-primary/40">NODE: K-9</span>
        </div>
      </div>
    </header>
  );
};
