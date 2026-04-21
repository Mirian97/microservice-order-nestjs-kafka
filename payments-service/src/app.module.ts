import { Module } from '@nestjs/common';

import { HealthModule } from './health/health.module';
import { KafkaModule } from './kafka/kafka.module';
import { OrdersModule } from './order/order.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [KafkaModule, OrdersModule, PaymentsModule, HealthModule],
})
export class AppModule {}
