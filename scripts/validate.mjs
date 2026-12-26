import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { claimSchema, languages, sourceSchema, thesisSchema, topicSchema } from '../data/schema.mjs';

const strongTypes = ['guideline', 'meta-analysis', 'systematic-review', 'rct'];
const nonHuman = ['animal', 'in-vitro'];

/** Prüft geladene Daten und gibt eine Liste von Fehlern zurück. */
export function validate({ topics, sources, claims, articles = [], theses = [] }) {
  const errors = [];
  const load = (schema, items) => {
    const valid = new Map();
    for (const { file, name, data } of items) {
      const result = schema.safeParse(data);
      if (!result.success) {
        for (const i of result.error.issues) errors.push(`${file}: ${i.path.join('.')} ${i.message}`);
      } else if (name && name !== result.data.id) errors.push(`${file}: id "${result.data.id}" passt nicht zum Dateinamen`);
      else if (valid.has(result.data.id)) errors.push(`${file}: id "${result.data.id}" doppelt`);
      else valid.set(result.data.id, { ...result.data, file });
    }
    return valid;
  };
  const t = load(topicSchema, topics);
  const s = load(sourceSchema, sources);
  const c = load(claimSchema, claims);

  for (const key of ['doi', 'pmid']) {
    const seen = new Map();
    for (const source of s.values()) {
      const value = source[key]?.toLowerCase();
      if (!value) continue;
      if (seen.has(value)) errors.push(`${source.file}: ${key} steht schon in ${seen.get(value)}`);
      seen.set(value, source.file);
    }
  }

  for (const claim of c.values()) {
    const fail = (message) => errors.push(`${claim.file}: ${message}`);
    if (!t.has(claim.topic)) fail(`Thema "${claim.topic}" fehlt in research/topics.yaml`);
    const used = [];
    for (const ref of claim.sources) {
      if (s.has(ref)) used.push(s.get(ref));
      else fail(`Quelle "${ref}" fehlt oder ist ungültig`);
    }
    if (!used.length) continue;
    if (['high', 'moderate'].includes(claim.certainty) && !used.some((x) => strongTypes.includes(x.type)))
      fail('hohe/moderate Sicherheit braucht Leitlinie, systematische Übersicht, Meta-Analyse oder RCT');
    if (claim.certainty !== 'very-low' && used.every((x) => nonHuman.includes(x.type)))
      fail('nur Tier-/Laborstudien: Sicherheit muss "very-low" sein');
    if (claim.status === 'reviewed' && used.some((x) => x.checked.level === 'search-result'))
      fail('"reviewed" ist erst möglich, wenn alle Quellen mindestens als Abstract gelesen wurden');
  }

  // Thesen: Belege auf beiden Seiten, nachvollziehbarer Verlauf.
  for (const thesis of load(thesisSchema, theses).values()) {
    const fail = (message) => errors.push(`${thesis.file}: ${message}`);
    if (!articles.some((a) => a.key === thesis.article)) fail(`Artikel "${thesis.article}" fehlt`);
    for (const side of ['pro', 'contra']) {
      const refs = thesis[side].flatMap((a) => a.sources);
      if (!refs.length) fail(`${side} braucht mindestens eine Quelle`);
      for (const ref of refs) if (!s.has(ref) || s.get(ref).checked.level === 'search-result') fail(`Quelle "${ref}" fehlt oder ist nicht gelesen`);
    }
    const dates = thesis.history.map((h) => h.date);
    if (dates.join() !== [...dates].sort().join()) fail('history ist nicht nach Datum sortiert');
    if (dates[0] !== thesis.published) fail('history beginnt nicht mit der Veröffentlichung');
    if (thesis.history.at(-1).confidence !== thesis.confidence) fail('confidence passt nicht zum letzten Eintrag in history');
  }

  // Artikel: jede Sprache vorhanden, gleiche Belege, nur geprüfte Aussagen und gelesene Quellen.
  const byKey = new Map();
  for (const { file, lang, key, body } of articles) {
    const refs = (tag) => [...new Set([...body.matchAll(new RegExp(`<${tag}\\s+id="([^"]+)"`, 'g'))].map((m) => m[1]))].sort();
    const used = { claims: refs('Claim'), cites: refs('Cite') };
    if (!key) errors.push(`${file}: key fehlt`);
    for (const ref of used.claims) if (c.get(ref)?.status !== 'reviewed') errors.push(`${file}: Aussage "${ref}" fehlt oder ist nicht "reviewed"`);
    for (const ref of used.cites) if (!s.has(ref) || s.get(ref).checked.level === 'search-result') errors.push(`${file}: Quelle "${ref}" fehlt oder ist nicht gelesen`);
    if (/research\//.test(body)) errors.push(`${file}: verweist auf research/`);
    byKey.set(key, { ...byKey.get(key), [lang]: JSON.stringify(used) });
  }
  for (const [key, versions] of byKey) {
    for (const lang of languages) if (!versions[lang]) errors.push(`Artikel "${key}": Sprache ${lang} fehlt`);
    if (new Set(Object.values(versions)).size > 1) errors.push(`Artikel "${key}": Sprachfassungen nutzen verschiedene Aussagen oder Quellen`);
  }
  return errors;
}

export function loadAll(root) {
  const yaml = (dir) => readdirSync(join(root, dir), { recursive: true })
    .filter((f) => f.endsWith('.yaml')).sort()
    .map((f) => ({ file: join(dir, f), name: basename(f, '.yaml'), data: parse(readFileSync(join(root, dir, f), 'utf8')) }));
  return {
    topics: parse(readFileSync(join(root, 'research/topics.yaml'), 'utf8')).map((data) => ({ file: 'research/topics.yaml', data })),
    sources: yaml('data/sources'),
    claims: yaml('data/claims'),
    theses: yaml('data/theses'),
    articles: languages.flatMap((lang) => {
      const dir = join('site/src/content/articles', lang);
      return readdirSync(join(root, dir)).filter((f) => f.endsWith('.mdx')).map((f) => {
        const [, front, body] = readFileSync(join(root, dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
        return { file: join(dir, f), lang, key: parse(front).key, body };
      });
    }),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = loadAll(join(dirname(fileURLToPath(import.meta.url)), '..'));
  const errors = validate(data);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`OK: ${data.topics.length} Themen, ${data.sources.length} Quellen, ${data.claims.length} Aussagen, ${data.theses.length} Thesen, ${data.articles.length} Artikelfassungen`);
}
