import 'server-only';
import { NotificationPreference } from '../models/notification-preference.model';
import { notificationPreferenceSchema } from '../schemas/notification.schema';
// MOCKED REPOSITORY: Preferences table not defined in migration 011. 

export class NotificationPreferenceRepository {
  async findByTarget(tenantId: string, targetId: string): Promise<NotificationPreference | null> {
     const mockData = {
        tenant_id: tenantId,
        target_id: targetId,
        opted_in_channels: ['EMAIL', 'IN_APP', 'PUSH', 'SMS'],
        unsubscribed_types: []
     };
     const p = notificationPreferenceSchema.safeParse(mockData);
     return p.success ? p.data : null;
  }
}
