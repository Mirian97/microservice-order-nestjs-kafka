import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { KafkaModule } from './kafka/kafka.module';
import { NotificationsModule } from './notifications/notifications.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [KafkaModule, OrdersModule, NotificationsModule, HealthModule],
})
export class AppModule {}
