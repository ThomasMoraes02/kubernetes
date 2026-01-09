import { HealthStatus, HealthCheck } from '../../domain/entities/HealthStatus';
import { ProbeStatus } from '../../domain/entities/ProbeStatus';
import { IHealthRepository } from '../../domain/repositories/IHealthRepository';

export class HealthRepository implements IHealthRepository {
  private startTime: number;
  private isReady: boolean;

  constructor() {
    this.startTime = Date.now();
    this.isReady = false;
    
    setTimeout(() => {
      this.isReady = true;
    }, 5000);
  }

  async getHealthStatus(): Promise<HealthStatus> {
    const checks: HealthCheck[] = [
      {
        name: 'api',
        status: 'pass',
        message: 'API is operational',
      },
      {
        name: 'memory',
        status: this.checkMemory() ? 'pass' : 'fail',
        message: `Memory usage: ${this.getMemoryUsage()}`,
      },
      {
        name: 'uptime',
        status: 'pass',
        message: `Uptime: ${this.getUptime()}ms`,
      },
    ];

    const allHealthy = checks.every((check) => check.status === 'pass');

    return {
      status: allHealthy ? 'healthy' : 'unhealthy',
      checks,
      timestamp: new Date(),
    };
  }

  async getLivenessStatus(): Promise<ProbeStatus> {
    return {
      status: 'ok',
      timestamp: new Date(),
      uptime: this.getUptime(),
    };
  }

  async getReadinessStatus(): Promise<ProbeStatus> {
    return {
      status: this.isReady ? 'ok' : 'error',
      timestamp: new Date(),
      uptime: this.getUptime(),
    };
  }

  private getUptime(): number {
    return Date.now() - this.startTime;
  }

  private checkMemory(): boolean {
    const usage = process.memoryUsage();
    const maxHeapSize = 500 * 1024 * 1024;
    return usage.heapUsed < maxHeapSize;
  }

  private getMemoryUsage(): string {
    const usage = process.memoryUsage();
    return `${Math.round(usage.heapUsed / 1024 / 1024)}MB / ${Math.round(usage.heapTotal / 1024 / 1024)}MB`;
  }
}
