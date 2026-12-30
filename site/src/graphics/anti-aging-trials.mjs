// Texte und Zahlen der Grafik „Was messen Anti-Aging-Studien?“. `npm run graphics` zeichnet daraus die Bilder.
// Zahlen: eigene Auswertung, research/topics/trial-registry. Ein Test vergleicht sie mit den Rohdaten.
export const total = 472;
export const hard = 5;
/** @type {Record<'de' | 'en' | 'es', { title: string; dots: string; hard: string; other: string; origin: string; alt: string }>} */
export const texts = {
  de: {
    title: 'Was messen Anti-Aging-Studien wirklich?',
    dots: 'Jeder Punkt ist eine von 472 angemeldeten Studien.',
    hard: 'Studien haben als Hauptziel, dass weniger Menschen sterben oder krank werden.',
    other: 'Studien messen dort anderes, zum Beispiel Laborwerte, Kraft oder ein „biologisches Alter“.',
    origin: 'Eigene Auswertung von ClinicalTrials.gov, Stand 22. Dezember 2026',
    alt: 'Grafik mit 472 Punkten, einer je Anti-Aging-Studie. Nur 5 sind rot: Diese Studien haben als Hauptziel, dass weniger Menschen sterben oder krank werden. Die übrigen 467 messen dort anderes, zum Beispiel Laborwerte.',
  },
  en: {
    title: 'What do anti-ageing trials really measure?',
    dots: 'Each dot is one of 472 registered trials.',
    hard: 'trials have fewer deaths or illnesses as a main goal.',
    other: 'trials measure something else there, such as lab values, strength or a “biological age”.',
    origin: 'Own analysis of ClinicalTrials.gov, as of 22 December 2026',
    alt: 'Chart with 472 dots, one per anti-ageing trial. Only 5 are red: these trials have fewer deaths or illnesses as a main goal. The other 467 measure something else there, such as lab values.',
  },
  es: {
    title: '¿Qué miden de verdad los ensayos antienvejecimiento?',
    dots: 'Cada punto es uno de los 472 ensayos registrados.',
    hard: 'ensayos tienen como objetivo principal que menos personas mueran o enfermen.',
    other: 'ensayos miden ahí otra cosa, como valores de laboratorio, fuerza o una «edad biológica».',
    origin: 'Análisis propio de ClinicalTrials.gov, a 22 de diciembre de 2026',
    alt: 'Gráfico con 472 puntos, uno por cada ensayo antienvejecimiento. Solo 5 son rojos: tienen como objetivo principal que menos personas mueran o enfermen. Los otros 467 miden ahí otra cosa, como valores de laboratorio.',
  },
};
