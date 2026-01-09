import { ProbeStatus } from '../../domain/entities/ProbeStatus';
import { IHealthRepository } from '../../domain/repositories/IHealthRepository';

export class GetReadinessStatusUseCase {
  constructor(private readonly healthRepository: IHealthRepository) {}

  async execute(): Promise<ProbeStatus> {
    return await this.healthRepository.getReadinessStatus();
  }
}
