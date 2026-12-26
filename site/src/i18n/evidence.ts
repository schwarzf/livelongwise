import type { Lang } from '.';

export const verdicts = ['supported', 'linked', 'uncertain', 'risk', 'no-benefit', 'unknown'] as const;
export type Verdict = (typeof verdicts)[number];
export const symbols: Record<Verdict, string> = { supported: '✓', linked: '≈', uncertain: '~', risk: '!', 'no-benefit': '–', unknown: '?' };

type Texts = {
  verdict: Record<Verdict, string>;
  certainty: Record<'high' | 'moderate' | 'low' | 'very-low', string>;
  basis: Record<'causal' | 'association', string>;
  type: Record<string, string>;
  caveat: string; sources: string; references: string; details: string; overview: string; toc: string; updated: string; abstractOnly: string; report: string; reportText: string; reportSubject: string;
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
    caveat: 'Einschränkung', sources: 'Quellen', references: 'Quellen', details: 'Sicherheit und Quellen', overview: 'Auf einen Blick', toc: 'Auf dieser Seite', updated: 'Stand', abstractOnly: 'Zusammenfassung gelesen, nicht den Volltext',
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
    caveat: 'Limitation', sources: 'Sources', references: 'Sources', details: 'Certainty and sources', overview: 'At a glance', toc: 'On this page', updated: 'Last updated', abstractOnly: 'abstract read, not the full text',
    report: 'Report an error', reportText: 'Is something wrong? Send me an email, but please leave out personal health data.', reportSubject: 'Error in the article',
  },
};
