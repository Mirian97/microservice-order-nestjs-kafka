import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentRepository {
  private payments = new Map<string, any>();

  save(orderId: string, data: any) {
    this.payments.set(orderId, data);
  }

  find(orderId: string): any {
    return this.payments.get(orderId);
  }
}
