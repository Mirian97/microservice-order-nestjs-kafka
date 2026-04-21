import { Injectable } from '@nestjs/common';
import { KafkaProducerService } from 'src/kafka/kafka-producer.service';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly kafkaProducer: KafkaProducerService) {}

  createOrder(orderData: CreateOrderDto) {
    this.kafkaProducer.emit(KAFKA_TOPICS.ORDER_CREATED, orderData);

    return {
      status: 'queued',
      message: 'Order created event published to Kafka',
      order: orderData,
    };
  }
}
