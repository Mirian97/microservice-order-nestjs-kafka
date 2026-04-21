import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class KafkaProducerService {
  constructor(
    @Inject('KAFKA_SERVICE')
    private readonly kakfaClient: ClientKafka,
  ) {}

  emit(topic: string, message: any) {
    return this.kakfaClient.emit(topic, message);
  }

  async onModuleInit() {
    await this.kakfaClient.connect();
  }
}
