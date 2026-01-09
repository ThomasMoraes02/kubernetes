import { Request, Response } from 'express';
import { GetAppInfoUseCase } from '../../application/use-cases/GetAppInfoUseCase';

export class AppInfoController {
  constructor(private readonly getAppInfoUseCase: GetAppInfoUseCase) {}

  async getInfo(_req: Request, res: Response): Promise<void> {
    try {
      const appInfo = this.getAppInfoUseCase.execute();
      res.status(200).json(appInfo);
    } catch (error) {
      res.status(500).json({
        error: 'Failed to get app info',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
}
