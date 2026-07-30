import { AppError } from './errors';

export class TenantMismatchException extends AppError {
  constructor(message = 'Resource belongs to a different tenant') {
    super(message, 403, 'TENANT_MISMATCH');
    this.name = 'TenantMismatchException';
  }
}

export class InactiveEntityException extends AppError {
  constructor(entityName: string, message?: string) {
    super(message || `${entityName} is not active`, 400, 'INACTIVE_ENTITY');
    this.name = 'InactiveEntityException';
  }
}

export class ExpiredEntityException extends AppError {
  constructor(entityName: string, message?: string) {
    super(message || `${entityName} has expired`, 400, 'EXPIRED_ENTITY');
    this.name = 'ExpiredEntityException';
  }
}
