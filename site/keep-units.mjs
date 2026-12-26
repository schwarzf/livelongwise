import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Zahl und Einheit bleiben in einer Zeile: „18 %“ und „120 mmHg“ mit geschütztem Leerzeichen. */
export const bind = (html) => html.replace(/(\d) (?=(?:%|mmHg|kg|cm|km|mg)(?![\p{L}\d]))/gu, '$1\u00a0');

/** Setzt die Leerzeichen nach dem Bauen in allen Seiten, damit niemand beim Schreiben daran denken muss. */
export const keepUnits = () => ({
  name: 'keep-units',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const file of readdirSync(root, { recursive: true })) {
        if (!file.endsWith('.html')) continue;
        const html = readFileSync(join(root, file), 'utf8');
        const bound = bind(html);
        if (bound !== html) writeFileSync(join(root, file), bound);
      }
    },
  },
});
