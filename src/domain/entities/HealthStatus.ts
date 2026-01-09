export interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  checks: HealthCheck[];
  timestamp: Date;
}

export interface HealthCheck {
  name: string;
  status: 'pass' | 'fail';
  message?: string;
}
