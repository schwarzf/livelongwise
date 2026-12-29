// Zeigt, welcher Artikel als Nächstes dran ist, mit allen Vorarbeiten dazu. Liest nur.
// npm run plan            heute
// npm run plan -- 2027-03-20   an einem anderen Tag
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const root = new URL('../', import.meta.url);
const read = (path) => parse(readFileSync(new URL(path, root), 'utf8'));
export const load = () => read('research/plan.yaml');

/** Nächste Artikel: zuerst Anlässe im Zeitfenster (der dringendste vorn), dann die Warteschlange. */
export function next(plan, day, count = 3) {
  const due = plan.dates.filter((e) => !e.done && e.from <= day && day <= e.until).sort((a, b) => a.until.localeCompare(b.until));
  return [...due, ...plan.queue.filter((e) => !e.done)].slice(0, count);
}

/** Vorarbeiten zu einem Thema: Ideen aus der Vorprüfung und das Dossier, falls vorhanden. */
export function background(topic) {
  const ideas = readdirSync(new URL('research/ideas/', root)).filter((f) => !['werkzeuge.yaml', 'studien-2027.yaml'].includes(f))
    .flatMap((f) => read(`research/ideas/${f}`).filter((idea) => idea.id === topic));
  const dossier = `research/topics/${topic}/dossier.md`;
  return { ideas, dossier: existsSync(new URL(dossier, root)) ? dossier : null };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const day = process.argv[2] ?? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
  const [first, ...later] = next(load(), day);
  if (!first) { console.log('Der Plan ist abgearbeitet. Bitte neue Themen suchen.'); process.exit(); }
  const { ideas, dossier } = background(first.topic);
  console.log(`# ${day}: ${first.title}\nThema: ${first.topic}${first.occasion ? `\nAnlass: ${first.occasion} (Fenster ${first.from} bis ${first.until})${first.checked ? '' : ' TERMIN VORHER AMTLICH PRÜFEN'}` : ''}\nDossier: ${dossier ?? 'noch keins'}`);
  for (const { title_de: title, angle, practical, evidence, pmids, tool, risk, reach } of ideas) console.log('\n' + Object.entries({ 'Vorprüfung zu': title, Blickwinkel: angle, Praktisch: practical, Beleglage: evidence, PMIDs: pmids?.join(', '), 'Interaktive Idee': tool, Risiken: risk, Hinweise: reach }).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n'));
  console.log(`\nDanach: ${later.map((e) => e.title).join(' | ')}`);
}
