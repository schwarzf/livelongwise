import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { claimSchema, sourceSchema, thesisSchema } from '../../data/schema.mjs';

const byFileName = ({ entry }: { entry: string }) => entry.split('/').pop()!.replace(/\.yaml$/, '');

export const collections = {
  articles: defineCollection({
    // Pfad: <Sprache>/<Slug>.mdx. `key` verbindet die Sprachfassungen.
    loader: glob({ pattern: '*/*.mdx', base: './src/content/articles' }),
    schema: z.object({
      key: z.string(),
      kind: z.enum(['topic', 'page']),
      // Bereich auf der Startseite, Namen in i18n/topics.ts.
      category: z.enum(['food', 'movement', 'mind', 'prevention', 'science']).optional(),
      title: z.string(),
      // Aussagekräftiger Titel für Suchergebnisse, höchstens 60 Zeichen.
      seoTitle: z.string().max(60).optional(),
      description: z.string().max(170),
      // Erste Veröffentlichung (UTC), bestimmt die Reihenfolge: neueste zuerst. Bei späteren Änderungen gleich lassen.
      published: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/).optional(),
      updated: z.string(),
      // Titelbild: Spaziergang am Tag, Hütte bei Nacht oder Spaziergang im Schnee.
      scene: z.enum(['walk', 'night', 'winter']).default('walk'),
    }).refine((a) => a.kind === 'page' || (a.published && a.category), 'published oder category fehlt'),
  }),
  sources: defineCollection({ loader: glob({ pattern: '*.yaml', base: '../data/sources', generateId: byFileName }), schema: sourceSchema }),
  claims: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: '../data/claims', generateId: byFileName }), schema: claimSchema }),
  theses: defineCollection({ loader: glob({ pattern: '*.yaml', base: '../data/theses', generateId: byFileName }), schema: thesisSchema }),
};
