// Prüft Dossiers: Steht jedes wörtliche Zitat wirklich in der genannten Studie? Liest nur.
// npm run dossier:check                       alle Dossiers in research/topics
// npm run dossier:check -- pfad/dossier.md    einzelne Dateien
import { readdirSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi';
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

/** Vergleichbar machen: ohne Auszeichnung, Leerraum, Satzzeichen und Sonderformen von Strichen und Punkten. */
export const normalize = (text) => text
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&(amp|lt|gt|quot|apos);/g, (_, n) => entities[n])
  .normalize('NFKC').toLowerCase().replace(/·/g, '.').replace(/[^\p{L}\p{N}.%<>=]+/gu, '').replace(/\.(?!\d)/g, '');

/** Zitate eines Dossiers: jedes gehört zur letzten PubMed-ID davor in derselben Zeile, etwa `- Zitat 12345678: "..."`. */
export const quotes = (markdown) => markdown.split('\n').filter((line) => /Zitat|PMID/.test(line)).flatMap((line) => {
  let pmid;
  return [...line.matchAll(/"([^"]+)"|„([^“”]+)[“”]|\b(\d{7,8})\b/gu)].flatMap(([, straight, german, id]) => {
    if (id) { pmid = id; return []; }
    const text = straight ?? german;
    return pmid && text.length >= 15 ? [{ pmid, text }] : [];
  });
});

/** Auslassungen trennen ein Zitat in Teile, die alle vorkommen müssen. */
export const contains = (source, quote) => quote.split(/\[?(?:…|\.\.\.)\]?/).map(normalize).filter(Boolean).every((part) => source.includes(part));

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const load = async (db, ids) => {
  for (let attempt = 1; ; attempt++) {
    await wait(500 * attempt);
    const res = await fetch(`${base}?db=${db}&retmode=xml&id=${ids}`, { signal: AbortSignal.timeout(40000) }).catch((error) => ({ ok: false, status: error.message }));
    if (res.ok) return res.text();
    if (attempt === 4) throw new Error(`PubMed antwortet mit ${res.status}`);
  }
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const topics = new URL('../research/topics/', import.meta.url);
  const files = process.argv.slice(2);
  if (!files.length) files.push(...readdirSync(topics).flatMap((t) => readdirSync(new URL(`${t}/`, topics)).filter((f) => /^dossier.*\.md$/.test(f)).map((f) => new URL(`${t}/${f}`, topics))));
  const all = files.flatMap((file) => quotes(readFileSync(file, 'utf8')).map((q) => ({ ...q, file: String(file).split('/').slice(-2).join('/') })));
  const ids = [...new Set(all.map((q) => q.pmid))];
  const abstracts = new Map(); const pmc = new Map(); const alerts = [];
  for (let i = 0; i < ids.length; i += 100) {
    for (const [article] of (await load('pubmed', ids.slice(i, i + 100).join(','))).matchAll(/<PubmedArticle>[\s\S]*?<\/PubmedArticle>/g)) {
      const id = article.match(/<PMID[^>]*>(\d+)/)[1];
      abstracts.set(id, normalize(article.replace(/<ReferenceList>[\s\S]*?<\/ReferenceList>/g, '')));
      pmc.set(id, article.replace(/<ReferenceList>[\s\S]*?<\/ReferenceList>/g, '').match(/<ArticleId IdType="pmc">PMC(\d+)/)?.[1]);
      if (/RefType="(RetractionIn|ExpressionOfConcernIn)"/.test(article)) alerts.push(id);
    }
  }
  const full = new Map(); const missing = [];
  for (const q of all) {
    if (contains(abstracts.get(q.pmid) ?? '', q.text)) continue;
    const id = pmc.get(q.pmid);
    if (id && !full.has(id)) full.set(id, normalize(await load('pmc', id)));
    if (!id || !contains(full.get(id), q.text)) missing.push(q);
  }
  for (const id of alerts) console.log(`ZURÜCKGEZOGEN ODER ANGEZWEIFELT: PMID ${id}`);
  for (const q of missing) console.log(`NICHT GEFUNDEN ${q.file} PMID ${q.pmid}: ${q.text.slice(0, 200)}`);
  console.log(`${all.length} Zitate aus ${ids.length} Studien geprüft, ${missing.length} nicht gefunden, ${alerts.length} Studien mit Warnung.`);
  if (missing.length || alerts.length) process.exitCode = 1;
}
