import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';
import ts from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['**/dist/', '**/.astro/', '**/node_modules/']),
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      // Leere catch-Blöcke sind erlaubt, wenn ein Fehler bewusst folgenlos bleibt.
      'no-empty': ['error', { allowEmptyCatch: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
      // textContent! und querySelector()! sind bei eigenem HTML in Ordnung, das prüfen die Browsertests.
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  { files: ['counter/**', 'scripts/**', 'tests/**', '*.mjs', 'site/*.mjs'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  {
    files: ['site/src/**'],
    languageOptions: { globals: globals.browser },
    rules: {
      // Datenschutzerklärung: Die Website speichert nur die Darstellung (ThemeToggle, Base) und sendet nichts.
      'no-restricted-globals': ['error', 'localStorage', 'sessionStorage', 'indexedDB', 'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource'],
      'no-restricted-properties': ['error', { object: 'document', property: 'cookie' }, { object: 'navigator', property: 'sendBeacon' }],
    },
  },
  { files: ['site/src/components/ThemeToggle.astro', 'site/src/components/ThemeToggle.astro/**', 'site/src/layouts/Base.astro', 'site/src/layouts/Base.astro/**'], rules: { 'no-restricted-globals': 'off' } },
]);
