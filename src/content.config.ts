import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries live in src/content/<collection>/<lang>/<slug>.md(x).
// The same file name in en/ and zh/ marks two translations of one entry.

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['released', 'alpha', 'in-development']),
    // Lower numbers are listed first.
    order: z.number(),
    started: z.coerce.date(),
    repo: z.string(),
    stack: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    // A project that has its own site (for example a separate repo served at
    // harryhello.github.io/<repo>/) can point there instead of using this page.
    homepage: z.string().optional(),
  }),
});

export const collections = { blog, projects };
