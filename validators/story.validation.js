import { z } from 'zod';

export const statusValidation = z.object({
  url: z
    .string()
    .url('please provide a valid url')
    .trim(),
  public_id: z
    .string()
    .min(1, 'public id is required')
    .trim(),
  resource_type: z.enum(['image', 'video']).default('image'),
  expireAt: z.coerce
    .date()
    .refine(d => d > new Date(), { message: 'expiration date must be in the future' })
    .optional(),
  caption: z
    .string()
    .max(200, 'caption must be less than 200 characters')
    .optional()
});