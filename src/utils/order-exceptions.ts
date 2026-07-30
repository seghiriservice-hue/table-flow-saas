import { AppError } from './errors';

export class InvalidOrderTransitionException extends AppError {
  constructor(fromStatus: string, toStatus: string) {
    super(`Cannot transition order from ${fromStatus} to ${toStatus}`, 400, 'INVALID_TRANSITION');
    this.name = 'InvalidOrderTransitionException';
  }
}

export class OrderValidationException extends AppError {
  constructor(message: string) {
    super(message, 400, 'ORDER_VALIDATION_ERROR');
    this.name = 'OrderValidationException';
  }
}
