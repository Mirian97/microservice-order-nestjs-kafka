export class PaymentCompletedDto {
  orderId: string;
  userId: string;
  amount: number;
  status: 'success' | 'failed';
  timestamp: number;
}
