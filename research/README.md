# Research

Arbeitsbereich für Recherche und Auswertung. Er wird nicht in die Website eingebaut und dort nicht verlinkt, ist in diesem öffentlichen Repo aber für alle lesbar.

- `topics.yaml`: alle Themen mit Priorität und Status
- `_templates/`: Vorlagen für ein neues Thema
- `topics/<id>/protocol.md`: Fragen, Ein- und Ausschlusskriterien, vor der Suche festgelegt
- `topics/<id>/search-log.md`: jede Suche mit Datum und Ergebnis
- `topics/<id>/dossier.md`: ausführliche Vorrecherche mit wörtlichen Belegzitaten. `npm run dossier:check` vergleicht jedes Zitat mit PubMed
- `knowledge-map.md`: Überblick über alle Themen: gesichert, offen, laufende Studien, mögliche Thesen
- `radar/`: getestete Nachrichtenquellen und Neuigkeiten mit Datum
- `topics/<id>/synthesis.md`: Bewertung, Widersprüche, Lücken, Folgerungen für den Artikel

Quellen und belegte Aussagen stehen strukturiert in `data/`. Ablauf: [docs/research-workflow.md](../docs/research-workflow.md).

Keine kopierten Studientexte, PDFs oder persönlichen Gesundheitsdaten ablegen.
