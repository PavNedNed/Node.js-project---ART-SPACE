import * as z from 'zod';

export const createArtworkSchema = z.object({
    title: z
        .string()
        .min(2, 'Title must be at least 2 characters long'),

    technique: z
        .string()
        .min(3, 'Technique must be at least 3 characters long'),

    imageUrl: z
        .string()
        .url('Image URL must be a valid URL')
        .regex(/^https?:\/\//, 'Image URL must start with http:// or https://'),

    certificate: z.enum(['Yes', 'No'], {
        error: 'Certificate must be either "Yes" or "No"',
    }),

    description: z
        .string()
        .min(10, 'Description must be at least 10 characters long'),
});
