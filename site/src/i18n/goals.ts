import type { Lang } from '.';

/** Einstieg auf der Startseite: ein Ziel, ein passender Artikel. `key` ist der Schlüssel des Artikels. */
export const goals: { key: string; text: Record<Lang, string> }[] = [
  { key: 'health-basics', text: { de: 'Einfach anfangen', en: 'Simply get started', es: 'Empezar por lo básico' } },
  { key: 'sleep', text: { de: 'Besser schlafen', en: 'Sleep better', es: 'Dormir mejor' } },
  { key: 'strength-muscle', text: { de: 'Stärker werden', en: 'Get stronger', es: 'Ganar fuerza' } },
  { key: 'dietary-patterns', text: { de: 'Besser essen', en: 'Eat better', es: 'Comer mejor' } },
  { key: 'blood-pressure', text: { de: 'Herz schützen', en: 'Protect my heart', es: 'Cuidar el corazón' } },
  { key: 'brain-health', text: { de: 'Wach im Kopf bleiben', en: 'Keep my mind sharp', es: 'Mantener la mente despierta' } },
  { key: 'smoking-nicotine', text: { de: 'Mit dem Rauchen aufhören', en: 'Quit smoking', es: 'Dejar de fumar' } },
];
export const goalsTitle: Record<Lang, string> = { de: 'Was möchtest du erreichen?', en: 'What would you like to achieve?', es: '¿Qué quieres conseguir?' };
