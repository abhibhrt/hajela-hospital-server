import { z } from "zod";

export const photoValidation = z.object({
    caption: z
        .string()
        .max(200, 'caption must be less than 200 characters')
        .optional(),
    url: z
        .string()
        .url('please provide a valid photo url')
        .trim(),
    public_id: z 
        .string()
        .min(1, 'public id is required')
        .trim()
        .optional(),
    description: z
        .string()
        .max(500, 'description must be less than 500 characters')
        .optional()
});