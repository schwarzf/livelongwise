# Ablauf eines Themas

1. Thema in `research/topics.yaml` wählen, Status auf `researching`.
2. Vorlagen nach `research/topics/<id>/` kopieren und das Protokoll vor der Suche ausfüllen.
3. Zuerst `research/knowledge-map.md` und ein vorhandenes `dossier.md` lesen: Zitate mit `npm run dossier:check` prüfen, Lücken gezielt nachlesen.
   Dann suchen: Leitlinien, Übersichten, RCTs, neue Studien, Gegenbelege und Schäden. Jede Suche protokollieren.
4. Quellen anlegen: `npm run source:add -- <PMID> <Typ>`. Danach lesen und `checked.level` ehrlich setzen.
5. Zentrale Aussagen in `data/claims/<id>/` als `draft` anlegen. Absolute Effekte nennen, wo möglich.
6. `synthesis.md` schreiben, Aussagen gegen die Quellen prüfen und auf `reviewed` setzen.
7. Artikel auf Deutsch, Englisch und Spanisch schreiben, Regeln in `editorial-guidelines.md` beachten.
8. `npm run validate` ausführen.

Quellen, DOIs und Zahlen nie aus dem Gedächtnis eintragen. Prüfen, ob eine Arbeit zurückgezogen oder korrigiert wurde. Prioritätsthemen mindestens jährlich neu prüfen.
