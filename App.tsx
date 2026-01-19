
import React, { useState, useEffect, useCallback } from 'react';
import { TerminalHeader } from './components/TerminalHeader';
import { LogItem } from './components/LogItem';
import { ProgressBar } from './components/ProgressBar';
import { ActionButtons } from './components/ActionButtons';
import { LogEntry, SimulationState } from './types';

const INITIAL_LOGS: LogEntry[] = [
  { id: '1', label: 'Acceso concedido...', status: 'OK', icon: 'lock_open', opacity: 1 },
  { id: '2', label: 'Recopilando fotos...', status: 'BUSCANDO', icon: 'photo_library', opacity: 1 },
  { id: '3', label: 'Extrayendo ubicación...', status: 'LOCALIZADO', icon: 'location_on', opacity: 0.8 },
  { id: '4', label: 'Bypass firewall [OK]', status: 'PENDING', value: '127.0.0.1', icon: 'shield', opacity: 0.6 },
  { id: '5', label: 'Descifrando llaves RSA...', status: 'PENDING', value: '72%', icon: 'database', opacity: 0.4 },
];

const App: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [simulationState, setSimulationState] = useState<SimulationState>(SimulationState.SCANNING);
  const [estTime, setEstTime] = useState(42);

  // Simulation Logic
  useEffect(() => {
    if (simulationState !== SimulationState.SCANNING) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setSimulationState(SimulationState.COMPLETED);
          return 100;
        }
        return prev + Math.random() * 2;
      });

      setEstTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [simulationState]);

  // Update dynamic values in logs based on progress
  useEffect(() => {
    setLogs(currentLogs => 
      currentLogs.map(log => {
        if (log.id === '5') {
          return { ...log, value: `${Math.min(100, Math.floor(progress * 1.2))}%` };
        }
        if (progress > 50 && log.id === '4') {
          return { ...log, status: 'OK' as const, value: 'INTERNAL_IP: 192.168.1.1' };
        }
        return log;
      })
    );
  }, [progress]);

  const handleAbort = useCallback(() => {
    setSimulationState(SimulationState.ABORTED);
    setProgress(0);
  }, []);

  const handleOverride = useCallback(() => {
    if (simulationState === SimulationState.ABORTED || simulationState === SimulationState.COMPLETED) {
      setSimulationState(SimulationState.SCANNING);
      setProgress(0);
      setEstTime(45);
    } else {
      // Speed boost
      setProgress(prev => Math.min(99, prev + 15));
    }
  }, [simulationState]);

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden crt-overlay flex flex-col border border-primary/20">
      {/* Scanline decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-full h-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scanline"></div>
      </div>

      <TerminalHeader />

      <main className="flex-1 overflow-y-auto px-4 pt-8 pb-4 flex flex-col max-w-2xl mx-auto w-full">
        {/* Main Headline */}
        <div className="mb-10 text-center">
          <h1 className="text-primary text-3xl font-bold italic terminal-glow tracking-tighter uppercase">
            {simulationState === SimulationState.ABORTED ? 'OPERACIÓN ABORTADA' : 
             simulationState === SimulationState.COMPLETED ? 'SISTEMA COMPROMETIDO' : 
             'ANALIZANDO DISPOSITIVO...'}
          </h1>
          <div className="h-[2px] w-48 mx-auto mt-4 bg-primary/30 relative">
             <div className="absolute inset-0 bg-primary blur-sm opacity-50"></div>
          </div>
        </div>

        {/* List of actions */}
        <div className="flex flex-col space-y-2 mb-8">
          {logs.map((log) => (
            <LogItem key={log.id} entry={log} />
          ))}
        </div>

        {/* Progress Section */}
        <div className="mt-auto">
          <ProgressBar 
            progress={progress} 
            estTime={estTime} 
            isCompleted={simulationState === SimulationState.COMPLETED} 
          />
        </div>

        {/* Actions */}
        <div className="mt-6 mb-4">
          <ActionButtons 
            onAbort={handleAbort} 
            onOverride={handleOverride} 
            isAborted={simulationState === SimulationState.ABORTED}
          />
        </div>

        {/* Subtle Bottom Border/Decoration */}
        <div className="h-1 w-full bg-primary/10 mt-2"></div>
        <footer className="py-3 text-center">
          <p className="text-primary/30 text-[9px] uppercase tracking-[0.3em] font-bold">
            UNAUTHORIZED REMOTE ACCESS PROTOCOL V.4.0.2 - SECURE-LINE
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
