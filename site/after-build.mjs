import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Zahl und Einheit bleiben in einer Zeile: „18 %“ und „120 mmHg“ mit geschütztem Leerzeichen. */
export const bind = (html) => html.replace(/(\d) (?=(?:%|mmHg|kg|cm|km|mg)(?![\p{L}\d]))/gu, '$1\u00a0');

/** Links auf andere Websites öffnen einen neuen Tab, damit Livelongwise offen bleibt. */
export const openOutside = (html) => html.replace(/<a\b(?=[^>]*\shref="https?:\/\/(?!livelongwise\.com))(?![^>]*\starget=)/g, '<a target="_blank" rel="noopener"');

/** Bearbeitet nach dem Bauen alle Seiten, damit niemand beim Schreiben an diese Regeln denken muss. */
export const afterBuild = () => ({
  name: 'after-build',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const file of readdirSync(root, { recursive: true })) {
        if (!file.endsWith('.html')) continue;
        const html = readFileSync(join(root, file), 'utf8');
        const done = openOutside(bind(html));
        if (done !== html) writeFileSync(join(root, file), done);
      }
    },
  },
});
