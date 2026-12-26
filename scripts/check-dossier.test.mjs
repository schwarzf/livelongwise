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

test('Zitate werden in allen üblichen Schreibweisen gelesen und der richtigen Studie zugeordnet', () => {
  const text = ['- PMID: 1234567 (rct)', '- Zitat 12345678: "hazard ratio 0.85 (0.76 to 0.95)"', '- PMID 23456789, Zitat: „twelve of the people fell ill“',
    '- Zitat 34567890 (Volltext): "first quoted passage" ; Zitat 45678901: "second quoted passage"'].join('\n');
  assert.deepEqual(quotes(text), [
    { pmid: '12345678', text: 'hazard ratio 0.85 (0.76 to 0.95)' }, { pmid: '23456789', text: 'twelve of the people fell ill' },
    { pmid: '34567890', text: 'first quoted passage' }, { pmid: '45678901', text: 'second quoted passage' }]);
});
