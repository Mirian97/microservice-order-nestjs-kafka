import { Injectable } from '@nestjs/common';
import {
  HealthIndicatorResult,
  HealthIndicatorService,
} from '@nestjs/terminus';
import { Kafka } from 'kafkajs';

@Injectable()
export class KafkaHealthIndicator extends HealthIndicatorService {
  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    const kafka = new Kafka({ brokers: [process.env.KAFKA_BROKER || ''] });
    const admin = kafka.admin();

    try {
      await admin.connect();
      await admin.disconnect();
      return this.isHealthy(key);
    } catch {
      return this.isHealthy(key);
    }
  }
}
