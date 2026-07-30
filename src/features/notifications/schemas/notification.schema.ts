import { z } from 'zod';

export const notificationChannelSchema = z.enum(['IN_APP', 'PUSH', 'SMS', 'EMAIL', 'WEBHOOK']);
export const notificationStatusSchema = z.enum(['PENDING', 'SENT', 'FAILED', 'READ', 'CANCELLED']);

export const notificationSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  user_id: z.string().uuid().nullable(),
  customer_id: z.string().uuid().nullable(),
  type: z.string(),
  channel: notificationChannelSchema,
  payload: z.record(z.any()),
  status: notificationStatusSchema,
  scheduled_for: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  version: z.number()
});

export const webhookEventSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  aggregate_type: z.string(),
  aggregate_id: z.string().uuid(),
  event_type: z.string(),
  payload: z.record(z.any()),
  processed_at: z.string().nullable(),
  created_at: z.string()
});

export const notificationTemplateSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  name: z.string(),
  type: z.string(),
  channel: z.string(),
  subject_template: z.string().nullable(),
  body_template: z.string(),
  variables: z.array(z.string()),
  is_active: z.boolean()
});

export const notificationPreferenceSchema = z.object({
  tenant_id: z.string().uuid(),
  target_id: z.string().uuid(),
  opted_in_channels: z.array(z.string()),
  unsubscribed_types: z.array(z.string())
});
