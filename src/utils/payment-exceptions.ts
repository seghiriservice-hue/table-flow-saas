import { AppError } from './errors';

export class InvalidPaymentTransitionException extends AppError {
  constructor(fromStatus: string, toStatus: string) {
    super(`Cannot transition payment from ${fromStatus} to ${toStatus}`, 400, 'INVALID_PAYMENT_TRANSITION');
    this.name = 'InvalidPaymentTransitionException';
  }
}

export class DuplicatePaymentException extends AppError {
  constructor(orderId: string) {
    super(`A successful payment already covers the balance for order ${orderId}`, 400, 'DUPLICATE_PAYMENT');
    this.name = 'DuplicatePaymentException';
  }
}

export class PaymentValidationException extends AppError {
  constructor(message: string) {
    super(message, 400, 'PAYMENT_VALIDATION_ERROR');
    this.name = 'PaymentValidationException';
  }
}

export class RefundAmountExceededException extends AppError {
  constructor(requested: number, maximum: number) {
    super(`Refund amount ${requested} exceeds maximum allowed ${maximum}`, 400, 'REFUND_AMOUNT_EXCEEDED');
    this.name = 'RefundAmountExceededException';
  }
}

export class PaymentAlreadyCapturedException extends AppError {
  constructor(paymentId: string) {
    super(`Payment ${paymentId} has already been captured`, 400, 'PAYMENT_ALREADY_CAPTURED');
    this.name = 'PaymentAlreadyCapturedException';
  }
}
