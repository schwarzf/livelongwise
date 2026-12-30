// Eigener Besucherzähler (counter/worker.js), geprüft mit einer echten SQLite-Datenbank im Arbeitsspeicher.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from '../counter/worker.js';

const HOST = 'https://livelongwise-zaehler.example.workers.dev';
const PASSWORT = 'nur-für-den-Test-geheim';
const NOON = new Date('2026-12-30T12:00:00Z');

// Bildet die wenigen Befehle von D1 nach, die der Zähler benutzt.
const setUp = () => {
  const sqlite = new DatabaseSync(':memory:');
  const statement = (sql, values = []) => ({
    bind: (...next) => statement(sql, next),
    run: async () => sqlite.prepare(sql).run(...values),
    all: async () => ({ results: sqlite.prepare(sql).all(...values) }),
  });
  const env = { DB: { prepare: (sql) => ({ ...statement(sql) }) }, PASSWORT };
  // Bei D1 fällt eine fehlende Tabelle erst beim Ausführen auf, wie hier.
  const visit = (query, { referer = 'https://livelongwise.com/', now = NOON, ...init } = {}) => worker.fetch(new Request(`${HOST}/besuch.gif?${new URLSearchParams(query)}`, { headers: referer ? { referer } : {}, ...init }), env, {}, now);
  const rows = () => sqlite.prepare('SELECT * FROM visits ORDER BY day, page, source').all().map((row) => Object.values(row));
  return { env, visit, rows };
};
const login = (password) => ({ authorization: `Basic ${Buffer.from(`ich:${password}`).toString('base64')}` });
const look = (env, { query = '', headers = login(PASSWORT), now = NOON } = {}) => worker.fetch(new Request(`${HOST}/${query}`, { headers }), env, {}, now);

test('Zähler: Gespeichert werden nur Tag, Seite, Herkunft und Anzahl', async () => {
  const { visit, rows } = setUp();
  const answer = await visit({ p: '/de/schlaf/', r: 'www.google.com' });
  assert.equal(answer.status, 200);
  assert.equal(answer.headers.get('content-type'), 'image/gif');
  assert.equal(answer.headers.get('cache-control'), 'no-store', 'sonst zählt der zweite Aufruf nicht');
  assert.equal(answer.headers.get('set-cookie'), null);
  assert.equal(Buffer.from(await answer.arrayBuffer()).toString('latin1', 0, 6), 'GIF89a');
  await visit({ p: '/de/schlaf/', r: 'google.com' });
  await visit({ p: '/' });
  assert.deepEqual(rows(), [['2026-12-30', '/', '(direkt oder unbekannt)', 1], ['2026-12-30', '/de/schlaf/', 'google.com', 2]]);
});

test('Zähler: IP-Adresse und Browserkennung liest das Programm nicht', () => {
  const code = readFileSync(new URL('../counter/worker.js', import.meta.url), 'utf8');
  assert.deepEqual([...code.matchAll(/headers\.get\('([^']+)'\)/g)].map(([, name]) => name), ['referer', 'authorization']);
  assert.doesNotMatch(code, /cf-|request\.cf|user-agent|console\./i);
});

test('Zähler: Ungewöhnliche Angaben landen gesammelt unter „andere“', async () => {
  const { visit, rows } = setUp();
  for (const p of ['/?name=X', '/Name/', '<script>', `/${'a'.repeat(200)}`, '']) await visit({ p, r: 'x<y>' });
  assert.deepEqual(rows(), [['2026-12-30', '(andere)', '(andere)', 5]]);
});

test('Zähler: Aufrufe anderer Websites und andere Methoden zählen nicht', async () => {
  const { visit, rows } = setUp();
  await visit({ p: '/' });
  for (const referer of ['https://example.org/', 'https://livelongwise.com.example.org/', '']) assert.equal((await visit({ p: '/' }, { referer })).status, 200);
  assert.equal((await visit({ p: '/' }, { method: 'POST' })).status, 405);
  assert.equal(rows()[0][3], 1);
});

test('Zähler: Der Tag wechselt um Mitternacht deutscher Zeit, auch im Sommer', async () => {
  const { visit, rows } = setUp();
  for (const time of ['2026-12-30T22:59:00Z', '2026-12-30T23:01:00Z', '2027-07-01T21:59:00Z', '2027-07-01T22:01:00Z']) await visit({ p: '/' }, { now: new Date(time) });
  assert.deepEqual(rows().map(([day]) => day), ['2026-12-30', '2026-12-31', '2027-07-01', '2027-07-02']);
});

test('Zähler: Die Auswertung öffnet nur das richtige Passwort', async () => {
  const { env } = setUp();
  for (const headers of [{}, login(''), login('falsch'), login(`${PASSWORT}x`), { authorization: 'Basic ???' }, { authorization: PASSWORT }]) {
    const answer = await look(env, { headers });
    assert.equal(answer.status, 401);
    assert.match(answer.headers.get('www-authenticate'), /^Basic /);
  }
  assert.equal((await look(env)).status, 200);
});

test('Zähler: Fehlt etwas bei der Einrichtung, sagt die Seite was', async () => {
  const { env } = setUp();
  const cases = [[{ PASSWORT }, /Datenbank/], [{ DB: env.DB }, /PASSWORT/], [{ DB: env.DB, PASSWORT: 'kurz' }, /16 Zeichen/]];
  for (const [broken, hint] of cases) {
    const answer = await look(broken, { headers: login('kurz') });
    assert.equal(answer.status, 503);
    assert.match(await answer.text(), hint);
  }
});

test('Zähler: Die Auswertung zeigt Tage, Seiten und Herkunft im gewählten Zeitraum', async () => {
  const { env, visit } = setUp();
  assert.match(await (await look(env)).text(), /Noch nichts gezählt/);
  await visit({ p: '/quiz/' }, { now: new Date('2026-12-01T12:00:00Z') });
  assert.doesNotMatch(await (await look(env)).text(), /<h2>Herkunft/, 'ohne Angaben zur Herkunft keine leere Tabelle');
  for (let i = 0; i < 3; i++) await visit({ p: '/quiz/', r: 'google.com' });
  await visit({ p: '/' }, { now: new Date('2026-12-29T12:00:00Z') });
  await visit({ p: '/album-alt/' }, { now: new Date('2026-12-20T12:00:00Z') });
  const answer = await look(env, { query: '?tage=7' });
  const page = await answer.text();
  assert.match(page, /<h2>Herkunft<\/h2>/);
  assert.match(page, /<h1>Besuche auf LiveLongWise<\/h1>/);
  assert.match(page, /Heute <strong>3<\/strong>, gestern <strong>1<\/strong>, in 7 Tagen <strong>4<\/strong>/);
  assert.ok(page.indexOf('/quiz/') < page.indexOf('<td>/</td>'), 'häufigste Seite zuerst');
  assert.match(page, /<td>28\.12\.2026<\/td><td>0<\/td>/, 'auch leere Tage');
  assert.doesNotMatch(page, /album-alt/);
  assert.match(await (await look(env)).text(), /album-alt/, 'ohne Angabe 30 Tage');
  assert.equal(answer.headers.get('cache-control'), 'no-store');
  assert.equal(answer.headers.get('x-robots-tag'), 'noindex');
});
