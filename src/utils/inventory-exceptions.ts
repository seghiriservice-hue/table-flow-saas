import { AppError } from './errors';

export class InsufficientStockException extends AppError {
  constructor(ingredientId: string, required: number, available: number) {
    super(`Insufficient stock for ingredient ${ingredientId}. Required: ${required}, Available: ${available}`, 400, 'INSUFFICIENT_STOCK');
    this.name = 'InsufficientStockException';
  }
}

export class InvalidInventoryMovementException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_INVENTORY_MOVEMENT');
    this.name = 'InvalidInventoryMovementException';
  }
}

export class InvalidRecipeException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_RECIPE');
    this.name = 'InvalidRecipeException';
  }
}

export class InvalidSupplierException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_SUPPLIER');
    this.name = 'InvalidSupplierException';
  }
}

export class PurchaseOrderAlreadyReceivedException extends AppError {
  constructor(poId: string) {
    super(`Purchase order ${poId} has already been received`, 400, 'PO_ALREADY_RECEIVED');
    this.name = 'PurchaseOrderAlreadyReceivedException';
  }
}

export class InventoryAdjustmentException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVENTORY_ADJUSTMENT_ERROR');
    this.name = 'InventoryAdjustmentException';
  }
}

export class InvalidUnitConversionException extends AppError {
  constructor(fromUnit: string, toUnit: string) {
    super(`Cannot convert from ${fromUnit} to ${toUnit}`, 400, 'INVALID_UNIT_CONVERSION');
    this.name = 'InvalidUnitConversionException';
  }
}
