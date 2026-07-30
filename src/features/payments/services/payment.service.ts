import 'server-only';
import { PaymentRepository } from '../repositories/payment.repository';
import { Payment, PaymentMethod, PaymentStatus } from '../models/payment.model';
import { Invoice } from '../models/invoice.model';
import { 
  InvalidPaymentTransitionException, 
  DuplicatePaymentException, 
  PaymentValidationException, 
  RefundAmountExceededException, 
  PaymentAlreadyCapturedException 
} from '@/utils/payment-exceptions';
import { InactiveEntityException } from '@/utils/domain-exceptions';
import { orderService } from '@/features/orders/services/order.service';

const paymentRepo = new PaymentRepository();

const validTransitions: Record<PaymentStatus, PaymentStatus[]> = {
  'PENDING': ['AUTHORIZED', 'CAPTURED', 'FAILED'],
  'AUTHORIZED': ['CAPTURED', 'FAILED'],
  'CAPTURED': ['REFUNDED'],
  'FAILED': [],
  'REFUNDED': []
};

export class PaymentService {
  async getPaymentContext(orderId: string, tenantId: string): Promise<Invoice> {
    // Requires an order to exist
    const orderContext = await orderService.getOrderContext(orderId, tenantId);
    
    const payments = await paymentRepo.findByOrderIdAndTenant(orderId, tenantId);
    
    const totalAmountDue = orderContext.summary.total;
    
    let totalPaid = 0;
    let totalRefunded = 0;
    
    payments.forEach(p => {
      if (p.status === 'CAPTURED') {
        totalPaid += Number(p.amount);
      }
      p.refunds?.forEach(r => {
        if (r.status === 'PROCESSED') {
          totalRefunded += Number(r.amount);
        }
      });
    });
    
    const balanceRemaining = totalAmountDue - totalPaid + totalRefunded;
    const isFullyPaid = balanceRemaining <= 0;
    
    return {
      tenant_id: tenantId,
      orderContext,
      payments,
      totalAmountDue,
      totalPaid,
      totalRefunded,
      balanceRemaining,
      isFullyPaid
    };
  }

  async createPayment(tenantId: string, orderId: string, amount: number, method: PaymentMethod, currency: string = 'USD'): Promise<Payment> {
    if (amount <= 0) {
      throw new PaymentValidationException('Payment amount must be greater than zero.');
    }
    
    const invoice = await this.getPaymentContext(orderId, tenantId);
    
    if (invoice.isFullyPaid) {
      throw new DuplicatePaymentException(orderId);
    }
    
    // Allow partial payments, but cap at balance due to prevent overpayment logic complication at creation
    const finalAmount = amount > invoice.balanceRemaining ? invoice.balanceRemaining : amount;
    
    const payload = {
      tenant_id: tenantId,
      order_id: orderId,
      amount: finalAmount,
      currency,
      method,
      status: 'PENDING'
    };
    
    const payment = await paymentRepo.create(payload);
    if (!payment) throw new Error('Database failure creating payment');
    
    return payment;
  }
  
  async authorizePayment(paymentId: string, tenantId: string): Promise<void> {
    await this.updateStatus(paymentId, tenantId, 'AUTHORIZED');
  }

  async capturePayment(paymentId: string, tenantId: string): Promise<void> {
    const payment = await paymentRepo.findByIdAndTenant(paymentId, tenantId);
    if (!payment) throw new InactiveEntityException('Payment');
    
    if (payment.status === 'CAPTURED') {
      throw new PaymentAlreadyCapturedException(paymentId);
    }
    
    await this.updateStatus(paymentId, tenantId, 'CAPTURED');
    
    // Automatically trigger Order Paid status if balance is 0
    const invoice = await this.getPaymentContext(payment.order_id, tenantId);
    if (invoice.isFullyPaid) {
      try {
        await orderService.updateOrderStatus(payment.order_id, tenantId, 'PAID');
      } catch (e) {
        // Log & swallow order transition failure to not crash payment capture
      }
    }
  }
  
  async markPaid(tenantId: string, orderId: string, method: PaymentMethod, amount: number): Promise<Payment> {
     const payment = await this.createPayment(tenantId, orderId, amount, method, 'USD');
     await this.capturePayment(payment.id, tenantId);
     return (await paymentRepo.findByIdAndTenant(payment.id, tenantId)) as Payment;
  }

  async cancelPayment(paymentId: string, tenantId: string): Promise<void> {
    await this.updateStatus(paymentId, tenantId, 'FAILED');
  }

  async refundPayment(paymentId: string, tenantId: string, amount: number, reason?: string): Promise<void> {
    const payment = await paymentRepo.findByIdAndTenant(paymentId, tenantId);
    if (!payment) throw new InactiveEntityException('Payment');
    
    if (payment.status !== 'CAPTURED') {
      throw new PaymentValidationException('Only captured payments can be refunded.');
    }
    
    let alreadyRefunded = 0;
    payment.refunds?.forEach(r => {
       if (r.status === 'PROCESSED') alreadyRefunded += Number(r.amount);
    });
    
    const maximumRefundable = Number(payment.amount) - alreadyRefunded;
    
    if (amount > maximumRefundable) {
      throw new RefundAmountExceededException(amount, maximumRefundable);
    }
    
    const refundPayload = {
      tenant_id: tenantId,
      payment_id: paymentId,
      amount,
      reason: reason || null,
      status: 'PROCESSED' // In a real system this goes to a gateway, but here we process immediately
    };
    
    const refund = await paymentRepo.createRefund(refundPayload);
    if (!refund) throw new Error('Database failure creating refund');
    
    if (amount === maximumRefundable && payment.refunds?.length === 0) {
       await this.updateStatus(paymentId, tenantId, 'REFUNDED');
    }
  }

  private async updateStatus(paymentId: string, tenantId: string, newStatus: PaymentStatus): Promise<void> {
    const payment = await paymentRepo.findByIdAndTenant(paymentId, tenantId);
    if (!payment) throw new InactiveEntityException('Payment');
    
    const allowedNext = validTransitions[payment.status];
    if (!allowedNext.includes(newStatus)) {
      throw new InvalidPaymentTransitionException(payment.status, newStatus);
    }
    
    const success = await paymentRepo.updateStatus(paymentId, tenantId, newStatus);
    if (!success) throw new Error('Failed to update payment status');
  }
}

export const paymentService = new PaymentService();
