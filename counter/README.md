# Besucherzähler

`worker.js` läuft bei Cloudflare als Worker im Tarif „Workers Free“ und zählt Seitenaufrufe von livelongwise.com. In der Datenbank stehen nur Tag, Seite und Anzahl. IP-Adresse und Browserkennung liest das Programm nicht.

- `/besuch.gif?p=<Seite>&r=<Herkunft>` zählt einen Aufruf, aber nur von livelongwise.com aus.
- `/` zeigt die Auswertung nach Eingabe des Passworts. Der Benutzername ist egal.

Eine Herkunft (`r`) kann das Programm zählen, LiveLongWise überträgt sie aber bewusst nicht. GitHub veröffentlicht diesen Ordner nicht. Nach einer Änderung muss `worker.js` bei Cloudflare neu eingefügt werden. Geprüft wird es von `scripts/counter.test.mjs`.

Adresse: https://livelongwise-zaehler.florian-schwarz2.workers.dev

## Einrichtung im Cloudflare-Dashboard

1. **Datenbank:** „D1 SQL database“ → „Create Database“, Name `livelongwise-zaehler`. Unter „Data location“ „Specify jurisdiction“ und die EU wählen. Das geht nur beim Anlegen.
2. **Worker:** „Workers & Pages“ → „Create application“ → „Start with Hello World!“, Name `livelongwise-zaehler`, „Deploy“. Danach „Edit code“, den ganzen Inhalt durch `worker.js` ersetzen und „Deploy“.
3. **Verbindung:** im Worker „Bindings“ → „Add binding“ → „D1 database“, Variable name `DB`, Datenbank `livelongwise-zaehler`.
4. **Passwort:** „Settings“ → „Variables and Secrets“ → „Add“, Typ „Secret“, Name `PASSWORT`, mindestens 16 Zeichen. Es gehört nie in dieses Repo.
5. **Protokolle aus:** unter „Observability“ Logs und Traces abschalten. Sie können IP-Adressen enthalten.

Datenbank und Worker tragen den Namen des Projekts. Ein weiteres Projekt bekommt beides noch einmal unter eigenem Namen, dazu oben in `worker.js` eigene Werte für `NAME` und `SITE`.

Die Tabelle legt das Programm selbst an. Fehlt etwas, sagt die Adresse des Workers, was.
