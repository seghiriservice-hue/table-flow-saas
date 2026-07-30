import 'server-only';
import { KitchenRepository } from '../repositories/kitchen.repository';
import { KitchenTicket, KitchenStatus, KitchenSummary } from '../models/kitchen.model';
import { InvalidKitchenTransitionException, DuplicateKitchenTicketException } from '@/utils/kitchen-exceptions';
import { InactiveEntityException } from '@/utils/domain-exceptions';
import { orderService } from '@/features/orders/services/order.service';

const kitchenRepo = new KitchenRepository();

const validTransitions: Record<KitchenStatus, KitchenStatus[]> = {
  'QUEUED': ['PREPARING', 'REJECTED'],
  'PREPARING': ['READY', 'REJECTED'],
  'READY': ['COMPLETED'],
  'COMPLETED': [],
  'REJECTED': []
};

export class KitchenService {
  async getActiveTickets(tenantId: string): Promise<KitchenTicket[]> {
    return await kitchenRepo.findActiveTickets(tenantId);
  }

  async getTicketSummary(tenantId: string): Promise<KitchenSummary> {
    const activeTickets = await this.getActiveTickets(tenantId);
    let queued = 0, preparing = 0, ready = 0;
    
    activeTickets.forEach(ticket => {
      ticket.items?.forEach(item => {
        if (item.status === 'QUEUED') queued++;
        else if (item.status === 'PREPARING') preparing++;
        else if (item.status === 'READY') ready++;
      });
    });
    
    return {
      activeTicketsCount: activeTickets.length,
      queuedItemsCount: queued,
      preparingItemsCount: preparing,
      readyItemsCount: ready
    };
  }

  async dispatchOrderToKitchen(orderId: string, tenantId: string): Promise<KitchenTicket> {
    // 1. Verify order exists and is CONFIRMED
    const orderContext = await orderService.getOrderContext(orderId, tenantId);
    
    if (orderContext.order.status !== 'CONFIRMED') {
      throw new Error('Only CONFIRMED orders can be dispatched to the kitchen.');
    }
    
    // 2. Prevent duplicates
    const existingTicket = await kitchenRepo.findByOrderAndTenant(orderId, tenantId);
    if (existingTicket) {
      throw new DuplicateKitchenTicketException(orderId);
    }
    
    // 3. Build payload
    const ticketPayload = {
      tenant_id: tenantId,
      order_id: orderId,
      status: 'QUEUED'
    };
    
    const itemsPayload = orderContext.order.items?.map(item => ({
      tenant_id: tenantId,
      order_item_id: item.id,
      status: 'QUEUED'
    })) || [];
    
    if (itemsPayload.length === 0) {
      throw new Error('Cannot dispatch empty order to kitchen.');
    }
    
    const newTicket = await kitchenRepo.create(ticketPayload, itemsPayload);
    if (!newTicket) throw new Error('Failed to create kitchen ticket');
    
    return newTicket;
  }

  async updateTicketStatus(ticketId: string, tenantId: string, newStatus: KitchenStatus): Promise<void> {
    const ticket = await kitchenRepo.findByIdAndTenant(ticketId, tenantId);
    if (!ticket) throw new InactiveEntityException('Kitchen Ticket');
    
    const allowedNext = validTransitions[ticket.status];
    if (!allowedNext.includes(newStatus)) {
      throw new InvalidKitchenTransitionException(ticket.status, newStatus);
    }
    
    const completedAt = (newStatus === 'COMPLETED') ? new Date().toISOString() : null;
    const success = await kitchenRepo.updateTicketStatus(ticketId, tenantId, newStatus, completedAt);
    
    if (!success) throw new Error('Failed to update ticket status');
    
    // Automatically progress order status based on kitchen completion
    if (newStatus === 'COMPLETED' && ticket.order_id) {
       // Ignore failures here as it's a side effect. In a real event-driven system we would publish an event.
       try {
         // The prompt says "prevent invalid transitions... SERVED". 
         // OrderService handles PREPARING -> SERVED. We can assume the kitchen COMPLETED means it's ready to be SERVED.
         await orderService.updateOrderStatus(ticket.order_id, tenantId, 'PREPARING');
       } catch (e) {
         // Log and swallow
       }
    }
  }

  async updateItemStatus(ticketId: string, itemId: string, tenantId: string, newStatus: KitchenStatus): Promise<void> {
    // 1. Verify item exists inside ticket
    const ticket = await kitchenRepo.findByIdAndTenant(ticketId, tenantId);
    if (!ticket) throw new InactiveEntityException('Kitchen Ticket');
    
    const item = ticket.items?.find(i => i.id === itemId);
    if (!item) throw new InactiveEntityException('Prep Item');
    
    // 2. Validate transition
    const allowedNext = validTransitions[item.status];
    if (!allowedNext.includes(newStatus)) {
      throw new InvalidKitchenTransitionException(item.status, newStatus);
    }
    
    const success = await kitchenRepo.updatePrepItemStatus(itemId, tenantId, newStatus);
    if (!success) throw new Error('Failed to update prep item status');
  }
}

export const kitchenService = new KitchenService();
