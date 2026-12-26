# Was „20 % weniger Sterberisiko“ in Lebensjahren bedeutet

Eigene Rechnung vom 2026-12-26 mit einer deutschen Sterbetafel. Skripte und Daten: [analysis/](analysis/), Aufruf im Ordner mit `python3 lebenszeit.py` und `python3 zusatz.py`.

## Kernerkenntnis

20 % weniger Sterberisiko klingt nach einem Fünftel mehr Leben. Für einen 50-jährigen Menschen in Deutschland sind es rechnerisch etwa ein bis zwei Jahre, und das nur, wenn die Wirkung bis ans Lebensende anhält. Hört man nach zehn Jahren auf, bleiben rund drei Monate. Dranbleiben zählt also viel mehr als früh anfangen: Wer erst mit 60 beginnt, behält etwa drei Viertel bis neun Zehntel des Gewinns. Und der Zufall bleibt groß: Mit 20 % weniger Risiko überlebt man einen sonst gleichen, gleich alten Menschen in 56 von 100 Fällen, nicht in 80.

## Methode

- Sterbewahrscheinlichkeit je Altersgruppe, Deutschland 2021, beide Geschlechter zusammen (WHO Global Health Observatory über Our World in Data). Neuere Werte je Altersgruppe gab es dort nicht. 2021 war ein Pandemiejahr.
- Ab 83 steigt das Risiko so, dass die amtliche Lebenserwartung mit 80 getroffen wird.
- Unabhängige Gegenprobe: Lebenserwartung mit 45 im Modell 82,18, laut Quelle (HMD und UN) 82,23. Mit 65: 84,76 gegenüber 84,81. Für Spanien und die USA höchstens 0,06 Jahre daneben.
- Obergrenze: Das Risikoverhältnis gilt unverändert bis zum Tod. Untergrenze: Die Wirkung lässt ab 50 gleichmäßig nach und ist mit 90 verschwunden. Diese Untergrenze ist eine eigene Annahme.

## Ergebnisse (eigene Rechnung)

| Risiko sinkt um | gewonnene Jahre ab 50, Wirkung bleibt | ab 50, Wirkung lässt nach | ab 65, bleibt | ab 65, lässt nach | nur 10 Jahre lang, ab 50 |
|---|---|---|---|---|---|
| 10 % | 1,0 | 0,4 | 0,8 | 0,2 | 1,4 Monate |
| 20 % | 2,1 | 0,8 | 1,8 | 0,5 | 2,9 Monate |
| 30 % | 3,4 | 1,2 | 2,9 | 0,8 | 4,4 Monate |
| 50 % | 6,6 | 2,3 | 5,7 | 1,4 | 7,3 Monate |

| Tote je 1000 Menschen in zehn Jahren | mit 30 | mit 50 | mit 65 | mit 80 |
|---|---|---|---|---|
| ohne Maßnahme | 6 | 44 | 168 | 551 |
| 20 % weniger Risiko | 5 | 35 | 137 | 473 |

- **Später Start, Risiko 20 % niedriger, gerechnet für heute 50-Jährige:** ab 50 sind es 2,1 Jahre, ab 60 noch 1,8, ab 70 noch 1,4, ab 80 noch 0,8. Lässt die Wirkung im Alter nach, bleiben beim Start mit 60 noch 73 %, mit 70 noch 38 %.
- **Früh aufhören:** Wirkung nur von 50 bis 60: 0,2 Jahre. Bis 70: 0,7. Bis 80: 1,2.
- **Wer lebt länger?** Bei gleichbleibendem Risikoverhältnis RR ist die Chance, einen sonst gleichen Menschen zu überleben, 1/(1+RR). Bei 20 % weniger Risiko 56 %, bei halbem Risiko 67 %, für Nichtraucher gegenüber Rauchern (RR 2,7) 73 %.
- **Zufall:** Zwei gleich alte 50-Jährige mit genau demselben Risiko sterben im Schnitt 12,8 Jahre auseinander.
- **Altersregel geprüft:** Das Sterberisiko steigt von 40 bis 82 um 10,1 % je Jahr und verdoppelt sich etwa alle 7 Jahre. Die Umrechnung im Alterstest der Website (10 mal ln RR) passt dazu. „Risiko wie jemand, der drei Jahre älter ist“ heißt aber nur mit 50 ungefähr drei verlorene Jahre. Mit 70 sind es rund zwei.

