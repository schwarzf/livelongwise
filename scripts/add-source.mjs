// Legt eine Quelle anhand ihrer PubMed-ID an, damit Titel, Autoren und DOI nie abgetippt werden.
// npm run source:add -- 35228201 meta-analysis
import { existsSync, writeFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { stringify } from 'yaml';
import { sourceSchema } from '../data/schema.mjs';

export function toSource(record, type, today) {
  if (!record || record.error || !record.title) throw new Error(record?.error ?? 'PubMed-Eintrag nicht gefunden');
  const names = record.authors.filter((a) => a.authtype === 'Author').map((a) => a.name);
  const first = names[0] ?? record.authors[0]?.name ?? 'unknown';
  const surname = first.replace(/\s+[A-Z]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const year = Number(record.pubdate.slice(0, 4));
  const doi = record.articleids.find((a) => a.idtype === 'doi')?.value;
  return sourceSchema.parse({
    id: `${surname}-${year}`,
    title: record.title.replace(/\.$/, ''),
    authors: names.length > 3 ? `${names.slice(0, 3).join(', ')}, et al.` : names.join(', ') || first,
    year,
    journal: record.fulljournalname,
    type,
    ...(doi && { doi }),
    pmid: record.uid,
    checked: { level: 'search-result', date: today },
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [pmid, type] = process.argv.slice(2);
  if (!/^\d+$/.test(pmid ?? '') || !type) {
    console.error('Aufruf: npm run source:add -- <PMID> <Typ>');
    process.exit(1);
  }
  const res = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${pmid}`);
  if (!res.ok) throw new Error(`PubMed antwortet mit ${res.status}`);
  const source = toSource((await res.json()).result?.[pmid], type, new Date().toISOString().slice(0, 10));
  const path = (id) => new URL(`../data/sources/${id}.yaml`, import.meta.url);
  // Gleicher Name und gleiches Jahr: b, c, ... anhängen. Dieselbe Arbeit nie doppelt anlegen.
  const base = source.id;
  for (let n = 0; existsSync(path(source.id)); n++) {
    if (readFileSync(path(source.id), 'utf8').includes(`"${pmid}"`)) throw new Error(`${source.id}.yaml ist schon diese Arbeit`);
    source.id = base + ('bcdefghijklmnopqrstuvwxyz'[n] ?? `-${n + 2}`);
  }
  const file = path(source.id);
  writeFileSync(file, stringify(source, { version: '1.1' }));
  console.log(`data/sources/${source.id}.yaml angelegt. Nach dem Lesen checked.level anpassen.`);
}
