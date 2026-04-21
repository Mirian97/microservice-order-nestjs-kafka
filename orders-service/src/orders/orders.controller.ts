import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { OrderCreatedDto } from './dto/order-created.dto';
import { OrdersService } from './orders.service';

@Controller()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @MessagePattern(KAFKA_TOPICS.ORDER_CREATED)
  async handleOrderCreated(@Payload() message: { value: OrderCreatedDto }) {
    const order = message.value;

    console.log('📥 Received order.created:', order);

    await this.ordersService.processNewOrder(order);
  }
}
