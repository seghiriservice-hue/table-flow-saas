import { AppError } from './errors';

export class InvalidDateRangeException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_DATE_RANGE');
    this.name = 'InvalidDateRangeException';
  }
}

export class ReportGenerationException extends AppError {
  constructor(message: string) {
    super(message, 500, 'REPORT_GENERATION_ERROR');
    this.name = 'ReportGenerationException';
  }
}

export class MetricCalculationException extends AppError {
  constructor(message: string) {
    super(message, 500, 'METRIC_CALCULATION_ERROR');
    this.name = 'MetricCalculationException';
  }
}

export class ExportGenerationException extends AppError {
  constructor(format: string) {
    super(`Failed to generate export in format: ${format}`, 500, 'EXPORT_GENERATION_ERROR');
    this.name = 'ExportGenerationException';
  }
}

export class InvalidAggregationException extends AppError {
  constructor(message: string) {
    super(message, 400, 'INVALID_AGGREGATION');
    this.name = 'InvalidAggregationException';
  }
}
