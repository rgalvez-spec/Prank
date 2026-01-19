
export interface LogEntry {
  id: string;
  label: string;
  status: 'OK' | 'BUSCANDO' | 'LOCALIZADO' | 'PENDING' | 'ERROR';
  value?: string;
  icon: string;
  opacity: number;
}

export enum SimulationState {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  COMPLETED = 'COMPLETED',
  ABORTED = 'ABORTED'
}
