import { Injectable } from '@nestjs/common';

@Injectable()
export class OrderRepository {
  private orders = new Map<string, any>();

  save(orderId: string, data: any) {
    this.orders.set(orderId, data);
  }

  find(orderId: string): any {
    return this.orders.get(orderId);
  }

  update(orderId: string, updates: any): any {
    const existing: unknown = this.orders.get(orderId);
    if (!existing) return;

    const updated: unknown = {
      ...existing,
      ...updates,
    };
    this.orders.set(orderId, updated);
    return updated;
  }
}
