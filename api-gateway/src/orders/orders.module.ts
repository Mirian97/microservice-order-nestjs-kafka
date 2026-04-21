import { Module } from '@nestjs/common';
import { KafkaModule } from 'src/kafka/kafka.module';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
  imports: [KafkaModule],
})
export class OrdersModule {}
