import { z } from 'zod';

export default {
  
  api: z.object({
    skip: z
      .coerce.number()
  })
  
}