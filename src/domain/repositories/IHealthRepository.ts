import { HealthStatus } from '../entities/HealthStatus';
import { ProbeStatus } from '../entities/ProbeStatus';

export interface IHealthRepository {
  getHealthStatus(): Promise<HealthStatus>;
  getLivenessStatus(): Promise<ProbeStatus>;
  getReadinessStatus(): Promise<ProbeStatus>;
}
