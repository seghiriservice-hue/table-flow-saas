export interface NotificationDelivery {
  notification_id: string;
  attempt: number;
  status: string;
  provider_response: string | null;
  executed_at: string;
}
