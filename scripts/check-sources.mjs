// Prüft bei PubMed, ob alle Quellen noch existieren und nicht zurückgezogen wurden. Läuft wöchentlich, nicht bei jedem Push.
// npm run check:sources
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadAll } from './validate.mjs';

export function problems(sources, result) {
  const plain = (s) => s.replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  return sources.flatMap(({ id, pmid, title }) => {
    const record = result[pmid];
    if (!record || record.error) return [`${id}: PubMed-ID ${pmid} nicht gefunden`];
    if (record.pubtype?.includes('Retracted Publication')) return [`${id}: Studie wurde zurückgezogen`];
    if (record.pubtype?.includes('Expression of Concern')) return [`${id}: Zeitschrift hat Bedenken veröffentlicht`];
    return plain(record.title) === plain(title) ? [] : [`${id}: Titel weicht ab (${record.title})`];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const sources = loadAll(root).sources.map((s) => s.data).filter((s) => s.pmid);
  const result = {};
  for (let i = 0; i < sources.length; i += 100) {
    const ids = sources.slice(i, i + 100).map((s) => s.pmid).join();
    const res = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${ids}`);
    if (!res.ok) throw new Error(`PubMed antwortet mit ${res.status}`);
    Object.assign(result, (await res.json()).result);
  }
  const errors = problems(sources, result);
  for (const e of errors) console.error(e);
  console.log(`${sources.length} Quellen geprüft, ${errors.length} Probleme`);
  process.exitCode = errors.length ? 1 : 0;
}
