import { Injectable } from '@nestjs/common';
import { KafkaProducerService } from 'src/kafka/kafka-producer.service';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { OrderVerifiedDto } from './dto/order-verified.dto';
import { PaymentRepository } from './payment.repository';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly repo: PaymentRepository,
    private readonly kafkaProducer: KafkaProducerService,
  ) {}

  processPayment(order: OrderVerifiedDto) {
    console.log('💳 Processing payment for order:', order.orderId);
    const success = Math.random() > 0.05;
    const paymentResults = {
      orderId: order.orderId,
      userId: order.userId,
      amount: order.amount,
      status: success ? 'success' : 'failed',
      timestamp: Date.now(),
    };
    this.repo.save(order.orderId, paymentResults);
    console.log('📤 Publishing payment.completed event...');
    this.kafkaProducer.emit(KAFKA_TOPICS.PAYMENT_COMPLETED, paymentResults);
    return paymentResults;
  }
}
