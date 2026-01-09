import { Router } from 'express';
import { AppInfoController } from '../controllers/AppInfoController';
import { HealthController } from '../controllers/HealthController';
import { GetAppInfoUseCase } from '../../application/use-cases/GetAppInfoUseCase';
import { GetHealthStatusUseCase } from '../../application/use-cases/GetHealthStatusUseCase';
import { GetLivenessStatusUseCase } from '../../application/use-cases/GetLivenessStatusUseCase';
import { GetReadinessStatusUseCase } from '../../application/use-cases/GetReadinessStatusUseCase';
import { AppInfoRepository } from '../../infrastructure/repositories/AppInfoRepository';
import { HealthRepository } from '../../infrastructure/repositories/HealthRepository';

const appInfoRepository = new AppInfoRepository();
const healthRepository = new HealthRepository();

const getAppInfoUseCase = new GetAppInfoUseCase(appInfoRepository);
const getHealthStatusUseCase = new GetHealthStatusUseCase(healthRepository);
const getLivenessStatusUseCase = new GetLivenessStatusUseCase(healthRepository);
const getReadinessStatusUseCase = new GetReadinessStatusUseCase(healthRepository);

const appInfoController = new AppInfoController(getAppInfoUseCase);
const healthController = new HealthController(
  getHealthStatusUseCase,
  getLivenessStatusUseCase,
  getReadinessStatusUseCase,
);

export class Routes {
  static setup(): Router {
    const router = Router();

    router.get('/health', (req, res) => healthController.getHealth(req, res));
    router.get('/healthz', (req, res) => healthController.getLiveness(req, res));
    router.get('/readyz', (req, res) => healthController.getReadiness(req, res));

    router.get('/api/info', (req, res) => appInfoController.getInfo(req, res));
    router.get('/api/env', (req, res) => appInfoController.getInfo(req, res));

    return router;
  }
}
