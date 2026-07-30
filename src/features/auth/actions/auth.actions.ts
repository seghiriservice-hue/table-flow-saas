'use server';

import { createSafeAction } from '@/lib/server-actions';
import { createClient } from '@/lib/supabase/server';
import { AppError } from '@/utils/errors';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const login = createSafeAction(loginSchema, async (data) => {
  const supabase = await createClient();
  
  const { error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password,
  });

  if (error) {
    throw new AppError(error.message, 401, 'INVALID_CREDENTIALS');
  }

  revalidatePath('/', 'layout');
  return { success: true };
});

export const logout = async () => {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/login');
};
