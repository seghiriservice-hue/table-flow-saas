export interface NotificationPreference {
  tenant_id: string;
  target_id: string; // user or customer id
  opted_in_channels: string[];
  unsubscribed_types: string[];
}
