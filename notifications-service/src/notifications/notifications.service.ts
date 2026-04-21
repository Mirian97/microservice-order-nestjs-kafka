import { Injectable } from '@nestjs/common';
import { PaymentCompletedDto } from './dto/payment-completed.dto';
import { NotificationRepository } from './notification.repository';

@Injectable()
export class NotificationsService {
  constructor(private readonly repo: NotificationRepository) {}

  sendNotification(payment: PaymentCompletedDto) {
    const message =
      payment.status === 'success'
        ? `🎉 Payment successful! Order ${payment.orderId} has been paid.`
        : `⚠️ Payment failed for order ${payment.orderId}. Please retry.`;
    const record = {
      orderId: payment.orderId,
      userId: payment.userId,
      amount: payment.amount,
      status: payment.status,
      message,
      sentAt: Date.now(),
    };
    this.repo.save(record);
    console.log('📨 Notification sent:', message);
  }
}
