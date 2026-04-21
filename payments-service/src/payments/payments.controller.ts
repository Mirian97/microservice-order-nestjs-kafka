import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { OrderVerifiedDto } from './dto/order-verified.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @MessagePattern(KAFKA_TOPICS.ORDER_VERIFIED)
  andleOrderVerified(@Payload() message: { value: OrderVerifiedDto }) {
    const order = message.value;
    console.log('📥 Received order.verified:', order);
    this.paymentsService.processPayment(order);
  }
}
