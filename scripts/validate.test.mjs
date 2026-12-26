import assert from 'node:assert/strict';
import { test } from 'node:test';
import { light, verdict } from '../data/schema.mjs';
import { validate } from './validate.mjs';

const topic = { id: 'sleep', title: { de: 'Schlaf', en: 'Sleep' }, area: 'lifestyle', priority: 1, status: 'planned' };
const source = { id: 'a-2020', title: 'T', authors: 'A', year: 2020, type: 'meta-analysis', pmid: '1', checked: { level: 'abstract', date: '2026-01-01' } };
const claim = { id: 'c', topic: 'sleep', short: { de: 'x', en: 'x', es: 'x' }, statement: { de: 'x', en: 'x', es: 'x' }, certainty: 'moderate', direction: 'benefit', basis: 'association', sources: ['a-2020'], caveat: { de: 'x', en: 'x', es: 'x' }, rationale: 'r', status: 'reviewed', updated: '2026-01-01' };
const run = ({ s = {}, c = {}, extra = [], articles } = {}) => validate({
  articles,
  topics: [{ file: 't', data: topic }],
  sources: [{ file: 's', name: 'a-2020', data: { ...source, ...s } }, ...extra],
  claims: [{ file: 'c', name: 'c', data: { ...claim, ...c } }],
}).join('\n');

test('gültige Daten', () => assert.equal(run(), ''));
test('fehlende Übersetzung', () => assert.match(run({ c: { statement: { de: 'x' } } }), /statement\.en/));
test('unbekannte Quelle', () => assert.match(run({ c: { sources: ['weg'] } }), /"weg" fehlt/));
test('unbekanntes Thema', () => assert.match(run({ c: { topic: 'weg' } }), /Thema "weg"/));
test('Kohorte reicht nicht für moderate Sicherheit', () => assert.match(run({ s: { type: 'cohort' } }), /braucht Leitlinie/));
test('Tierstudie nur very-low', () => {
  assert.match(run({ s: { type: 'animal' }, c: { certainty: 'low' } }), /very-low/);
  assert.equal(run({ s: { type: 'animal' }, c: { certainty: 'very-low' } }), '');
});
test('Suchtreffer reicht nicht für reviewed', () => {
  const s = { checked: { level: 'search-result', date: '2026-01-01' } };
  assert.match(run({ s }), /Abstract/);
  assert.equal(run({ s, c: { status: 'draft' } }), '');
});
test('doppelte PMID', () => assert.match(run({ extra: [{ file: 's2', name: 'b', data: { ...source, id: 'b' } }] }), /pmid steht schon/));
test('Thesen', () => {
  const x = { de: 'x', en: 'x', es: 'x' };
  const arg = { text: x, sources: ['a-2020'] };
  const thesis = { id: 't', title: x, summary: x, article: 'k', confidence: 60, pro: [arg, { text: x }], contra: [arg], refute: x, action: x, status: 'open', published: '2026-01-01', history: [{ date: '2026-01-01', confidence: 60, reason: x }] };
  const check = (change) => validate({
    topics: [{ file: 't', data: topic }], sources: [{ file: 's', name: 'a-2020', data: source }], claims: [],
    articles: ['de', 'en', 'es'].map((lang) => ({ file: lang, lang, key: 'k', body: '' })), theses: [{ file: 'th', name: 't', data: { ...thesis, ...change } }],
  }).join('\n');
  assert.equal(check({}), '');
  assert.match(check({ contra: [] }), /contra/);
  assert.match(check({ contra: [{ text: x }] }), /contra braucht mindestens eine Quelle/);
  assert.match(check({ confidence: 100 }), /confidence/);
  assert.match(check({ confidence: 70 }), /letzten Eintrag/);
  assert.match(check({ refute: undefined }), /refute/);
  assert.match(check({ article: 'weg' }), /Artikel "weg"/);
});
test('Artikel', () => {
  const a = (lang, body) => ({ file: lang, lang, key: 'k', body });
  const ok = '<Claim id="c" /> <Cite id="a-2020" />';
  assert.equal(run({ articles: [a('de', ok), a('en', ok), a('es', ok)] }), '');
  assert.match(run({ articles: [a('de', ok), a('es', ok)] }), /Sprache en fehlt/);
  assert.match(run({ articles: [a('de', ok), a('en', ''), a('es', ok)] }), /verschiedene/);
  assert.match(run({ articles: [a('de', ok), a('en', ok), a('es', ok)], c: { status: 'draft' } }), /nicht "reviewed"/);
  assert.match(run({ articles: [a('de', '<Cite id="weg" />'), a('en', '<Cite id="weg" />'), a('es', '<Cite id="weg" />')] }), /nicht gelesen/);
});
test('Ampel', () => {
  const l = (certainty, direction, basis = 'causal') => light({ certainty, direction, basis });
  assert.equal(l('high', 'benefit'), 'green');
  assert.equal(l('high', 'benefit', 'association'), 'yellow');
  assert.equal(l('low', 'benefit'), 'yellow');
  assert.equal(l('high', 'mixed'), 'yellow');
  assert.equal(l('very-low', 'benefit'), 'grey');
  assert.equal(l('low', 'harm'), 'red');
  assert.equal(l('moderate', 'none'), 'red');
  assert.equal(l('low', 'none'), 'grey');
});
test('Urteil', () => {
  const v = (certainty, direction, basis = 'causal') => verdict({ certainty, direction, basis });
  assert.equal(v('high', 'benefit'), 'supported');
  assert.equal(v('high', 'benefit', 'association'), 'linked');
  assert.equal(v('low', 'benefit'), 'uncertain');
  assert.equal(v('low', 'mixed', 'association'), 'uncertain');
  assert.equal(v('low', 'harm', 'association'), 'risk');
  assert.equal(v('moderate', 'none'), 'no-benefit');
  assert.equal(v('very-low', 'benefit'), 'unknown');
});
