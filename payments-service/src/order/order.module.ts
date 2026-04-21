import { Module } from '@nestjs/common';
import { KafkaModule } from 'src/kafka/kafka.module';
import { OrdersController } from './order.controller';

@Module({
  controllers: [OrdersController],
  imports: [KafkaModule],
})
export class OrdersModule {}
