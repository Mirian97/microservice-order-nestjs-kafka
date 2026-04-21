import { Injectable } from '@nestjs/common';
import { KafkaProducerService } from 'src/kafka/kafka-producer.service';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { OrderCreatedDto } from './dto/order-created.dto';
import { OrderRepository } from './orders.repository';

@Injectable()
export class OrdersService {
  constructor(
    private readonly repo: OrderRepository,
    private readonly kafkaProducer: KafkaProducerService,
  ) {}

  processNewOrder({ orderId, ...order }: OrderCreatedDto) {
    console.log('📝 Processing new order:', orderId);

    this.repo.save(orderId, {
      ...order,
      status: 'received',
      verified: false,
    });

    const verifiedOrder: unknown = this.repo.update(orderId, {
      status: 'verified',
      verified: true,
    });

    console.log('✅ Order verified, publishing event...');

    this.kafkaProducer.emit(KAFKA_TOPICS.ORDER_VERIFIED, {
      ...order,
      verified: true,
    });

    return verifiedOrder;
  }
}
