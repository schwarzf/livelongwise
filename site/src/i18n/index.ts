// Neue Sprache: hier ergänzen, TypeScript meldet dann alle fehlenden Texte.
export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inklusive Basispfad von GitHub Pages. */
export const href = (path: string) => `${base}/${path}`;

/** Pfad eines Artikels aus seiner Collection-ID (`de/bewegung`). */
export const articlePath = (id: string) => `${id}/`;

export const ui: Record<Lang, {
  description: string; skip: string; home: string; language: string;
  notice: string; intro: string; articles: string; topics: string; method: string; pilotNotice: string; footer: string;
}> = {
  de: {
    description: 'Wissen und praktische Tipps für ein langes, gesundes Leben.',
    skip: 'Zum Inhalt springen',
    home: 'Startseite',
    language: 'Sprache',
    notice: 'Platzhalter: Dieser Artikel ist noch nicht geschrieben.',
    intro: 'Hier entsteht eine Website über Gesundheit und Langlebigkeit für weitgehend gesunde Erwachsene.',
    articles: 'Artikel',
    topics: 'Geplante Themen',
    method: 'So bewerten wir Studien',
    pilotNotice: 'Pilotversion: mit KI-Unterstützung erstellt und noch nicht medizinisch geprüft.',
    footer: 'Allgemeine Informationen, kein Ersatz für ärztlichen Rat. Privates, nicht kommerzielles Projekt im Aufbau.',
  },
  en: {
    description: 'Knowledge and practical tips for a long, healthy life.',
    skip: 'Skip to content',
    home: 'Home',
    language: 'Language',
    notice: 'Placeholder: this article has not been written yet.',
    intro: 'A website about health and longevity for generally healthy adults is being built here.',
    articles: 'Articles',
    topics: 'Planned topics',
    method: 'How we rate studies',
    pilotNotice: 'Pilot version: created with AI support and not yet medically reviewed.',
    footer: 'General information, not a substitute for medical advice. Private, non-commercial project under construction.',
  },
};

/** Platzhalterseiten; `slug` ist je Sprache übersetzt. */
export const planned: Record<Lang, { slug: string; title: string; text: string }>[] = [
  {
    de: { slug: 'schlaf', title: 'Schlaf', text: 'Platzhalter für den Artikel über Schlafdauer, Schlafqualität und Gewohnheiten.' },
    en: { slug: 'sleep', title: 'Sleep', text: 'Placeholder for the article on sleep duration, sleep quality and habits.' },
  },
  {
    de: { slug: 'ernaehrung', title: 'Ernährung', text: 'Platzhalter für den Artikel über Ernährungsmuster und Lebensmittel.' },
    en: { slug: 'nutrition', title: 'Nutrition', text: 'Placeholder for the article on dietary patterns and foods.' },
  },
];
