import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '.';

type Category = NonNullable<CollectionEntry<'articles'>['data']['category']>;
/** Bereiche in der Reihenfolge der Startseite. */
export const categories: Record<Lang, Record<Category, string>> = {
  de: { food: 'Ernährung und Genuss', movement: 'Bewegung und Kraft', mind: 'Schlaf und Psyche', prevention: 'Vorsorge und Werte', science: 'Forschung und Kurioses' },
  en: { food: 'Food and drink', movement: 'Movement and strength', mind: 'Sleep and mind', prevention: 'Prevention and numbers', science: 'Research and curiosities' },
};

/** So viele neue Artikel stehen auf der Startseite groß oben. */
export const newest = 4;
/** So viele Vorschläge stehen am Ende eines Artikels. */
const related = 5;

/** Artikel einer Sprache, neueste zuerst. */
export const topics = async (lang: Lang) =>
  (await getCollection('articles', (a) => a.data.kind === 'topic' && a.id.startsWith(`${lang}/`)))
    .sort((a, b) => b.data.published!.localeCompare(a.data.published!) || a.data.key.localeCompare(b.data.key));

/** Zum Weiterlesen: erst derselbe Bereich, dann die übrigen, jeweils neueste zuerst. */
export const readNext = async (lang: Lang, article: CollectionEntry<'articles'>) => {
  const others = (await topics(lang)).filter((a) => a.id !== article.id);
  const same = others.filter((a) => a.data.category === article.data.category);
  return [...same, ...others.filter((a) => !same.includes(a))].slice(0, related);
};
