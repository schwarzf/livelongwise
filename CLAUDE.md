# Livelongwise

Dreisprachige (de/en/es) Website zu Gesundheit und Langlebigkeit für weitgehend gesunde Erwachsene. Überblick: `docs/architecture.md`.

- Vor Recherche `docs/research-workflow.md` und `docs/evidence-grading.md` lesen, vor Artikeln `docs/editorial-guidelines.md`. Aktuelle Forschung und Trends: täglich `npm run radar -- 14 --save`, Ablauf, Seiten und Regeln in `docs/news-sources.md`, Ergebnisse in `research/radar/log.md`.
- Quellen, DOIs, PMIDs und Zahlen nie aus dem Gedächtnis eintragen. `checked.level` gibt an, was wirklich gelesen wurde.
- Eigene Schlussfolgerungen gehören als These nach `data/theses/`, nie als Tatsache in Artikel. Regeln: `docs/editorial-guidelines.md`, Abschnitt „Thesen“.
- `research/` nie in die Website einbinden oder dort verlinken.
- Das Repo ist öffentlich: keine persönlichen Daten (Ausnahme: Impressum, vom Betreiber freigegeben), Schlüssel oder kopierten Volltexte.
- Jeder Push auf `main` geht live. Vorher `npm run lint && npm run validate && npm test && npm run check && npm run build && npm run test:site`.
- Artikel ab 2026-12-28 sind kurz: Kernsatz, drei Punkte, Tipps, Warnhinweise sichtbar, alles Weitere in `<Research>` zum Aufklappen (Redaktionsregeln, „Aufbau eines Artikels“).
- Neue Artikel stehen oben: `published` (UTC, `2026-12-27T10:40`) in allen Sprachen gleich setzen und später nicht ändern. `updated` ist das Datum der letzten Änderung. `category` ordnet den Artikel auf der Startseite ein (Namen in `site/src/i18n/topics.ts`).
- Interne Links in Komponenten über `href()` aus `site/src/i18n`, in Artikeln direkt (`/de/schlaf/`). `test:site` meldet kaputte Links.
- Suchmaschinen sind freigegeben. `noindex` haben nur Fehlerseite, Impressum und Datenschutz. Weitere solche Seiten auch im Sitemap-Filter (`site/astro.config.mjs`) ausschließen.
- Neue Funktionen, die Daten speichern oder an Dritte senden: zuerst die Datenschutzerklärung (`datenschutz.mdx`, `privacy.mdx`, `privacidad.mdx`) anpassen.
- Dokumentation auf Deutsch, Bezeichner in Code und Daten auf Englisch.
- `tests/` prüft die gebaute Website, auch ob sie zu Impressum und Datenschutzerklärung passt. Rechtliche Tests nie abschwächen, um einen Fehler zu beheben: zuerst klären, ob Website oder Rechtstext falsch ist.
