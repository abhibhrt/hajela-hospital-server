import { z } from "zod";

export const photoValidation = z.object({
    url: z
        .string()
        .trim()
        .optional(),
    public_id: z
        .string()
        .trim()
        .optional(),
    category: z
        .string()
        .max(30, 'category must be less than 30 characters')
        .trim()
        .optional(),
    caption: z
        .string()
        .max(200, 'caption must be less than 200 characters')
        .trim()
        .optional(),
    description: z
        .string()
        .max(500, 'description must be less than 500 characters')
        .trim()
        .optional()
});