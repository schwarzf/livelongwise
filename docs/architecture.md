# Architektur

```
research/  Recherche und Auswertung, nicht Teil der Website
   ↓
data/      Quellen und Aussagen mit Evidenzgrad, in allen Sprachen
   ↓
site/      Astro-Website → GitHub Pages
```

| Pfad | Zweck |
|---|---|
| `research/` | Themenliste, Redaktionsplan (`plan.yaml`), Vorprüfungen (`ideas/`), Protokolle, Suchprotokolle, Synthesen |
| `data/schema.mjs` | Datenmodell und Berechnung der Ampel |
| `data/sources/` | Eine YAML-Datei je Quelle |
| `data/claims/<thema>/` | Eine YAML-Datei je Aussage |
| `data/theses/` | Eine YAML-Datei je These: Argumente, Gegenargumente, Zuversicht, Verlauf |
| `scripts/` | Prüfung der Daten, Import aus PubMed |
| `site/` | Website, Artikel in `site/src/content/articles/<sprache>/` |
| `docs/` | Regeln und Entscheidungen |

## Grundsätze
- **Eine Aussage, eine Stelle.** Artikel in allen Sprachen zeigen dieselbe Aussage aus `data/claims/` mit `<Claim id="…" />`. Einzelne Quellen im Text: `<Cite id="…" />`.
- **Sprachen sind erweiterbar.** Jede Sprache hat eigene URLs (`/de/…`, `/en/…`, `/es/…`). Die Sprachauswahl (`LanguageMenu.astro`) zeigt automatisch alle Sprachen aus `site/src/i18n/index.ts`. Neue Sprache: Abschnitt „Neue Sprache“.
- **Statisch zuerst.** Rechner und Selbstchecks laufen nur im Browser und übertragen keine Eingaben.
- **KI später.** Ein Assistent braucht ein eigenes Backend, weil ein API-Schlüssel nie in die statische Website gehört. Er soll nur auf geprüfte Aussagen aus `data/` zurückgreifen und Quellen nennen.

## Stand
Umgesetzt: Datenmodell, Prüfung, Artikelseiten mit Evidenz-Ampel, Deployment.

## Wissen über Artikel hinaus

| Seite | Entsteht aus |
|---|---|
| `/de/was-wirkt/` | allen Aussagen, die in Artikeln stehen, sortiert nach Urteil |
| `/de/thesen/` | `data/theses/`, Regeln in `docs/editorial-guidelines.md` |
| `/de/themen/…/` | allen Artikeln eines Bereichs, automatisch ab drei Artikeln (`hubMinimum`) |
| `/de/feed.xml` | den 30 neuesten Artikeln |

Texte und Adressen stehen in `site/src/i18n/knowledge.ts`, die Auswahl in `site/src/i18n/topics.ts`. Neue Artikel und Aussagen erscheinen dort von selbst. `tests/knowledge.test.mjs` prüft Inhalt, Verlinkung, strukturierte Daten und Seitengröße. Werden die Thesen zahlreich (etwa ab 15), je These eine eigene Seite anlegen und die Sprungmarken weiterleiten.

## Grafiken zum Übernehmen

- Texte und Zahlen in `site/src/graphics/`, `npm run graphics` zeichnet daraus die Bilder in `site/public/graphics/`. Nach jeder Änderung neu zeichnen und ansehen.
- `<Graphic name="…" />` zeigt Bild, Nutzungsregel, Download und Einbettungscode. Der Link im Code nennt nur den Namen der Website und darf `nofollow` sein, sonst wertet Google ihn womöglich als Linkspam.
- `tests/graphics.test.mjs` vergleicht die Zahlen mit den Rohdaten unter `research/`.

## IQ-Test

`site/src/iq/quiz.mjs` enthält Aufgaben und Auswertung, `draw.mjs` die Zeichnungen, `app.ts` die Bedienung, `site/src/i18n/iq.ts` alle Texte.

- Kein Speicher, keine Anfragen. Das Ergebnis steht nur hinter dem `#` im geteilten Link. Datenschutzerklärung und `tests/iq-browser.test.mjs` hängen daran.
- Der IQ-Wert ist nicht geeicht: angenommen sind im Schnitt 13 von 24 Punkten. Der Hinweis dazu bleibt direkt beim Ergebnis stehen.
- Zwei Links, beide nur hinter dem `#`: `#e=` zeigt ein Ergebnis mit Altersgruppe, `#v=` fordert heraus und enthält nur die Punkte je Bereich. Der Gegner steht danach im Vergleich neben dem eigenen Ergebnis.
- `IqReport.astro` zeigt eine Beispielauswertung mit derselben Rechnung wie der Test.
- Übungsseiten (Zahlenreihen, Muster) und die Beispiele unter dem Test: Aufgaben in `iq/practice.mjs`, Texte in `i18n/practice.ts`, Bausteine `Exercise`, `SeriesTask`, `PatternTask` und `IqGuide`. Sie kommen ohne Skript aus und dürfen keine Aufgabe des Tests zeigen, `tests/practice.test.mjs` prüft das und rechnet alles nach. Ändert sich ihr Inhalt, `iqDate` in `astro.config.mjs` anpassen. Keine weiteren fast gleichen Testseiten anlegen, Google kann das als Spam werten.
- `options[0]` ist immer richtig. Neue Aufgaben brauchen eine nachgerechnete Lösung in `tests/iq.test.mjs`. Wer Anzahl, Reihenfolge oder Formel ändert, verändert auch alte geteilte Links.

## Test „Biologisches Alter“

