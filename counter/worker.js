// Besucherzähler für livelongwise.com, läuft als Cloudflare Worker mit der Datenbank DB (D1) und dem Secret PASSWORT.
// Gespeichert werden nur Tag, Seite, Herkunft und Anzahl. IP-Adresse und Browserkennung liest das Programm nicht.
// Einrichtung und Aktualisierung: README.md in diesem Ordner.

// Je Projekt ein eigener Worker mit eigener Datenbank: Für ein anderes Projekt nur diese zwei Zeilen ändern.
const NAME = 'LiveLongWise';
const SITE = 'https://livelongwise.com/';

const RANGES = [7, 30, 90, 365];
const MIN_PASSWORD = 16;
const OTHER = '(andere)';
const DIRECT = '(direkt oder unbekannt)';
const PIXEL = Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'), (char) => char.charCodeAt(0));

const TABLE = 'CREATE TABLE IF NOT EXISTS visits (day TEXT, page TEXT, source TEXT, count INTEGER NOT NULL, PRIMARY KEY (day, page, source)) WITHOUT ROWID';
const COUNT = 'INSERT INTO visits VALUES (?, ?, ?, 1) ON CONFLICT (day, page, source) DO UPDATE SET count = count + 1';

const PRIVATE = {
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
};

// Tag in deutscher Zeit, so wie 2026-12-30
const dayOf = (date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(date);
const daysBefore = (day, days) => new Date(Date.parse(day) - days * 864e5).toISOString().slice(0, 10);

// Nur Adressen, wie es sie auf der Website gibt. Alles andere könnte Persönliches enthalten oder die Tabelle aufblähen.
const pageOf = (value) => (/^\/[a-z0-9/-]{0,120}$/.test(value) ? value : OTHER);
const sourceOf = (value) => {
  if (!value) return DIRECT;
  return /^[a-z0-9.-]{1,100}$/.test(value) ? value.replace(/^www\./, '') : OTHER;
};

const count = async (request, url, db, now) => {
  // Aufrufe von anderen Websites zählen nicht.
  if ((request.headers.get('referer') ?? '').startsWith(SITE)) {
    const visit = db.prepare(COUNT).bind(dayOf(now), pageOf(url.searchParams.get('p') ?? ''), sourceOf(url.searchParams.get('r')));
    try {
      await visit.run();
    } catch (error) {
      if (!String(error).includes('no such table')) throw error;
      await db.prepare(TABLE).run(); // erster Besuch überhaupt
      await visit.run();
    }
  }
  return new Response(PIXEL, { headers: { 'content-type': 'image/gif', 'cache-control': 'no-store' } });
};

const hash = async (text) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
// Vergleicht immer alle Stellen, damit die Dauer nichts über das Passwort verrät.
const isSame = async (a, b) => {
  const [first, second] = await Promise.all([hash(a), hash(b)]);
  return first.reduce((difference, byte, i) => difference + Math.abs(byte - second[i]), 0) === 0;
};
const givenPassword = (request) => {
  const [scheme, code] = (request.headers.get('authorization') ?? '').split(' ');
  if (scheme !== 'Basic' || !code) return '';
  try {
    const text = new TextDecoder().decode(Uint8Array.from(atob(code), (char) => char.charCodeAt(0)));
    return text.slice(text.indexOf(':') + 1); // Der Benutzername ist egal.
  } catch {
    return '';
  }
};

const escape = (text) => String(text).replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
const number = (value) => value.toLocaleString('de-DE');
const germanDay = (day) => day.split('-').reverse().join('.');
const table = (title, head, rows) => `<section><h2>${title}</h2><table><thead><tr><th>${head}</th><th>Aufrufe</th></tr></thead><tbody>${
  rows.map(([name, sum]) => `<tr><td>${escape(name)}</td><td>${number(sum)}</td></tr>`).join('') || '<tr><td>Noch nichts gezählt</td><td>0</td></tr>'
}</tbody></table></section>`;

const report = async (url, db, now) => {
  const asked = Number(url.searchParams.get('tage'));
  const range = RANGES.includes(asked) ? asked : 30;
  const today = dayOf(now);
  await db.prepare(TABLE).run();
  const sumBy = async (column, order) => {
    const { results } = await db.prepare(`SELECT ${column} AS name, SUM(count) AS sum FROM visits WHERE day > ? GROUP BY ${column} ORDER BY ${order} LIMIT 366`).bind(daysBefore(today, range)).all();
    return results.map(({ name, sum }) => [name, sum]);
  };
  const [days, pages, sources] = await Promise.all([sumBy('day', 'name DESC'), sumBy('page', 'sum DESC, name'), sumBy('source', 'sum DESC, name')]);
  const byDay = new Map(days);
  const total = days.reduce((sum, [, value]) => sum + value, 0);
  // Auch Tage ohne Besuch erscheinen.
  const allDays = Array.from({ length: range }, (_, i) => daysBefore(today, i)).map((day) => [germanDay(day), byDay.get(day) ?? 0]);
  const links = RANGES.map((days_) => (days_ === range ? `<strong>${days_} Tage</strong>` : `<a href="?tage=${days_}">${days_} Tage</a>`)).join(' · ');
  return new Response(`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Besuche auf ${NAME}</title>
<style>
:root { color-scheme: light dark; }
body { font: 1rem/1.5 system-ui, sans-serif; max-width: 70rem; margin: 0 auto; padding: 1rem; }
main { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr)); gap: 1rem 2rem; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: .35rem 0; border-bottom: 1px solid color-mix(in srgb, currentColor 20%, transparent); overflow-wrap: anywhere; }
th:last-child, td:last-child { text-align: right; font-variant-numeric: tabular-nums; padding-left: 1rem; }
</style></head><body>
<h1>Besuche auf ${NAME}</h1>
<p>Heute <strong>${number(byDay.get(today) ?? 0)}</strong>, gestern <strong>${number(byDay.get(daysBefore(today, 1)) ?? 0)}</strong>, in ${range} Tagen <strong>${number(total)}</strong> Seitenaufrufe.</p>
<p>Zeitraum: ${links}</p>
<main>${table('Seiten', 'Seite', pages)}${sources.some(([name]) => name !== DIRECT) ? table('Herkunft', 'Website', sources) : ''}${table('Tage', 'Tag', allDays)}</main>
</body></html>`, { headers: { ...PRIVATE, 'content-type': 'text/html; charset=utf-8' } });
};

const message = (status, text, headers = {}) => new Response(text, { status, headers: { ...PRIVATE, 'content-type': 'text/plain; charset=utf-8', ...headers } });

export default {
  async fetch(request, { DB: db, PASSWORT: password }, _context, now = new Date()) {
    const url = new URL(request.url);
    if (request.method !== 'GET') return message(405, 'Nicht erlaubt', { allow: 'GET' });
    if (!db) return message(503, 'Es fehlt die Datenbank: Lege unter „Bindings“ eine D1-Datenbank mit dem Namen DB an.');
    if (url.pathname === '/besuch.gif') return count(request, url, db, now);
    if (url.pathname !== '/') return message(404, 'Nicht gefunden');
    if (!password || password.length < MIN_PASSWORD) return message(503, `Es fehlt das Passwort: Lege ein Secret mit dem Namen PASSWORT und mindestens ${MIN_PASSWORD} Zeichen an.`);
    if (!await isSame(givenPassword(request), password)) return message(401, 'Bitte anmelden', { 'www-authenticate': `Basic realm="${NAME}", charset="UTF-8"` });
    return report(url, db, now);
  },
};
