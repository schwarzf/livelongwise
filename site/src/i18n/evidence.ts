import type { Lang } from '.';

/** Reihenfolge überall auf der Website: vom besten Beleg für einen Nutzen bis zu fehlenden Daten. */
export const verdicts = ['supported', 'uncertain', 'linked', 'no-benefit', 'risk', 'unknown'] as const;
export type Verdict = (typeof verdicts)[number];
/** Linien in einem Feld von 24 mal 24, Mitte bei 12/12. Gezeichnet statt Schrift, damit sie wirklich mittig sitzen. */
export const symbols: Record<Verdict, string> = {
  supported: 'M7.2 12.3 10.4 15.5 16.8 8.5',
  linked: 'M6.5 10.2C8.1 7.6 10.1 7.6 12 9S15.9 10.4 17.5 7.8M6.5 16.2C8.1 13.6 10.1 13.6 12 15S15.9 16.4 17.5 13.8',
  uncertain: 'M6.5 13.2C8.1 10.6 10.1 10.6 12 12S15.9 13.4 17.5 10.8',
  risk: 'M12 6.8V12.9M12 17.2V17.2',
  'no-benefit': 'M16.5 12A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 16.5 12M6.8 17.2 17.2 6.8',
  unknown: 'M9.2 9.3A2.8 2.8 0 1 1 13.5 11.7C12.5 12.3 12 12.8 12 13.7M12 17.4V17.4',
};

type Texts = {
  verdict: Record<Verdict, string>;
  certainty: Record<'high' | 'moderate' | 'low' | 'very-low', string>;
  basis: Record<'causal' | 'association', string>;
  type: Record<string, string>;
  sources: string; references: string; details: string; research: string; overview: string; toc: string; updated: string; abstractOnly: string; report: string; reportText: string; reportSubject: string;
};

export const evidence: Record<Lang, Texts> = {
  de: {
    verdict: { supported: 'Gut belegt', linked: 'Zusammenhang, Ursache offen', uncertain: 'Noch unsicher', risk: 'Mögliches Risiko', 'no-benefit': 'Kein Nutzen gezeigt', unknown: 'Zu wenig Daten' },
    certainty: { high: 'hohe Sicherheit', moderate: 'moderate Sicherheit', low: 'niedrige Sicherheit', 'very-low': 'sehr niedrige Sicherheit' },
    basis: { causal: 'aus Studien zur Wirkung', association: 'nur Zusammenhang' },
    type: {
      guideline: 'Leitlinie', 'meta-analysis': 'Meta-Analyse', 'systematic-review': 'Systematische Übersicht', rct: 'Randomisierte Studie',
      cohort: 'Kohortenstudie', 'other-human': 'Andere Studie am Menschen', 'narrative-review': 'Übersichtsartikel', animal: 'Tierstudie', 'in-vitro': 'Laborstudie',
    },
    sources: 'Quellen', references: 'Quellen', details: 'Sicherheit und Quellen', research: 'Studien, Zahlen und Gegenargumente ansehen', overview: 'Auf einen Blick', toc: 'Auf dieser Seite', updated: 'Stand', abstractOnly: 'Zusammenfassung gelesen, nicht den Volltext',
    report: 'Fehler melden', reportText: 'Stimmt etwas nicht? Schreib mir eine E-Mail, bitte ohne persönliche Gesundheitsdaten.', reportSubject: 'Fehler im Artikel',
  },
  en: {
    verdict: { supported: 'Well supported', linked: 'Linked, cause unclear', uncertain: 'Still uncertain', risk: 'Possible risk', 'no-benefit': 'No benefit shown', unknown: 'Too little data' },
    certainty: { high: 'high certainty', moderate: 'moderate certainty', low: 'low certainty', 'very-low': 'very low certainty' },
    basis: { causal: 'from studies of effects', association: 'association only' },
    type: {
      guideline: 'Guideline', 'meta-analysis': 'Meta-analysis', 'systematic-review': 'Systematic review', rct: 'Randomised trial',
      cohort: 'Cohort study', 'other-human': 'Other human study', 'narrative-review': 'Review article', animal: 'Animal study', 'in-vitro': 'Laboratory study',
    },
    sources: 'Sources', references: 'Sources', details: 'Certainty and sources', research: 'See the studies, numbers and counterarguments', overview: 'At a glance', toc: 'On this page', updated: 'Last updated', abstractOnly: 'abstract read, not the full text',
    report: 'Report an error', reportText: 'Is something wrong? Send me an email, but please leave out personal health data.', reportSubject: 'Error in the article',
  },
  es: {
    verdict: { supported: 'Bien demostrado', linked: 'Asociación, causa no aclarada', uncertain: 'Aún incierto', risk: 'Posible riesgo', 'no-benefit': 'Sin beneficio demostrado', unknown: 'Faltan datos' },
    certainty: { high: 'certeza alta', moderate: 'certeza moderada', low: 'certeza baja', 'very-low': 'certeza muy baja' },
    basis: { causal: 'de estudios sobre el efecto', association: 'solo asociación' },
    type: {
      guideline: 'Guía clínica', 'meta-analysis': 'Metaanálisis', 'systematic-review': 'Revisión sistemática', rct: 'Ensayo aleatorizado',
      cohort: 'Estudio de cohortes', 'other-human': 'Otro estudio en humanos', 'narrative-review': 'Artículo de revisión', animal: 'Estudio en animales', 'in-vitro': 'Estudio de laboratorio',
    },
    sources: 'Fuentes', references: 'Fuentes', details: 'Certeza y fuentes', research: 'Ver estudios, cifras y argumentos en contra', overview: 'De un vistazo', toc: 'En esta página', updated: 'Última actualización', abstractOnly: 'leído el resumen, no el texto completo',
    report: 'Avisar de un error', reportText: '¿Hay algo que no cuadra? Escríbeme un correo, por favor sin datos personales de salud.', reportSubject: 'Error en el artículo',
  },
};
