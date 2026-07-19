import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters long')
      .max(30, 'Username cannot exceed 30 characters')
      .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain alphanumeric characters and underscores')
      .optional(),
    email: z.string().email('Invalid email format').optional(),
  }).refine((data) => data.username || data.email, {
    message: 'At least one field (username or email) must be provided for update',
  }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid User ID format'),
  }),
});