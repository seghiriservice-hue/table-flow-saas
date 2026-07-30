import 'server-only';
import { NotificationTemplateRepository } from '../repositories/template.repository';
import { InvalidTemplateException } from '@/utils/notification-exceptions';

const templateRepo = new NotificationTemplateRepository();

export class TemplateService {
  async renderTemplate(tenantId: string, type: string, channel: string, data: Record<string, any>): Promise<{ subject: string | null, body: string }> {
    const template = await templateRepo.findByTypeAndChannel(tenantId, type, channel);
    if (!template) {
      throw new InvalidTemplateException(`Template missing for type ${type} on channel ${channel}`);
    }
    
    let body = template.body_template;
    let subject = template.subject_template;
    
    template.variables.forEach(v => {
      const val = data[v] !== undefined ? String(data[v]) : '';
      body = body.replace(new RegExp(`{{${v}}}`, 'g'), val);
      if (subject) {
         subject = subject.replace(new RegExp(`{{${v}}}`, 'g'), val);
      }
    });
    
    return { subject, body };
  }
}
export const templateService = new TemplateService();
