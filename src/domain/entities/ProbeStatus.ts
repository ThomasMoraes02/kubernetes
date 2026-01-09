export interface ProbeStatus {
  status: 'ok' | 'error';
  timestamp: Date;
  uptime: number;
}
