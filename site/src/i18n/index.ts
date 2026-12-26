// Neue Sprache: hier ergänzen, TypeScript meldet dann alle fehlenden Texte.
export const languages = { de: 'Deutsch', en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

/** Gebietsschema für Datumsangaben. */
export const locales: Record<Lang, string> = { de: 'de-DE', en: 'en-GB', es: 'es-ES' };
/** Datum ausgeschrieben, z. B. „26. Dezember 2026“. */
export const longDate = (date: string, lang: Lang) => new Date(date).toLocaleDateString(locales[lang], { dateStyle: 'long', timeZone: 'UTC' });
/** Startseite je Sprache. */
export const homePaths = Object.fromEntries(langs.map((l) => [l, `${l}/`])) as Record<Lang, string>;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inklusive Basispfad von GitHub Pages. */
export const href = (path: string) => `${base}/${path}`;

/** Öffentliche Kontaktadresse, dieselbe wie im Impressum. */
export const contactEmail = 'crowtech1322@gmail.com';

/** Pfad eines Artikels aus seiner Collection-ID (`de/bewegung`). */
export const articlePath = (id: string) => `${id}/`;

export const ui: Record<Lang, {
  locale: string; homeTitle: string; darkMode: string; more: string; firstStep: string; minute: string; minutes: string; tests: string;
  description: string; skip: string; home: string; language: string;
  notice: string; intro: string; articles: string; allArticles: string; topics: string; method: string; methodText: string; heading: string; reading: string; pilotNotice: string; footer: string; copyright: string;
}> = {
  de: {
    locale: 'de_DE',
    homeTitle: 'Gesund lange leben: Was Studien wirklich zeigen',
    darkMode: 'Dunkle Darstellung',
    more: 'Weiterlesen',
    firstStep: 'Dein erster Schritt',
    minute: 'dauert 1 Minute',
    minutes: 'dauert etwa {n} Minuten',
    tests: 'Tests',
    description: 'Praktische Tipps für ein langes, gesundes Leben. Jede wichtige Aussage mit Quelle und ehrlicher Einschätzung, wie gut sie belegt ist.',
    skip: 'Zum Inhalt springen',
    home: 'Startseite',
    language: 'Sprache',
    notice: 'Platzhalter: Dieser Artikel ist noch nicht geschrieben.',
    intro: 'Was Studien wirklich zeigen und was du daraus machen kannst.',
    articles: 'Neue Artikel',
    allArticles: 'Alle Artikel nach Thema',
    topics: 'Geplante Themen',
    heading: 'Lange leben, klug entscheiden',
    reading: '{n} Min. Lesezeit',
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
    firstStep: 'Your first step',
    minute: 'takes 1 minute',
    minutes: 'takes about {n} minutes',
    tests: 'Tests',
    description: 'Practical tips for a long, healthy life. Every key statement comes with its sources and an honest rating of how well it is supported.',
    skip: 'Skip to content',
    home: 'Home',
    language: 'Language',
    notice: 'Placeholder: this article has not been written yet.',
    intro: 'What studies really show and what you can do with it.',
    articles: 'New articles',
    allArticles: 'All articles by topic',
    topics: 'Planned topics',
    heading: 'Live long, choose wisely',
    reading: '{n} min read',
    methodText: 'Every key statement gets a verdict, so you can see at a glance what you can rely on and what is still open.',
    method: 'How we rate studies',
    pilotNotice: 'An AI researched and wrote this article. It has not yet been reviewed by a medical professional.',
    footer: 'General information, not a substitute for medical advice. Private, non-commercial project under construction.',
    copyright: '© 2026 Livelongwise. All rights reserved. Links and short quotations with attribution are welcome.',
  },
  es: {
    locale: 'es_ES',
    homeTitle: 'Vivir muchos años con salud: lo que muestran los estudios',
    darkMode: 'Modo oscuro',
    more: 'Sigue leyendo',
    firstStep: 'Tu primer paso',
    minute: 'dura 1 minuto',
    minutes: 'dura unos {n} minutos',
    tests: 'Tests',
    description: 'Consejos prácticos para una vida larga y sana. Cada afirmación importante lleva sus fuentes y una valoración honesta de lo bien demostrada que está.',
    skip: 'Saltar al contenido',
    home: 'Inicio',
    language: 'Idioma',
    notice: 'Borrador: este artículo aún no está escrito.',
    intro: 'Lo que muestran de verdad los estudios y qué puedes hacer con ello.',
    articles: 'Artículos nuevos',
    allArticles: 'Todos los artículos por tema',
    topics: 'Temas previstos',
    heading: 'Vivir mucho, decidir bien',
    reading: '{n} min de lectura',
    methodText: 'Cada afirmación importante recibe un veredicto. Así ves de un vistazo de qué te puedes fiar y qué sigue abierto.',
    method: 'Cómo valoramos los estudios',
    pilotNotice: 'Una IA ha investigado, escrito y traducido este artículo. Ningún profesional sanitario lo ha revisado todavía.',
    footer: 'Información general, no sustituye el consejo médico. Proyecto privado y no comercial en construcción.',
    copyright: '© 2026 Livelongwise. Todos los derechos reservados. Los enlaces y las citas breves con mención de la fuente son bienvenidos.',
  },
};

/** Platzhalterseiten; `slug` ist je Sprache übersetzt. */
export const planned: Record<Lang, { slug: string; title: string; text: string }>[] = [];
