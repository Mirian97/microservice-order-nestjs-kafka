import { Module } from '@nestjs/common';
import { KafkaModule } from 'src/kafka/kafka.module';
import { OrdersController } from './orders.controller';
import { OrderRepository } from './orders.repository';
import { OrdersService } from './orders.service';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderRepository],
  imports: [KafkaModule],
})
export class OrdersModule {}
