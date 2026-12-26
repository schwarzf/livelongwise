import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { changed, key, payload } from './indexnow.mjs';

const map = (...pages) => `<urlset>${pages.map(([path, date]) => `<url><loc>https://livelongwise.com/${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('')}</urlset>`;

test('IndexNow meldet nur neue und geänderte Seiten', () => {
  const before = map(['de/', '2026-12-26'], ['de/schlaf/', '2026-12-26'], ['de/iq-test/']);
  const after = map(['de/', '2026-12-27'], ['de/schlaf/', '2026-12-26'], ['de/iq-test/'], ['de/stress/', '2026-12-27']);
  assert.deepEqual(changed(after, before), ['https://livelongwise.com/de/', 'https://livelongwise.com/de/stress/']);
  assert.deepEqual(changed(after, after), []);
  assert.equal(changed(after, '').length, 4);
});

test('Schlüsseldatei passt zur Meldung', () => {
  assert.match(key, /^[0-9a-f]{32}$/);
  assert.equal(readFileSync(new URL(`../site/public/${key}.txt`, import.meta.url), 'utf8'), key);
  assert.deepEqual(payload(['https://livelongwise.com/de/']), { host: 'livelongwise.com', key, keyLocation: `https://livelongwise.com/${key}.txt`, urlList: ['https://livelongwise.com/de/'] });
});
