import { z } from 'zod';

export const dateRangeSchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime()
}).refine(data => new Date(data.startDate) <= new Date(data.endDate), {
  message: "Start date must be before or equal to end date"
});

export const baseReportSchema = z.object({
  tenant_id: z.string().uuid(),
  report_type: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'CUSTOM']),
  start_date: z.string().datetime(),
  end_date: z.string().datetime(),
  generated_at: z.string().datetime()
});
