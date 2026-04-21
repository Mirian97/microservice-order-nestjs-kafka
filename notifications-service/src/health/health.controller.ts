import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { KafkaHealthIndicator } from './kafka.health';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private kafkaHeath: KafkaHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  @HealthCheck()
  check() {
    return this.health.check([async () => this.kafkaHeath.isHealthy('kafka')]);
  }
}
