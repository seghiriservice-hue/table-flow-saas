import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { Payment, Refund } from '../models/payment.model';
import { paymentSchema, refundSchema } from '../schemas/payment.schema';
import { logger } from '@/utils/logger';

export class PaymentRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<Payment | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('payments')
        .select(`*, refunds (*)`)
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') logger.error('Error fetching payment', error);
        return null;
      }
      return this.mapPayment(data);
    } catch (e) {
      logger.error('Unexpected error fetching payment by id', e);
      return null;
    }
  }

  async findByOrderIdAndTenant(orderId: string, tenantId: string): Promise<Payment[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('payments')
        .select(`*, refunds (*)`)
        .eq('order_id', orderId)
        .eq('tenant_id', tenantId)
        .order('created_at', { ascending: true });

      if (error || !data) return [];
      
      return data.map(d => this.mapPayment(d)).filter((p): p is Payment => p !== null);
    } catch (e) {
      logger.error('Unexpected error fetching payments by order', e);
      return [];
    }
  }

  async listByTenant(tenantId: string, limit = 50): Promise<Payment[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('payments')
        .select(`*, refunds (*)`)
        .eq('tenant_id', tenantId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data) return [];
      return data.map(d => this.mapPayment(d)).filter((p): p is Payment => p !== null);
    } catch (e) {
      logger.error('Unexpected error listing payments', e);
      return [];
    }
  }

  async create(paymentPayload: any): Promise<Payment | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('payments')
        .insert(paymentPayload)
        .select('*')
        .single();
        
      if (error || !data) {
        logger.error('Failed to create payment', error);
        return null;
      }
      return this.mapPayment({ ...data, refunds: [] });
    } catch (e) {
      logger.error('Error creating payment', e);
      return null;
    }
  }

  async updateStatus(id: string, tenantId: string, status: string): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { error } = await supabase
        .from('payments')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('tenant_id', tenantId);

      return !error;
    } catch (e) {
      logger.error('Error updating payment status', e);
      return false;
    }
  }

  async createRefund(refundPayload: any): Promise<Refund | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('refunds')
        .insert(refundPayload)
        .select('*')
        .single();
        
      if (error || !data) {
        logger.error('Failed to create refund', error);
        return null;
      }
      
      const parsed = refundSchema.safeParse(data);
      return parsed.success ? parsed.data : null;
    } catch (e) {
      logger.error('Error creating refund', e);
      return null;
    }
  }

  private mapPayment(data: any): Payment | null {
    if (!data) return null;
    const parsedPayment = paymentSchema.safeParse(data);
    if (!parsedPayment.success) {
      logger.warn('Payment validation failed', parsedPayment.error);
      return null;
    }
    
    const payment: Payment = parsedPayment.data;
    
    if (data.refunds && Array.isArray(data.refunds)) {
      payment.refunds = data.refunds.map((refund: any) => {
        const parsedRefund = refundSchema.safeParse(refund);
        return parsedRefund.success ? parsedRefund.data : null;
      }).filter((r): r is Refund => r !== null);
    } else {
      payment.refunds = [];
    }
    
    return payment;
  }
}
