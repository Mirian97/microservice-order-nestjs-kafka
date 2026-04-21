import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPICS } from 'src/shared/topics';
import { PaymentCompletedDto } from './dto/payment-completed.dto';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @MessagePattern(KAFKA_TOPICS.PAYMENT_COMPLETED)
  handlePaymentCompleted(@Payload() message: { value: PaymentCompletedDto }) {
    const payment = message.value;
    console.log('📥 Received payment.completed:', payment);
    this.notificationsService.sendNotification(payment);
  }
}
