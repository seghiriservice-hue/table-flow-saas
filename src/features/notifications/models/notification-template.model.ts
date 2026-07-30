export interface NotificationTemplate {
  id: string;
  tenant_id: string;
  name: string;
  type: string;
  channel: string;
  subject_template: string | null;
  body_template: string;
  variables: string[];
  is_active: boolean;
}
