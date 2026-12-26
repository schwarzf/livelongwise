# Livelongwise

Website auf Deutsch, Englisch und Spanisch über Gesundheit und Langlebigkeit für weitgehend gesunde Erwachsene. Mit bewerteten Studienaussagen, [Gesamtübersicht](https://livelongwise.com/de/was-wirkt/) und [gewagten Thesen](https://livelongwise.com/de/thesen/).

*Bilingual website (German/English) about health and longevity for generally healthy adults. With rated study findings, an [overview of all statements](https://livelongwise.com/en/what-works/) and [bold theses](https://livelongwise.com/en/theses/).*

Website: https://livelongwise.com/

Das Projekt hieß bis Ende 2026 „Longevity Compass“.

## Aufbau

- `research/`: Recherche und Auswertung, nicht Teil der Website
- `data/`: Quellen und Aussagen mit Evidenzgrad
- `site/`: Website
- `docs/`: [Architektur](docs/architecture.md), [Evidenzbewertung](docs/evidence-grading.md), [Fahrplan](docs/roadmap.md)

## Entwicklung

Benötigt Node.js ab Version 22.23.4.

```bash
npm ci
npm run dev    # lokale Vorschau
npm run validate  # Quellen und Aussagen prüfen
npm test       # Tests der Prüfregeln
npm run check  # Typprüfung
npm run build  # Ausgabe in site/dist
```

Jeder Push auf `main` veröffentlicht die Website über `.github/workflows/deploy.yml`. Dafür muss unter Settings → Pages als Source „GitHub Actions“ eingestellt sein.

## Lizenz

Alle Rechte vorbehalten. Links und kurze Zitate mit Quellenangabe sind willkommen, siehe [LICENSE](LICENSE).

*All rights reserved. Links and short quotations with attribution are welcome, see [LICENSE](LICENSE).*
