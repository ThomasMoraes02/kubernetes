import { HealthStatus } from '../../domain/entities/HealthStatus';
import { IHealthRepository } from '../../domain/repositories/IHealthRepository';

export class GetHealthStatusUseCase {
  constructor(private readonly healthRepository: IHealthRepository) {}

  async execute(): Promise<HealthStatus> {
    return await this.healthRepository.getHealthStatus();
  }
}
