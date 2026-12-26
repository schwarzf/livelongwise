import type { Lang } from '.';

export const lights = ['green', 'yellow', 'red', 'grey'] as const;
export type Light = (typeof lights)[number];

type Texts = {
  light: Record<Light, string>;
  certainty: Record<'high' | 'moderate' | 'low' | 'very-low', string>;
  basis: Record<'causal' | 'association', string>;
  type: Record<string, string>;
  caveat: string; sources: string; references: string; updated: string; abstractOnly: string;
};

export const evidence: Record<Lang, Texts> = {
  de: {
    light: { green: 'Nutzen gut belegt', yellow: 'Hinweise, aber unsicher', red: 'Kein Nutzen oder Risiko', grey: 'Zu wenig Daten' },
    certainty: { high: 'hohe Sicherheit', moderate: 'moderate Sicherheit', low: 'niedrige Sicherheit', 'very-low': 'sehr niedrige Sicherheit' },
    basis: { causal: 'aus Studien zur Wirkung', association: 'nur Zusammenhang' },
    type: {
      guideline: 'Leitlinie', 'meta-analysis': 'Meta-Analyse', 'systematic-review': 'Systematische Übersicht', rct: 'Randomisierte Studie',
      cohort: 'Kohortenstudie', 'other-human': 'Andere Studie am Menschen', 'narrative-review': 'Übersichtsartikel', animal: 'Tierstudie', 'in-vitro': 'Laborstudie',
    },
    caveat: 'Einschränkung', sources: 'Quellen', references: 'Quellen', updated: 'Zuletzt geprüft', abstractOnly: 'Zusammenfassung gelesen, nicht den Volltext',
  },
  en: {
    light: { green: 'Benefit well supported', yellow: 'Some evidence, but uncertain', red: 'No benefit or a risk', grey: 'Too little data' },
    certainty: { high: 'high certainty', moderate: 'moderate certainty', low: 'low certainty', 'very-low': 'very low certainty' },
    basis: { causal: 'from studies of effects', association: 'association only' },
    type: {
      guideline: 'Guideline', 'meta-analysis': 'Meta-analysis', 'systematic-review': 'Systematic review', rct: 'Randomised trial',
      cohort: 'Cohort study', 'other-human': 'Other human study', 'narrative-review': 'Review article', animal: 'Animal study', 'in-vitro': 'Laboratory study',
    },
    caveat: 'Limitation', sources: 'Sources', references: 'Sources', updated: 'Last checked', abstractOnly: 'abstract read, not the full text',
  },
};
