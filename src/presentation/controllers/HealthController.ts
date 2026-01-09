import { Request, Response } from 'express';
import { GetHealthStatusUseCase } from '../../application/use-cases/GetHealthStatusUseCase';
import { GetLivenessStatusUseCase } from '../../application/use-cases/GetLivenessStatusUseCase';
import { GetReadinessStatusUseCase } from '../../application/use-cases/GetReadinessStatusUseCase';

export class HealthController {
  constructor(
    private readonly getHealthStatusUseCase: GetHealthStatusUseCase,
    private readonly getLivenessStatusUseCase: GetLivenessStatusUseCase,
    private readonly getReadinessStatusUseCase: GetReadinessStatusUseCase,
  ) {}

  async getHealth(_req: Request, res: Response): Promise<void> {
    try {
      const healthStatus = await this.getHealthStatusUseCase.execute();
      const statusCode = healthStatus.status === 'healthy' ? 200 : 503;
      res.status(statusCode).json(healthStatus);
    } catch (error) {
      res.status(503).json({
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date(),
      });
    }
  }

  async getLiveness(_req: Request, res: Response): Promise<void> {
    try {
      const livenessStatus = await this.getLivenessStatusUseCase.execute();
      const statusCode = livenessStatus.status === 'ok' ? 200 : 500;
      res.status(statusCode).json(livenessStatus);
    } catch (error) {
      res.status(500).json({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date(),
      });
    }
  }

  async getReadiness(_req: Request, res: Response): Promise<void> {
    try {
      const readinessStatus = await this.getReadinessStatusUseCase.execute();
      const statusCode = readinessStatus.status === 'ok' ? 200 : 503;
      res.status(statusCode).json(readinessStatus);
    } catch (error) {
      res.status(503).json({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date(),
      });
    }
  }
}
