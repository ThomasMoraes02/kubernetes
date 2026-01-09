import { AppInfo } from '../../domain/entities/AppInfo';
import { IAppInfoRepository } from '../../domain/repositories/IAppInfoRepository';

export class GetAppInfoUseCase {
  constructor(private readonly appInfoRepository: IAppInfoRepository) {}

  execute(): AppInfo {
    return this.appInfoRepository.getAppInfo();
  }
}
