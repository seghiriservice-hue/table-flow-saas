import { z } from 'zod';

export const permissionSchema = z.object({
  id: z.string().uuid(),
  action: z.string().min(1).max(255),
});

export const roleSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid().nullable(),
  name: z.string().min(1).max(255),
  created_at: z.string(),
  updated_at: z.string(),
});

export const employeeStatusSchema = z.enum(['INVITED', 'ACTIVE', 'SUSPENDED', 'TERMINATED']);

export const employeeSchema = z.object({
  id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  user_id: z.string().uuid().nullable(),
  first_name: z.string().min(1).max(255),
  last_name: z.string().min(1).max(255),
  email: z.string().email(),
  status: employeeStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
  deleted_at: z.string().nullable(),
  created_by: z.string().uuid().nullable(),
  updated_by: z.string().uuid().nullable(),
  version: z.number(),
});