## Aufgelöster Widerspruch: „Statine verlängern das Leben nur um Tage“

Auswertungen von Zufallsversuchen berichten wenige Tage. Diese Zahl misst nur den Gewinn, der während der Studie entsteht, und Studien enden nach wenigen Jahren. Im Modell ergibt 10 % weniger Risiko bei 65-Jährigen während fünf Jahren 6 Tage, lebenslang aber bis zu 0,8 Jahre. Beide Zahlen können also gleichzeitig stimmen. „Nur ein paar Tage“ ist daher kein Argument gegen eine Behandlung, und die lebenslange Zahl ist eine Hochrechnung, die kein Versuch belegt.

## Aussagen

### statin-days-in-trials
- Aussage: Während der Laufzeit der Versuche verschoben Statine den Tod im Schnitt um 12,6 Tage.
- Einschränkung: gemessen nur innerhalb der Studiendauer, keine Aussage über das ganze Leben
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 31073857 (meta-analysis)
- Zitat 31073857: "Meta-analysis of 16 trials provided a summary estimate of outcome postponement for all-cause mortality of 12.6 days"
- Gelesen: Zusammenfassung

### postponement-understandable
- Aussage: Gewonnene Zeit gilt als für Laien verständlicher als relative Prozente.
- Einschränkung: Aussage der Autoren, hier nicht als eigener Versuch geprüft
- Sicherheit: low
- Richtung: benefit
- Art: association
- PMID: 31073857 (meta-analysis)
- Zitat 31073857: "a better intuitive understanding among lay persons"
- Gelesen: Zusammenfassung

### earlier-estimate
- Aussage: Eine frühere Auswertung mit anderer Methode kam auf im Median 3,2 Tage ohne und 4,1 Tage mit Vorerkrankung.
- Einschränkung: nur Studien mit veröffentlichten Überlebenskurven, ebenfalls nur die Studiendauer
- Sicherheit: low
- Richtung: benefit
- Art: causal
- PMID: 26408281 (systematic-review)
- Zitat 26408281: "The median postponement of death for primary and secondary prevention trials were 3.2 and 4.1 days, respectively."
- Gelesen: Zusammenfassung

## Grenzen

- Beobachtete Risikoverhältnisse sind oft teilweise verzerrt. Ist nur die Hälfte echt, halbiert sich ungefähr auch der Gewinn.
- Beim Rauchen bleibt nach dem Aufhören ein Teil des Vorteils bestehen. „Zehn Jahre, dann ist alles wie vorher“ gilt dort nicht.
- Durchschnitte. Für einzelne Menschen sagt die Rechnung nichts voraus. Gesunde Jahre sind nicht enthalten.

## Thesen-Kandidat

„Dranbleiben schlägt früh anfangen“: Eine Gewohnheit, die man von 60 bis zum Lebensende behält, bringt mehr Lebenszeit als dieselbe Gewohnheit von 40 bis 60. Zuversicht 80 %. Dafür spricht die Rechnung (nachprüfbar mit `life()` in `lebenszeit.py`), denn die meisten Todesfälle liegen jenseits der 75. Dagegen spricht, dass frühe Schäden (Gefäße, Rauchen) nachwirken. Widerlegt wäre sie durch lange Nachbeobachtung von Versuchen, in denen eine frühe, beendete Maßnahme mehr bringt als eine späte, dauerhafte.

## Was daraus werden kann

- Artikel „Was bringen 20 % weniger Risiko wirklich?“
- Werkzeug „Risiko-Übersetzer“ (siehe `research/ideas/werkzeuge.yaml`): Alter und Prozentzahl aus einer Schlagzeile eingeben, Ausgabe in Todesfällen je 1000 und in Monaten oder Jahren als Spanne. Es braucht keine persönlichen Gesundheitswerte.

## Suchprotokoll

2026-12-26, PubMed: „postponement of death statin trials“, „average postponement of death preventive drugs randomised trials“. Offen: Quelle zur Formel 1/(1+RR), Belege zum Nachlassen relativer Risiken mit dem Alter.
