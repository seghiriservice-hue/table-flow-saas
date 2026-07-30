import { AppError } from './errors';

export class InvalidKitchenTransitionException extends AppError {
  constructor(fromStatus: string, toStatus: string) {
    super(`Cannot transition kitchen item/ticket from ${fromStatus} to ${toStatus}`, 400, 'INVALID_KITCHEN_TRANSITION');
    this.name = 'InvalidKitchenTransitionException';
  }
}

export class DuplicateKitchenTicketException extends AppError {
  constructor(orderId: string) {
    super(`A kitchen ticket already exists for order ${orderId}`, 400, 'DUPLICATE_KITCHEN_TICKET');
    this.name = 'DuplicateKitchenTicketException';
  }
}
