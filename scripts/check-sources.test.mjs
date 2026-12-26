import assert from 'node:assert/strict';
import { test } from 'node:test';
import { problems } from './check-sources.mjs';

const source = { id: 'a-2020', pmid: '1', title: 'Sleep & health: a <i>review</i>' };

test('unveränderte Studie ist in Ordnung', () => {
  assert.deepEqual(problems([source], { 1: { title: 'Sleep & health: a review.', pubtype: ['Review'] } }), []);
});

test('zurückgezogene, fehlende und verwechselte Studien werden gemeldet', () => {
  assert.match(problems([source], { 1: { title: source.title, pubtype: ['Retracted Publication'] } })[0], /zurückgezogen/);
  assert.match(problems([source], {})[0], /nicht gefunden/);
  assert.match(problems([source], { 1: { title: 'Other', pubtype: [] } })[0], /Titel/);
});
