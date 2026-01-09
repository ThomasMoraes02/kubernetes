import { AppInfo } from '../entities/AppInfo';

export interface IAppInfoRepository {
  getAppInfo(): AppInfo;
}
