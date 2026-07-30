import { AppError } from './errors';

export class NotificationDeliveryException extends AppError {
  constructor(message: string) {
    super(message, 500, 'NOTIFICATION_DELIVERY_ERROR');
    this.name = 'NotificationDeliveryException';
  }
}

export class DuplicateNotificationException extends AppError {
  constructor(message: string) {
    super(message, 400, 'DUPLICATE_NOTIFICATION');
    this.name = 'DuplicateNotificationException';
  }
}

export class InvalidTemplateException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_TEMPLATE');
    this.name = 'InvalidTemplateException';
  }
}

export class NotificationExpiredException extends AppError {
  constructor(message: string) {
    super(message, 400, 'NOTIFICATION_EXPIRED');
    this.name = 'NotificationExpiredException';
  }
}

export class ChannelUnavailableException extends AppError {
  constructor(channel: string) {
    super(`Channel ${channel} is currently unavailable`, 503, 'CHANNEL_UNAVAILABLE');
    this.name = 'ChannelUnavailableException';
  }
}

export class RetryLimitExceededException extends AppError {
  constructor(notificationId: string) {
    super(`Retry limit exceeded for notification ${notificationId}`, 500, 'RETRY_LIMIT_EXCEEDED');
    this.name = 'RetryLimitExceededException';
  }
}

export class InvalidWebhookSignatureException extends AppError {
  constructor() {
    super('Invalid webhook signature', 401, 'INVALID_WEBHOOK_SIGNATURE');
    this.name = 'InvalidWebhookSignatureException';
  }
}
