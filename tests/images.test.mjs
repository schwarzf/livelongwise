// Jede Bilddatei braucht einen Eintrag mit Herkunft und Lizenz.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);

test('Alle Bilder stehen im Lizenzverzeichnis', () => {
  const list = readFileSync(new URL('docs/image-licenses.md', root), 'utf8');
  const images = ['site/public', 'site/src'].flatMap((dir) => readdirSync(new URL(dir, root), { recursive: true }).filter((f) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(f)).map((f) => `${dir}/${f}`));
  assert.ok(images.length > 0);
  assert.deepEqual(images.filter((f) => !list.includes(`\`${f}\``)), []);
});
