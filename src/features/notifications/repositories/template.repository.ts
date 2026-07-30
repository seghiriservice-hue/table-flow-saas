import 'server-only';
import { NotificationTemplate } from '../models/notification-template.model';
import { notificationTemplateSchema } from '../schemas/notification.schema';
// MOCKED REPOSITORY: Templates table not defined in migration 011. 
// Strict enforcement of 'no migration changes' requires in-memory or alternative storage fallback.

export class NotificationTemplateRepository {
  async findByTypeAndChannel(tenantId: string, type: string, channel: string): Promise<NotificationTemplate | null> {
     // Mocking response to maintain contract without DB crash
     const mockData = {
        id: '00000000-0000-0000-0000-000000000000',
        tenant_id: tenantId,
        name: 'Default Template',
        type,
        channel,
        subject_template: 'Notice: {{title}}',
        body_template: 'Hello {{name}}, \n {{message}}',
        variables: ['title', 'name', 'message'],
        is_active: true
     };
     const p = notificationTemplateSchema.safeParse(mockData);
     return p.success ? p.data : null;
  }
}
