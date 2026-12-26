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

GoatCounter, Konto `florianschwarz`. Ein Zählbild ohne JavaScript in `Base.astro` überträgt nur Pfad und Titel, `referrerpolicy="no-referrer"` unterdrückt die Herkunft. So wird auf dem Gerät nichts ausgelesen. Seiten mit `noindex` werden nicht gezählt. Offen: Vertrag zur Auftragsverarbeitung mit GoatCounter. Änderungen immer zuerst in der Datenschutzerklärung nachziehen.

Einstellungen in GoatCounter (Stand 2026-12-26), auf denen die Datenschutzerklärung beruht: Sessions, User-Agent, Land und Region (nur US, RU, CN) an; Einzelaufrufe und Sprache aus; keine Löschfrist. Referrer und Bildschirmgröße sind dort an, werden von der Website aber nicht gesendet.
