// Neue Sprache: hier ergänzen, TypeScript meldet dann alle fehlenden Texte.
export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inklusive Basispfad von GitHub Pages. */
export const href = (path: string) => `${base}/${path}`;

/** Öffentliche Kontaktadresse, dieselbe wie im Impressum. */
export const contactEmail = 'crowtech1322@gmail.com';

/** Pfad eines Artikels aus seiner Collection-ID (`de/bewegung`). */
export const articlePath = (id: string) => `${id}/`;

export const ui: Record<Lang, {
  locale: string; homeTitle: string; darkMode: string; more: string;
  description: string; skip: string; home: string; language: string;
  notice: string; intro: string; articles: string; topics: string; method: string; methodText: string; heading: string; read: string; pilotNotice: string; footer: string; copyright: string;
}> = {
  de: {
    locale: 'de_DE',
    homeTitle: 'Gesund lange leben: Was Studien wirklich zeigen',
    darkMode: 'Dunkle Darstellung',
    more: 'Weiterlesen',
    description: 'Praktische Tipps für ein langes, gesundes Leben. Jede wichtige Aussage mit Quelle und ehrlicher Einschätzung, wie gut sie belegt ist.',
    skip: 'Zum Inhalt springen',
    home: 'Startseite',
    language: 'Sprache',
    notice: 'Platzhalter: Dieser Artikel ist noch nicht geschrieben.',
    intro: 'Was Studien wirklich zeigen und was du daraus machen kannst. Für weitgehend gesunde Erwachsene.',
    articles: 'Artikel',
    topics: 'Geplante Themen',
    heading: 'Lange leben, klug entscheiden',
    read: 'Zum Artikel',
    methodText: 'Jede zentrale Aussage bekommt ein Urteil. So siehst du auf einen Blick, worauf du dich verlassen kannst und was noch offen ist.',
    method: 'So bewerten wir Studien',
    pilotNotice: 'Eine KI hat diesen Artikel recherchiert und geschrieben. Eine medizinische Fachperson hat ihn noch nicht geprüft.',
    footer: 'Allgemeine Informationen, kein Ersatz für ärztlichen Rat. Privates, nicht kommerzielles Projekt im Aufbau.',
    copyright: '© 2026 Livelongwise. Alle Rechte vorbehalten. Links und kurze Zitate mit Quellenangabe sind willkommen.',
  },
  en: {
    locale: 'en_GB',
    homeTitle: 'Living long and healthy: what studies really show',
    darkMode: 'Dark mode',
    more: 'Read next',
    description: 'Practical tips for a long, healthy life. Every key statement comes with its sources and an honest rating of how well it is supported.',
    skip: 'Skip to content',
    home: 'Home',
    language: 'Language',
    notice: 'Placeholder: this article has not been written yet.',
    intro: 'What studies really show and what you can do with it. For generally healthy adults.',
    articles: 'Articles',
    topics: 'Planned topics',
    heading: 'Live long, choose wisely',
    read: 'Read the article',
    methodText: 'Every key statement gets a verdict, so you can see at a glance what you can rely on and what is still open.',
    method: 'How we rate studies',
    pilotNotice: 'An AI researched and wrote this article. It has not yet been reviewed by a medical professional.',
    footer: 'General information, not a substitute for medical advice. Private, non-commercial project under construction.',
    copyright: '© 2026 Livelongwise. All rights reserved. Links and short quotations with attribution are welcome.',
  },
};

/** Platzhalterseiten; `slug` ist je Sprache übersetzt. */
export const planned: Record<Lang, { slug: string; title: string; text: string }>[] = [
  {
    de: { slug: 'ernaehrung', title: 'Ernährung', text: 'Platzhalter für den Artikel über Ernährungsmuster und Lebensmittel.' },
    en: { slug: 'nutrition', title: 'Nutrition', text: 'Placeholder for the article on dietary patterns and foods.' },
  },
];
