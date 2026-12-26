import { getCollection } from 'astro:content';
import type { Lang } from '.';

/** Artikel einer Sprache, neueste zuerst. */
export const topics = async (lang: Lang) =>
  (await getCollection('articles', (a) => a.data.kind === 'topic' && a.id.startsWith(`${lang}/`)))
    .sort((a, b) => b.data.published!.localeCompare(a.data.published!) || a.data.key.localeCompare(b.data.key));
