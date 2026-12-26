import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contains, normalize, quotes } from './check-dossier.mjs';

const source = normalize('<b>RR</b> 0·85 (95% CI, 0.76&#x2013;0.95; P&lt;0.05). Of 1,000 people, 12 fell ill.');

test('Zitate werden trotz anderer Schreibweise erkannt', () => {
  assert.ok(contains(source, 'RR 0.85 (95% CI, 0.76-0.95'));
  assert.ok(contains(source, 'RR 0.85 [...] 12 fell ill.'));
});

test('Eine geänderte Zahl fällt auf', () => {
  assert.equal(contains(source, 'RR 0.58 (95% CI, 0.76-0.95'), false);
  assert.equal(contains(source, 'Of 1,000 people, 13 fell ill'), false);
  assert.equal(contains(source, 'RR 0.85 ... 13 fell ill'), false);
});

test('Zitate werden aus dem Dossier gelesen', () => {
  assert.deepEqual(quotes('- PMID: 1 (rct)\n- Zitat 12345678: "RR "x" 0.85"\n- Zitat PMID 23456789 (Volltext): „abc“\n'), [
    { pmid: '12345678', text: 'RR "x" 0.85' }, { pmid: '23456789', text: 'abc' }]);
});