`site/src/bio/model.mjs` enthält Fragen, Werte und Rechnung, `app.ts` die Bedienung, `site/src/i18n/bio.ts` alle Texte.

- Umrechnung nach Spiegelhalter 2016: Jahre ≈ 10 · ln(Risikoverhältnis). Jeder Wert nennt seine Quelle und steht in deren Zusammenfassung. Eigene Annahmen sind im Code und auf der Seite benannt: mittlere Antworten halbiert, je Richtung zählt der stärkste Faktor ganz und jeder weitere halb, Grenzen −10 und +20.
- Plausibilität: Gesündester gegenüber ungesündestem Lebensstil ergibt in Zhang 2021 ein Verhältnis von 0,45, also rund 8 Jahre. Der Test kommt am Rand auf mehr, weil er auch Fitness, Blutdruck und Befinden abfragt. An Menschen geprüft ist er nicht.
- Es sind Gesundheitsangaben: kein Speicher, keine Anfragen. Die Seite „Neu“ entsteht aus `published` der Artikel und `history` der Thesen, die „Frage des Tages“ aus allen veröffentlichten Aussagen. Beides braucht keine Pflege. Der geteilte Link des Alterstests zeigt das ganze Ergebnis und enthält dafür Alter und Antworten hinter dem `#` (`#a=`), der kurze Link nur den Unterschied in Jahren (`#d=`). Beide Formen müssen lesbar bleiben. Der Hinweis auf die Gesundheitsangaben steht direkt über dem Link. `tests/bio*.test.mjs` und die Datenschutzerklärung hängen daran.
- Hinweise zur Abklärung (hoher Blutdruck, schneller Puls, viel Alkohol, kein Gleichgewicht, schlechtes Befinden) erscheinen immer, auch bei gutem Gesamtergebnis.

## Quiz und Bilder in Artikeln

- `<MythQuiz>` (Mythos oder wahr) und `<TypeTest>` (Selbsttest mit Ergebnis je Typ) laufen nur im Browser, speichern und senden nichts. Ohne JavaScript stehen alle Auflösungen offen da. Bei Gesundheitsthemen braucht ein Selbsttest einen Ausgang für Warnzeichen (`alert`).
- `<CoinFlip>` spielt das Sterberisiko ab 110 als Münzwurf nach.
- `<Drawing>` enthält eigens gezeichnete Bilder. Regeln für fremde Bilder und das Verzeichnis stehen in `docs/image-licenses.md`.

## ESLint

`npm run lint` prüft JavaScript, TypeScript und Astro (`eslint.config.mjs`). In `site/src` sind Speicher- und Netzwerkzugriffe verboten, weil die Datenschutzerklärung sie ausschließt. Ausgenommen ist nur die gemerkte Darstellung.

Noch nicht umgesetzt: Suche, weitere Rechner, KI-Assistent.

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

## Suchmaschinen benachrichtigen

Nach jedem Deployment meldet `scripts/indexnow.mjs` neue und geänderte Seiten per IndexNow an Bing und weitere Suchmaschinen. Google nutzt das Verfahren nicht und liest die Sitemap. Verglichen wird die gebaute mit der veröffentlichten Sitemap, eine Änderung zählt also nur mit neuem `updated`. Gesendet werden nur Adressen aus der Sitemap, nie Daten von Besuchern. Impressum und Datenschutz stehen dort nicht. Die Datei mit dem langen Namen in `site/public/` ist der öffentliche Schlüssel und muss liegen bleiben. Schlägt die Meldung fehl, geht die Website trotzdem online, im Protokoll steht eine Warnung.

## Code der Website

- `layouts/Base.astro` ist der Rahmen, `components/Head.astro` enthält alles für Suchmaschinen, `Header.astro` und `Footer.astro` die Navigation.
- Beide Tests teilen sich `quiz/test-ui.ts` (Abschnitte, Fragenleiste, Teilen). Rechnen und Auswerten stehen getrennt in `iq/quiz.mjs` und `bio/model.mjs`.
- Ziele auf der Startseite: `i18n/goals.ts`.
- `tests/quality.test.mjs` prüft Barrierefreiheit mit axe, Skalen und Navigation.
- TypeScript bleibt bei Version 6, bis `@astrojs/check` und `typescript-eslint` Version 7 unterstützen. Der Eintrag `overrides` in `package.json` hebt `css-what` und `css-select` auf Versionen ohne bekannte Lücken. Er kann weg, sobald `svgo` nachzieht.

## Neue Sprache

1. `languages` in `site/src/i18n/index.ts` sowie `languages` und `translated` in `data/schema.mjs` ergänzen. `npm run check` und `npm run validate` melden danach jeden fehlenden Text.
2. Oberfläche und beide Tests: `site/src/i18n/*.ts`, `site/src/components/Legend.astro`, Sprachaufgaben in `site/src/iq/quiz.mjs`, Fehlerseite `404.astro`.
3. Alle Aussagen und Thesen in `data/`, alle Artikel nach `site/src/content/articles/<sprache>/` mit gleichem `key`, `published` und denselben `<Claim>` und `<Cite>`. Der Dateiname ist die Adresse, nur a bis z, Ziffern und Bindestriche.
4. Adressen von Impressum, Datenschutz und Übersichten in `site/astro.config.mjs`, Vorschaubild `site/public/social-<sprache>.png` samt Eintrag in `docs/image-licenses.md`.
5. Tests in `tests/` um die Sprache erweitern, besonders Pflichtangaben und Hinweise in `site.test.mjs`.
6. Warnhinweise und Notrufnummern möglichst von einer Person mit dieser Muttersprache lesen lassen.
