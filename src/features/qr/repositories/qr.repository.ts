import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { QrCode } from '../models/qr.model';
import { qrCodeSchema } from '../schemas/qr.schema';
import { logger } from '@/utils/logger';

export class QrRepository {
  async findByToken(token: string): Promise<QrCode | null> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('qr_codes')
        .select('*')
        .eq('token', token)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') {
          logger.error('Error fetching qr code', error);
        }
        return null;
      }
      if (!data) return null;

      const parsed = qrCodeSchema.safeParse(data);
      if (!parsed.success) {
        logger.error('QR code validation failed', parsed.error);
        return null;
      }
      return parsed.data;
    } catch (e) {
      logger.error('Unexpected error in QrRepository', e);
      return null;
    }
  }
}
