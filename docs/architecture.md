# Architektur

```
research/  Recherche und Auswertung, nicht Teil der Website
   ↓
data/      Quellen und Aussagen mit Evidenzgrad, zweisprachig
   ↓
site/      Astro-Website → GitHub Pages
```

| Pfad | Zweck |
|---|---|
| `research/` | Themenliste, Protokolle, Suchprotokolle, Synthesen |
| `data/schema.mjs` | Datenmodell und Berechnung der Ampel |
| `data/sources/` | Eine YAML-Datei je Quelle |
| `data/claims/<thema>/` | Eine YAML-Datei je Aussage |
| `scripts/` | Prüfung der Daten, Import aus PubMed |
| `site/` | Website, Artikel in `site/src/content/articles/<sprache>/` |
| `docs/` | Regeln und Entscheidungen |

## Grundsätze
- **Eine Aussage, eine Stelle.** Artikel in allen Sprachen zeigen dieselbe Aussage aus `data/claims/` mit `<Claim id="…" />`. Einzelne Quellen im Text: `<Cite id="…" />`.
- **Sprachen sind erweiterbar.** Jede Sprache hat eigene URLs (`/de/…`, `/en/…`). Neue Sprache: `site/src/i18n/index.ts` und `languages`/`translated` in `data/schema.mjs` ergänzen.
- **Statisch zuerst.** Rechner und Selbstchecks laufen nur im Browser und übertragen keine Eingaben.
- **KI später.** Ein Assistent braucht ein eigenes Backend, weil ein API-Schlüssel nie in die statische Website gehört. Er soll nur auf geprüfte Aussagen aus `data/` zurückgreifen und Quellen nennen.

## Stand
Umgesetzt: Datenmodell, Prüfung, Artikelseiten mit Evidenz-Ampel, Deployment.
Noch nicht umgesetzt: Suche, Rechner, KI-Assistent.

## Besucherzählung

Trackboxx, Website-ID `TB-61828899`, Vertrag zur Auftragsverarbeitung vom 27.10.2026 (liegt beim Betreiber). Statt `tracker.js` lädt `Base.astro` dessen Zählbild direkt und ohne JavaScript. Das Originalskript würde Bildschirmgröße, Zeitzone, Herkunft und Klicks auf fremde Links übertragen und `localStorage` lesen. Der direkte Aufruf ist vom Anbieter nicht dokumentiert: Bleiben die Zahlen aus, zuerst hier nachsehen. Seiten mit `noindex` werden nicht gezählt. Änderungen immer zuerst in der Datenschutzerklärung nachziehen.

## Darstellung und Suchmaschinen

- Hell oder dunkel folgt dem System. `ThemeToggle.astro` speichert nur eine Abweichung davon, in `localStorage` unter `theme`.
- `Base.astro` setzt Titel, Beschreibung, `canonical`, `hreflang`, Vorschaubild und strukturierte Daten. `seoTitle` im Artikelkopf ist der Titel für Suchergebnisse.

## Tests

| Befehl | Prüft |
|---|---|
| `npm run validate`, `npm test` | Daten, Quellen, Übersetzungen, Bewertungsregeln |
| `npm run test:site` | Gebaute Website: interne Links, Suchmaschinen-Angaben, Pflichtangaben, KI-Hinweis, keine Cookies und keine nicht beschriebenen fremden Server, Umschalter und Handybreite im Browser |
| `npm run check:sources` | Bei PubMed: Studie zurückgezogen, verschwunden oder verwechselt? Läuft montags automatisch |

Vor jeder Veröffentlichung laufen die ersten beiden Zeilen, bei Fehlern geht nichts online. Die Tests sichern ab, dass die Website zu den Rechtstexten passt. Eine Rechtsberatung ersetzen sie nicht.
