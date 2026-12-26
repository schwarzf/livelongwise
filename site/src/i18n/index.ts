// Neue Sprache: hier ergänzen, TypeScript meldet dann alle fehlenden Texte.
export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inklusive Basispfad von GitHub Pages. */
export const href = (path: string) => `${base}/${path}`;

export const ui: Record<Lang, {
  description: string; skip: string; home: string; language: string;
  notice: string; intro: string; topics: string; footer: string;
}> = {
  de: {
    description: 'Wissen und praktische Tipps für ein langes, gesundes Leben.',
    skip: 'Zum Inhalt springen',
    home: 'Startseite',
    language: 'Sprache',
    notice: 'Testversion: Diese Seiten enthalten nur Platzhalter.',
    intro: 'Hier entsteht eine Website über Gesundheit und Langlebigkeit für weitgehend gesunde Erwachsene.',
    topics: 'Geplante Themen',
    footer: 'Privates, nicht kommerzielles Projekt im Aufbau.',
  },
  en: {
    description: 'Knowledge and practical tips for a long, healthy life.',
    skip: 'Skip to content',
    home: 'Home',
    language: 'Language',
    notice: 'Test version: these pages contain placeholders only.',
    intro: 'A website about health and longevity for generally healthy adults is being built here.',
    topics: 'Planned topics',
    footer: 'Private, non-commercial project under construction.',
  },
};

/** Platzhalterseiten; `slug` ist je Sprache übersetzt. */
export const dummyPages: Record<Lang, { slug: string; title: string; text: string }>[] = [
  {
    de: { slug: 'bewegung', title: 'Bewegung', text: 'Platzhalter für den Artikel über Ausdauer, Kraft und Alltagsbewegung.' },
    en: { slug: 'physical-activity', title: 'Physical activity', text: 'Placeholder for the article on endurance, strength and everyday movement.' },
  },
  {
    de: { slug: 'schlaf', title: 'Schlaf', text: 'Platzhalter für den Artikel über Schlafdauer, Schlafqualität und Gewohnheiten.' },
    en: { slug: 'sleep', title: 'Sleep', text: 'Placeholder for the article on sleep duration, sleep quality and habits.' },
  },
  {
    de: { slug: 'ernaehrung', title: 'Ernährung', text: 'Platzhalter für den Artikel über Ernährungsmuster und Lebensmittel.' },
    en: { slug: 'nutrition', title: 'Nutrition', text: 'Placeholder for the article on dietary patterns and foods.' },
  },
];
