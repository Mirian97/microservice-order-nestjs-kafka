import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  @MessagePattern(KAFKA_TOPICS.PAYMENT_COMPLETED)
  handlePaymentCompleted(@Payload() message: { value: CreateOrderDto }) {
    console.log('Sending notification for payment:', message.value);
  }
}
