import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { KitchenTicket, KitchenTicketItem } from '../models/kitchen.model';
import { kitchenTicketSchema, kitchenTicketItemSchema } from '../schemas/kitchen.schema';
import { logger } from '@/utils/logger';

export class KitchenRepository {
  async findByIdAndTenant(id: string, tenantId: string): Promise<KitchenTicket | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('kitchen_tickets')
        .select(`
          *,
          prep_items (*)
        `)
        .eq('id', id)
        .eq('tenant_id', tenantId)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') logger.error('Error fetching kitchen ticket', error);
        return null;
      }
      
      return this.mapTicket(data);
    } catch (e) {
      logger.error('Unexpected error in KitchenRepository', e);
      return null;
    }
  }

  async findByOrderAndTenant(orderId: string, tenantId: string): Promise<KitchenTicket | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('kitchen_tickets')
        .select(`
          *,
          prep_items (*)
        `)
        .eq('order_id', orderId)
        .eq('tenant_id', tenantId)
        .single();

      if (error) return null;
      return this.mapTicket(data);
    } catch (e) {
      logger.error('Unexpected error fetching kitchen ticket by order', e);
      return null;
    }
  }

  async findActiveTickets(tenantId: string): Promise<KitchenTicket[]> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('kitchen_tickets')
        .select(`
          *,
          prep_items (*)
        `)
        .eq('tenant_id', tenantId)
        .in('status', ['QUEUED', 'PREPARING', 'READY'])
        .order('created_at', { ascending: true });

      if (error || !data) return [];

      return data.map(d => this.mapTicket(d)).filter((t): t is KitchenTicket => t !== null);
    } catch (e) {
      logger.error('Unexpected error fetching active tickets', e);
      return [];
    }
  }

  async create(ticketPayload: any, itemsPayload: any[]): Promise<KitchenTicket | null> {
    try {
      const supabase = await createClient();
      const { data: ticketData, error: ticketError } = await supabase
        .from('kitchen_tickets')
        .insert(ticketPayload)
        .select('*')
        .single();
        
      if (ticketError || !ticketData) {
        logger.error('Failed to create kitchen ticket', ticketError);
        return null;
      }
      
      const itemsToInsert = itemsPayload.map(i => ({ ...i, ticket_id: ticketData.id }));
      
      if (itemsToInsert.length > 0) {
        const { error: itemsError } = await supabase
          .from('prep_items')
          .insert(itemsToInsert);
          
        if (itemsError) {
          logger.error('Failed to create prep items', itemsError);
        }
      }

      return await this.findByIdAndTenant(ticketData.id, ticketData.tenant_id);
    } catch (e) {
      logger.error('Error creating kitchen ticket', e);
      return null;
    }
  }

  async updateTicketStatus(id: string, tenantId: string, status: string, completedAt: string | null = null): Promise<boolean> {
    try {
      const supabase = await createClient();
      const payload: any = { status, updated_at: new Date().toISOString() };
      if (completedAt) payload.completed_at = completedAt;

      const { error } = await supabase
        .from('kitchen_tickets')
        .update(payload)
        .eq('id', id)
        .eq('tenant_id', tenantId);

      return !error;
    } catch (e) {
      logger.error('Error updating kitchen ticket status', e);
      return false;
    }
  }
  
  async updatePrepItemStatus(itemId: string, tenantId: string, status: string): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { error } = await supabase
        .from('prep_items')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', itemId)
        .eq('tenant_id', tenantId);

      return !error;
    } catch (e) {
      logger.error('Error updating prep item status', e);
      return false;
    }
  }

  private mapTicket(data: any): KitchenTicket | null {
    if (!data) return null;
    const parsedTicket = kitchenTicketSchema.safeParse(data);
    if (!parsedTicket.success) return null;
    
    const ticket: KitchenTicket = parsedTicket.data;
    
    if (data.prep_items && Array.isArray(data.prep_items)) {
      ticket.items = data.prep_items.map((item: any) => {
        const parsedItem = kitchenTicketItemSchema.safeParse(item);
        return parsedItem.success ? parsedItem.data : null;
      }).filter((i): i is KitchenTicketItem => i !== null);
    } else {
      ticket.items = [];
    }
    
    return ticket;
  }
}
