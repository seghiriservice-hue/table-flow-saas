export type NotificationChannel = 'IN_APP' | 'PUSH' | 'SMS' | 'EMAIL' | 'WEBHOOK';
export type NotificationStatus = 'PENDING' | 'SENT' | 'FAILED' | 'READ' | 'CANCELLED';

export interface Notification {
  id: string;
  tenant_id: string;
  user_id: string | null;
  customer_id: string | null;
  type: string;
  channel: NotificationChannel;
  payload: Record<string, any>;
  status: NotificationStatus;
  scheduled_for: string | null;
  created_at: string;
  updated_at: string;
  version: number;
}
