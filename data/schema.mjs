// Gemeinsames Datenmodell für Prüfskripte und Website.
import { z } from 'zod';

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const languages = ['de', 'en', 'es'];
const translated = z.strictObject({ de: z.string().min(1), en: z.string().min(1), es: z.string().min(1) });

const question = z.string().regex(/^.{10,110}\?$/, 'muss eine ganze Frage sein');

export const sourceSchema = z.strictObject({
  id,
  title: z.string().min(1),
  authors: z.string().min(1),
  year: z.number().int().min(1900),
  journal: z.string().optional(),
  type: z.enum(['guideline', 'meta-analysis', 'systematic-review', 'rct', 'cohort', 'other-human', 'narrative-review', 'animal', 'in-vitro']),
  doi: z.string().regex(/^10\.\S+\/\S+$/).optional(),
  pmid: z.string().regex(/^\d+$/).optional(),
  url: z.url().optional(),
  // Was tatsächlich gelesen wurde: nur Suchtreffer, Abstract oder Volltext.
  checked: z.strictObject({ level: z.enum(['search-result', 'abstract', 'fulltext']), date }),
  note: z.string().optional(),
}).refine((s) => s.doi || s.pmid || s.url, 'doi, pmid oder url fehlt');

export const claimSchema = z.strictObject({
  id,
  topic: id,
  // Kurztitel für Übersicht und Kopfzeile.
  short: translated,
  // Frage des Tages, beantwortbar mit Ja (gut belegt), Nein (kein Nutzen, Risiko) oder „Noch offen“.
  question: z.strictObject({ de: question, en: question, es: question }).optional(),
  statement: translated,
  certainty: z.enum(['high', 'moderate', 'low', 'very-low']),
  direction: z.enum(['benefit', 'none', 'harm', 'mixed']),
  basis: z.enum(['causal', 'association']),
  sources: z.array(id).min(1),
  // Einschränkung, die auf der Website direkt bei der Aussage steht.
  caveat: translated,
  // Interne Begründung der Einstufung.
  rationale: z.string().min(1),
  status: z.enum(['draft', 'reviewed']),
  updated: date,
});

/** Ein Argument für oder gegen eine These. Ohne Quelle ist es eine eigene Überlegung und wird so gekennzeichnet. */
const argument = z.strictObject({ text: translated, sources: z.array(id).default([]) });

/** These: gewagter als eine Aussage, dafür mit Gegenargumenten, Zuversicht und Bedingung, unter der sie fällt. */
export const thesisSchema = z.strictObject({
  id,
  title: translated,
  // Warum das überrascht und was genau behauptet wird.
  summary: translated,
  // Artikel, zu dem die These gehört (`key`).
  article: id,
  // Eigene Einschätzung in Prozent. Sicherheit (0 oder 100) gibt es nicht.
  confidence: z.number().int().min(5).max(95),
  pro: z.array(argument).min(2),
  contra: z.array(argument).min(1),
  // Was müsste passieren, damit wir die These aufgeben?
  refute: translated,
  action: translated,
  // Warnhinweis, falls jemand aus der These etwas Riskantes ableiten könnte.
  warning: translated.optional(),
  status: z.enum(['open', 'confirmed', 'refuted']),
  published: date,
  // Jede Änderung der Zuversicht bleibt sichtbar, älteste zuerst.
  history: z.array(z.strictObject({ date, confidence: z.number().int().min(5).max(95), reason: translated })).min(1),
});

export const topicSchema = z.strictObject({
  id,
  // Nur für die interne Themenliste, deshalb ohne weitere Sprachen.
  title: translated.partial({ es: true }),
  area: z.enum(['lifestyle', 'prevention', 'mind-social', 'environment', 'biology', 'experimental']),
  priority: z.number().int().min(1).max(3),
  status: z.enum(['planned', 'researching', 'synthesized', 'published']),
});

/** Ampelfarbe. Wird immer berechnet und nie von Hand gesetzt. */
export function light({ certainty, direction, basis }) {
  const solid = certainty === 'high' || certainty === 'moderate';
  if (certainty === 'very-low') return 'grey';
  if (direction === 'harm') return 'red';
  if (direction === 'none') return solid ? 'red' : 'grey';
  // Reine Zusammenhänge aus Beobachtungsstudien werden nie grün.
  return direction === 'benefit' && solid && basis === 'causal' ? 'green' : 'yellow';
}

/** Urteil in Worten. Trennt, was die Ampelfarbe allein zusammenwirft. */
export function verdict(claim) {
  const color = light(claim);
  if (color === 'green') return 'supported';
  if (color === 'grey') return 'unknown';
  if (color === 'red') return claim.direction === 'harm' ? 'risk' : 'no-benefit';
  return claim.basis === 'association' && claim.direction === 'benefit' ? 'linked' : 'uncertain';
}

/** IDs der Bausteine `Claim` oder `Cite` in einem Artikel, in Lesereihenfolge. */
export const refs = (body, tag) => [...body.matchAll(new RegExp(`<${tag}\\s+id="([^"]+)"`, 'g'))].map((m) => m[1]);

/** Adresse einer Quelle: PubMed, sonst DOI, sonst Link. */
export const sourceUrl = (source) => source.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${source.pmid}/` : source.doi ? `https://doi.org/${source.doi}` : source.url;
