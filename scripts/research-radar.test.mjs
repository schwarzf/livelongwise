import assert from 'node:assert/strict';
import { test } from 'node:test';
import { searches, titles } from './research-radar.mjs';

test('Feed: Titel der Einträge, ohne Feedtitel und Markup', () => {
  const xml = '<rss><title>Feed</title><item><title><![CDATA[Sleep &amp; <b>age</b>]]></title></item><item><title>Zwei</title></item></rss>';
  assert.deepEqual(titles(xml), ['Sleep & age', 'Zwei']);
  assert.deepEqual(titles('<html></html>'), []);
});
test('China und USA werden abgefragt', () => {
  assert.ok(searches.some((s) => s.term.includes('China[ad]')) && searches.some((s) => s.term.includes('USA[ad]')));
});
