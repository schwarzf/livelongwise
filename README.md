# Longevity Compass

Zweisprachige Website (Deutsch/Englisch) über Gesundheit und Langlebigkeit für weitgehend gesunde Erwachsene. Im Aufbau, derzeit nur Platzhalterseiten.

*Bilingual website (German/English) about health and longevity for generally healthy adults. Under construction, placeholder pages only.*

Website: https://schwarzf.github.io/longevity-compass/

## Entwicklung

Benötigt Node.js ab Version 22.23.4.

```bash
npm ci
npm run dev    # lokale Vorschau
npm run check  # Typprüfung
npm run build  # Ausgabe in site/dist
```

Jeder Push auf `main` veröffentlicht die Website über `.github/workflows/deploy.yml`. Dafür muss unter Settings → Pages als Source „GitHub Actions“ eingestellt sein.
