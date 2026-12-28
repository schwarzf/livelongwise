// Prüft die Artikeltexte selbst: gleicher Aufbau in allen Sprachen, ein erster Schritt, gut lesbare Sätze.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../site/src/content/articles/', import.meta.url);
const articles = readdirSync(root).flatMap((lang) => readdirSync(new URL(`${lang}/`, root)).map((file) => {
  const text = readFileSync(new URL(`${lang}/${file}`, root), 'utf8');
  const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return { name: `${lang}/${file}`, lang, key: front.match(/^key: (.*)$/m)[1], topic: /^kind: topic$/m.test(front), titles: [...front.matchAll(/^(?:title|seoTitle|description): (.*)$/gm)].map((m) => m[1]).join('\n'), published: front.match(/^published: "(.*)"$/m)?.[1], title: front.match(/^title: "?(.*?)"?$/m)[1], body };
}));
const topics = articles.filter((a) => a.topic);
const languages = [...new Set(articles.map((a) => a.lang))];

/** Bausteine in ihrer Reihenfolge: Überschriften, Aussagen, Quellen und Zahlen der Diagramme. */
const outline = (body) => [...body.matchAll(/^#{2,3} |<([A-Z]\w+)(?:\s+(?:id|name)="([^"]+)")?|\b(?:value|minutes|from|to|max|mark)(?:: |=\{)(-?[\d.]+)/gm)].map((m) => m[1] ? `${m[1]} ${m[2] ?? ''}`.trim() : m[3] ?? m[0].trim());

/** Fließtext ohne Bausteine, Tabellen und Verweise, als Liste von Sätzen. */
const sentences = (body) => body
  .replace(/<(Bars|DataTable|Scale|TypeTest|MythQuiz|Drawing)\b[\s\S]*?\/>/g, '')
  .replace(/<[^>]+>/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_]/g, '')
  .split(/\n+/).filter((line) => line && !line.startsWith('#'))
  .flatMap((line) => line.split(/(?<=[.!?:])\s+(?=[\p{Lu}„“"«¿¡])/u))
  .map((s) => s.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length).filter((n) => n > 2);

test('Jeder Artikel hat in allen Sprachen denselben Aufbau, dieselben Aussagen und Zahlen', () => {
  for (const key of new Set(articles.map((a) => a.key))) {
    const versions = articles.filter((a) => a.key === key);
    assert.equal(versions.length, languages.length, `${key} fehlt in einer Sprache`);
    for (const v of versions) assert.deepEqual(outline(v.body), outline(versions[0].body), `${v.name} weicht von ${versions[0].name} ab`);
  }
});

/** Tabellen als Zeilen mit den Ziffern jeder Zelle, ohne Tausender- und Dezimalzeichen. */
const tables = (body) => [...body.matchAll(/<DataTable[\s\S]*?rows=\{\[([\s\S]*?)\n\]\} \/>/g)]
  .map((m) => m[1].trim().split('\n').map((row) => row.split("', '").map((cell) => cell.replace(/(\d)[.,](?=\d)/g, '$1').match(/\d+/g)?.join(' ') ?? '')));

test('Tabellen nennen in allen Sprachen dieselben Zahlen', () => {
  let found = 0;
  for (const key of new Set(topics.map((a) => a.key))) {
    const [first, ...others] = topics.filter((a) => a.key === key);
    found += tables(first.body).length;
    assert.equal(tables(first.body).length, first.body.match(/<DataTable /g)?.length ?? 0, `${first.name}: Tabelle nicht lesbar`);
    for (const v of others) assert.deepEqual(tables(v.body), tables(first.body), `${v.name} weicht von ${first.name} ab`);
  }
  assert.ok(found > 0);
});

test('Jeder Artikel hat genau einen ersten Schritt, und er steht vor den Tipps', () => {
  for (const a of topics) {
    assert.equal(a.body.match(/<FirstStep /g)?.length, 1, a.name);
    const headings = [...a.body.matchAll(/^## /gm)].map((m) => m.index);
    const step = a.body.indexOf('<FirstStep ');
    assert.ok(step > headings[0] && step < headings[1], a.name);
  }
});

test('Sätze bleiben kurz: im Schnitt höchstens 14 Wörter, keiner über 40', () => {
  for (const a of topics) {
    const lengths = sentences(a.body);
    const mean = lengths.reduce((x, y) => x + y, 0) / lengths.length;
    assert.ok(mean <= 14, `${a.name}: ${mean.toFixed(1)} Wörter je Satz`);
    assert.ok(Math.max(...lengths) <= 40, `${a.name}: Satz mit ${Math.max(...lengths)} Wörtern`);
  }
});

test('Kein Heilsversprechen und keine Panikmache', () => {
  const banned = /\b(garantiert gesund|heilt|Wundermittel|guaranteed to|cures? (?:cancer|dementia)|miracle cure|milagros[oa] remedio|garantiza la salud)\b/i;
  for (const a of topics) assert.doesNotMatch(a.body, banned, a.name);
});

test('Texte vermeiden typische KI-Muster', () => {
  const phrases = /(gute Nachricht|unbequem|Hebel|kein Drama|Entscheidend ist|Unser Fazit|good news|biggest lever|Your lever|By the way|buena noticia|palanca|Por cierto)/i;
  for (const a of topics) {
    assert.doesNotMatch(a.body, phrases, a.name);
    // Kurzfassung: kein fetter Merksatz vor jedem Punkt.
    const summary = a.body.slice(0, a.body.indexOf('</div>'));
    const points = summary.match(/^- .+$/gm) ?? [];
    assert.ok(points.length >= 3, `${a.name}: Kurzfassung fehlt`);
    assert.ok(points.filter((p) => p.startsWith('- **')).length <= 1, `${a.name}: zu viele fette Anfänge in der Kurzfassung`);
    // Kein Aufhänger mit Frage oder Doppelpunkt direkt vor einem Kasten.
    const lines = a.body.split('\n').filter((l) => l.trim());
    lines.forEach((l, i) => { if (l.startsWith('<Claim')) assert.doesNotMatch(lines[i - 1], /^[^#<].*[:?]$/, a.name); });
  }
});

test('Titel dürfen zuspitzen, aber nicht täuschen oder Angst machen', () => {
  const bait = /(schock|verschweig|Geheimnis der Ärzte|Ärzte hassen|garantiert|\bheilt\b|tödliche Gefahr|nie wieder krank|shocking|doctors hate|they don.t want|guaranteed|\bcures?\b|impactante|garantizad|médicos odian|\bcura\b)/i;
  const longerLife = /(vegan[^.?\n]*(verlängert|lebst du länger|leben länger[^?\n]*$)|vegan[^.?\n]*(makes you live longer|extends your life)|vegan[^.?\n]*alarga la vida)/im;
  for (const a of topics) {
    assert.doesNotMatch(a.titles, bait, a.name);
    assert.doesNotMatch(a.titles, longerLife, a.name);
    if (a.published > '2026-12-28') assert.ok(a.title.length <= 55, `${a.name}: Titel mit ${a.title.length} Zeichen`);
  }
});

test('Artikel über vegane Ernährung nennen Vitamin B12', () => {
  for (const a of topics.filter((x) => /vegan/i.test(x.title))) assert.match(a.body, /B12/, a.name);
});

test('Neue Artikel sind kurz: Kernsatz, drei Punkte, Forschung zum Aufklappen, Warnungen sichtbar', () => {
  for (const a of topics.filter((x) => x.published > '2026-12-28' || x.body.includes('<Research>'))) {
    const parts = a.body.split(/<\/?Research>/);
    assert.equal(parts.length, 3, `${a.name}: genau ein <Research>`);
    const [, research, rest] = parts;
    // Zusätzliche Pläne und Tabellen stehen in <Fold> und zählen nicht zum sichtbaren Teil.
    const folds = parts[0].match(/<Fold [\s\S]*?<\/Fold>/g) ?? [];
    const before = parts[0].replace(/<Fold [\s\S]*?<\/Fold>/g, '');
    const summary = before.slice(0, before.indexOf('</div>'));
    assert.equal(summary.match(/<p class="core">/g)?.length, 1, `${a.name}: Kernsatz`);
    assert.equal(summary.match(/^- .+$/gm)?.length, 3, `${a.name}: drei Punkte in der Kurzfassung`);
    assert.doesNotMatch(research + folds.join('\n'), /class="warn"|^## /m, `${a.name}: Warnung oder Hauptüberschrift im aufklappbaren Teil`);
    assert.doesNotMatch(parts[0] + rest, /<Claim /, `${a.name}: Aussagen gehören in den Forschungsteil`);
    const words = sentences(before + rest).reduce((x, y) => x + y, 0);
    assert.ok(words <= 750, `${a.name}: ${words} Wörter im sichtbaren Teil`);
  }
});
