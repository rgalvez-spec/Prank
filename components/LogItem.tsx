
import React from 'react';
import { LogEntry } from '../types';

interface LogItemProps {
  entry: LogEntry;
}

const IconMap: Record<string, React.ReactNode> = {
  lock_open: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>,
  photo_library: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>,
  location_on: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
  shield: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
  database: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>,
};

export const LogItem: React.FC<LogItemProps> = ({ entry }) => {
  const getStatusDisplay = () => {
    switch (entry.status) {
      case 'BUSCANDO':
        return <span className="text-primary animate-pulse text-[10px] font-bold tracking-widest">BUSCANDO</span>;
      case 'OK':
        return <span className="text-primary/80 text-[10px] font-bold">[OK]</span>;
      case 'LOCALIZADO':
        return <span className="text-primary/90 text-[10px] font-bold">[LOCALIZADO]</span>;
      case 'PENDING':
        return <span className="text-primary/40 text-[10px] font-bold">{entry.value || '...'}</span>;
      default:
        return null;
    }
  };

  return (
    <div 
      className="flex items-center gap-4 py-3 px-2 border-b border-primary/10 transition-all duration-500"
      style={{ opacity: entry.opacity }}
    >
      <div className="flex-shrink-0 w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-[0_0_10px_rgba(37,244,71,0.1)]">
        {IconMap[entry.icon] || IconMap.shield}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-primary text-sm font-medium tracking-wide truncate">
          <span className="opacity-50 mr-2">&gt;</span>
          {entry.label}
        </p>
      </div>

      <div className="flex-shrink-0 text-right">
        {getStatusDisplay()}
        {entry.status !== 'PENDING' && entry.value && (
           <div className="text-[9px] text-primary/40 mt-0.5">{entry.value}</div>
        )}
      </div>
    </div>
  );
};
