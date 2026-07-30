import { Payment } from './payment.model';
import { OrderContext } from '@/features/orders/models/order.model';

export interface Invoice {
  tenant_id: string;
  orderContext: OrderContext;
  payments: Payment[];
  totalAmountDue: number;
  totalPaid: number;
  totalRefunded: number;
  balanceRemaining: number;
  isFullyPaid: boolean;
}
