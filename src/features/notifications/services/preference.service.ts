import 'server-only';
import { NotificationPreferenceRepository } from '../repositories/preference.repository';

const prefRepo = new NotificationPreferenceRepository();

export class PreferenceService {
  async canSend(tenantId: string, targetId: string, channel: string, type: string): Promise<boolean> {
     const prefs = await prefRepo.findByTarget(tenantId, targetId);
     if (!prefs) return true; // default opt-in
     
     if (prefs.unsubscribed_types.includes(type)) return false;
     if (!prefs.opted_in_channels.includes(channel)) return false;
     
     return true;
  }
}
export const preferenceService = new PreferenceService();
