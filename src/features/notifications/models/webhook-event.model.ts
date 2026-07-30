export interface WebhookEvent {
  id: string;
  tenant_id: string;
  aggregate_type: string;
  aggregate_id: string;
  event_type: string;
  payload: Record<string, any>;
  processed_at: string | null;
  created_at: string;
}
