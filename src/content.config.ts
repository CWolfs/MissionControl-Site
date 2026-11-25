import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Pages carried over from the old site start as `pending` until they've been checked
        // against the current code. `npm run coverage` lists anything still pending.
        audit: z.enum(['pending', 'checked']).optional(),
      }),
    }),
  }),
}
