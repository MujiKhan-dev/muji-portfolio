import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  // The Markdown under the frontmatter is "My contribution".
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // The key engineering outcome, in one sentence.
    outcome: z.string(),
    order: z.number(),
    // The main project, shown larger.
    featured: z.boolean().default(false),
    // A short note such as "Live workflow".
    status: z.string().optional(),
    stack: z.array(z.string()).default([]),
    // Links appear only when there is a real URL.
    repo: z.string().url().optional(),
    caseStudy: z.string().url().optional(),
    // Drafts show up while you run `npm run dev`, never on the live site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
