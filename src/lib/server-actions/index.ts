import 'server-only';
import { z } from 'zod';
import { logger } from '@/utils/logger';
import { AppError } from '@/utils/errors';

export type ActionState<T> = 
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export function createSafeAction<TInput, TOutput>(
  schema: z.ZodType<TInput>,
  handler: (input: TInput) => Promise<TOutput>
) {
  return async (input: unknown): Promise<ActionState<TOutput>> => {
    try {
      const validatedInput = schema.safeParse(input);
      if (!validatedInput.success) {
        return {
          success: false,
          error: 'Validation failed',
          fieldErrors: validatedInput.error.flatten().fieldErrors,
        };
      }

      const result = await handler(validatedInput.data);
      return { success: true, data: result };

    } catch (error) {
      logger.error('Server Action Error', error);
      
      if (error instanceof AppError) {
        return { success: false, error: error.message };
      }
      
      return { success: false, error: 'An unexpected error occurred' };
    }
  };
}
