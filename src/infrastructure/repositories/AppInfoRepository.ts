import { AppInfo } from '../../domain/entities/AppInfo';
import { IAppInfoRepository } from '../../domain/repositories/IAppInfoRepository';
import { config } from '../config/config';

export class AppInfoRepository implements IAppInfoRepository {
  private startTime: number;

  constructor() {
    this.startTime = Date.now();
  }

  getAppInfo(): AppInfo {
    const uptime = Date.now() - this.startTime;

    return {
      name: config.app.name,
      version: config.app.version,
      environment: config.app.environment,
      message: config.app.message,
      author: config.app.author,
      clusterName: config.kubernetes.clusterName,
      namespace: config.kubernetes.namespace,
      uptime,
      timestamp: new Date(),
    };
  }
}
