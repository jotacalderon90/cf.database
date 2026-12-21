import { z } from 'zod';

export default {
  total: z.object({
    name: z.string().trim().toLowerCase(),
  }),

  collection: z.object({
    name: z.string().trim().toLowerCase(),
    skip: z.coerce.number(),
    sort_field: z.string().trim().toLowerCase().optional(),
    sort_type: z.coerce.number().optional(),
  }),

  tags: z.object({
    name: z.string().trim().toLowerCase(),
  }),
};
