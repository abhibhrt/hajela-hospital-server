import { z } from 'zod';

export const appointmentValidation = z.object({
    name: z
        .string()
        .min(2, 'name must be at least 2 characters')
        .max(100, 'name must be less than 100 characters')
        .trim(),
    phone: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/, 'please provide a valid phone number')
        .trim(),
    email: z.string().email('please provide a valid email address').trim(),
    date: z.coerce
        .date()
        .refine(d => d >= new Date(new Date().setHours(0, 0, 0, 0)), {
            message: 'appointment date must be today or in the future'
        }),
    type: z.enum(['ivf', 'iui', 'consultation', 'followup']),
    message: z.string().max(500, 'message too long').optional()
});