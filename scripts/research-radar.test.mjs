import assert from 'node:assert/strict';
import { test } from 'node:test';
import { remember, searches, titles } from './research-radar.mjs';

test('Feed: Titel der Einträge, ohne Feedtitel und Markup', () => {
  const xml = '<rss><title>Feed</title><item><title><![CDATA[Sleep &amp; <b>age</b>]]></title></item><item><title>Zwei</title></item></rss>';
  assert.deepEqual(titles(xml), ['Sleep & age', 'Zwei']);
  assert.deepEqual(titles('<html></html>'), []);
});
test('China und USA werden abgefragt', () => {
  assert.ok(searches.some((s) => s.term.includes('China[ad]')) && searches.some((s) => s.term.includes('USA[ad]')));
});
test('Merkliste: neue Studien kommen dazu, der erste Tag bleibt, nach 60 Tagen fallen sie heraus', () => {
  assert.equal(remember('1 2026-10-01\n2 2026-12-20\n', ['2', '3'], '2026-12-28'), '2 2026-12-20\n3 2026-12-28\n');
});
test('Jeder Themenbereich der Website hat eine eigene Suche', () => {
  assert.ok(searches.filter((s) => s.name.startsWith('Unsere Themen')).length >= 5);
});
