import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KafkaProducerService } from 'src/kafka/kafka-producer.service';
import { OrderVerifiedDto } from 'src/payments/dto/order-verified.dto';
import { KAFKA_TOPICS } from 'src/shared/topics';

@Controller()
export class OrdersController {
  constructor(private readonly kafkaProducer: KafkaProducerService) {}

  @MessagePattern(KAFKA_TOPICS.ORDER_VERIFIED)
  handleOrderVerified(@Payload() message: { value: OrderVerifiedDto }) {
    console.log('Processing payment for:', message.value.orderId);

    this.kafkaProducer.emit(KAFKA_TOPICS.PAYMENT_COMPLETED, {
      orderId: message.value.orderId,
      status: 'success',
    });
  }
}
