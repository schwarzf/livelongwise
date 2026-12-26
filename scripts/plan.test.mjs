import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { background, load, next } from './plan.mjs';

const topics = new Map(parse(readFileSync(new URL('../research/topics.yaml', import.meta.url), 'utf8')).map((t) => [t.id, t]));
const plan = load();

test('Plan: Themen gibt es, Zeitfenster stimmen, zu jedem Eintrag gibt es Vorarbeiten', () => {
  for (const e of [...plan.dates, ...plan.queue, ...plan.approval]) {
    assert.ok(topics.has(e.topic), `${e.topic} fehlt in topics.yaml`);
    if (plan.approval.includes(e)) continue;
    const { ideas, dossier } = background(e.topic);
    assert.ok(dossier || ideas.length || topics.get(e.topic).status === 'published', `${e.topic}: keine Vorarbeit`);
  }
  for (const e of plan.dates) {
    assert.match(e.from, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(e.from <= e.until, e.title);
  }
  const queued = plan.queue.map((e) => e.topic);
  assert.equal(new Set(queued).size, queued.length, 'Thema steht doppelt in der Warteschlange');
});

test('Plan: Experimentelles und Medikamente warten auf Freigabe', () => {
  const free = [...plan.dates, ...plan.queue].map((e) => e.topic);
  for (const { topic, reason } of plan.approval) {
    assert.ok(reason);
    assert.ok(!free.includes(topic), topic);
  }
});

test('Plan: Dringende Anlässe zuerst, Erledigtes nie', () => {
  const sample = {
    dates: [{ from: '2027-01-01', until: '2027-01-20', topic: 'a' }, { from: '2027-01-05', until: '2027-01-10', topic: 'b' }, { from: '2027-01-01', until: '2027-01-31', topic: 'c', done: '2027-01-02' }],
    queue: [{ topic: 'd', done: '2027-01-03' }, { topic: 'e' }],
  };
  assert.deepEqual(next(sample, '2027-01-06').map((e) => e.topic), ['b', 'a', 'e']);
  assert.deepEqual(next(sample, '2027-02-01').map((e) => e.topic), ['e']);
});
