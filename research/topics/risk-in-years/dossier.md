# Was „20 % weniger Sterberisiko“ in Lebensjahren bedeutet

Eigene Rechnung mit der amtlichen deutschen Sterbetafel 2024 (Eurostat). Neu gerechnet am 2026-12-27 nach einer Prüfung der eigenen Schlüsse, siehe [Prüfbericht](../../audits/2026-12-27-eigene-schluesse.md). Skripte und Daten: [analysis/](analysis/), Aufruf im Ordner mit `python3 lebenszeit.py`.

## Kernerkenntnis

20 % weniger Sterberisiko klingt nach einem Fünftel mehr Leben. Für einen 50-jährigen Menschen in Deutschland sind es rechnerisch rund ein bis zwei Jahre: 1,9, wenn die Wirkung bis ans Lebensende gleich stark bleibt, und 0,7, wenn sie im Alter allmählich nachlässt. Beruht der Zusammenhang zur Hälfte auf Verzerrung, halbiert sich auch das. Und der Zufall bleibt groß: Mit 20 % weniger Risiko überlebt man einen sonst gleichen, gleich alten Menschen in höchstens 56 von 100 Fällen, nicht in 80. Lässt die Wirkung im Alter nach, sind es nur etwa 52.

Wie viel nach dem Aufhören bleibt, beantwortet die Rechnung nicht, sie setzt es voraus. Beim Rauchstopp und wohl auch beim LDL wirkt gute Zeit nach. Beim Blutdruck schwand der Vorteil nach dem Ende strenger Behandlung in einer Studie ganz, in einer anderen teilweise.

## Methode

- Sterbewahrscheinlichkeit für jedes Lebensjahr bis 94, Deutschland 2024, beide Geschlechter zusammen, Eurostat `demo_mlifetable`. Über 94 steigt das Risiko so, dass die amtliche Restlebenszeit mit 94 getroffen wird.
- Kontrolle: Das Modell gibt die amtliche Restlebenszeit mit 50, 65 und 80 für Deutschland, Spanien, Schweden und Frankreich auf 0,1 Jahre genau wieder. Das prüft den Rechenweg, nicht die Annahmen, denn die Werte stammen aus derselben Tafel.
- Zwei Szenarien, keine Grenzen. „Bleibt“: Das Risikoverhältnis gilt unverändert bis zum Tod. „Lässt nach“: Die Wirkung nimmt vom Startalter an gleichmäßig ab und ist mit 90 verschwunden.
- In Studien schrumpft der Zusammenhang mit der Sterblichkeit im Alter bei Rauchen, Blutdruck und Cholesterin, bei Bewegung nicht (Belege im Prüfbericht, Punkt 11).

## Ergebnisse (eigene Rechnung)

| Risiko sinkt um | gewonnene Jahre ab 50, bleibt | ab 50, lässt nach | ab 65, bleibt | ab 65, lässt nach | nur 10 Jahre lang ab 50, danach sofort vorbei |
|---|---|---|---|---|---|
| 10 % | 0,9 | 0,4 | 0,8 | 0,3 | 1,3 Monate |
| 20 % | 1,9 | 0,7 | 1,7 | 0,7 | 2,6 Monate |
| 30 % | 3,1 | 1,1 | 2,7 | 1,1 | 3,9 Monate |
| 50 % | 6,1 | 2,1 | 5,3 | 2,0 | 6,5 Monate |

| Tote je 1000 Menschen in zehn Jahren | mit 30 | mit 50 | mit 65 | mit 80 |
|---|---|---|---|---|
| ohne Maßnahme | 6 | 39 | 160 | 574 |
| 20 % weniger Risiko | 5 | 32 | 130 | 494 |

- **Wer lebt länger?** Bei gleichbleibendem Hazard Ratio HR ist die Chance, einen sonst gleichen Menschen zu überleben, 1/(1+HR) (bekannte Umformung, PMID 30623465). Bei 20 % weniger Risiko 56 von 100, bei nachlassender Wirkung 52, bei nur zehn Jahren Wirkung 50,4.
- **Zufall:** Zwei gleich alte 50-Jährige mit genau demselben Risiko sterben im Schnitt 12 Jahre auseinander.
- **Altersregel geprüft:** Das Sterberisiko steigt von 40 bis 84 um 10,2 % je Jahr und verdoppelt sich etwa alle 7 Jahre. Die Umrechnung im Alterstest der Website (10 mal ln RR) passt dazu. „Risiko wie jemand, der drei Jahre älter ist“ heißt aber mit 50 rund 2,6 verlorene Jahre und mit 70 rund 1,9.
- **Früh oder spät?** Kein Ergebnis, nur ein Beispiel für die Macht der Annahme (RR 0,8, gerechnet ab 40): Nur von 40 bis 60 bringt 0,3 Jahre, wenn der Schutz sofort endet, und 0,9, wenn er sich alle zehn Jahre halbiert. Ab 60 bis zum Ende bringt 1,7, wenn er sofort voll wirkt. Sammelt sich Schutz an wie beim Nichtrauchen, gewinnt der frühe Start.

## Aufgelöster Widerspruch: „Statine verlängern das Leben nur um Tage“

Auswertungen von Zufallsversuchen berichten wenige Tage. Diese Zahl misst nur den Gewinn, der während der Studie entsteht, und Studien enden nach wenigen Jahren. Im Modell ergibt 10 % weniger Risiko bei 65-Jährigen während fünf Jahren 6 Tage, lebenslang aber bis zu 0,8 Jahre (günstiges Szenario). Beide Zahlen können also gleichzeitig stimmen. „Nur ein paar Tage“ ist daher kein Argument gegen eine Behandlung, und die lebenslange Zahl ist eine Hochrechnung, die kein Versuch belegt.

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

Zurückgezogen am 2026-12-27: „Dranbleiben schlägt früh anfangen“. Das Modell setzte voraus, was es zeigen sollte. Beim Rauchen ist der Satz falsch und könnte zum Aufschieben verleiten.

Neuer Vorschlag: **Es ist fast nie zu spät, aber beim Rauchen und beim LDL zählt früh mehr.** Beim Blutdruck lohnt vor allem, gute Werte dauerhaft zu halten. Zuversicht 75 %. Widerlegt wäre das, wenn lange Nachbeobachtungen von Blutdruckstudien eine ebenso starke Nachwirkung zeigten wie ein Rauchstopp in jungen Jahren. Belege im Prüfbericht, Punkt 5.

## Was daraus werden kann

- Artikel „Was bringen 20 % weniger Risiko wirklich?“
- Werkzeug „Risiko-Übersetzer“ (siehe `research/ideas/werkzeuge.yaml`): Alter und Prozentzahl aus einer Schlagzeile eingeben, Ausgabe in Todesfällen je 1000 und in Monaten oder Jahren als Spanne. Es braucht keine persönlichen Gesundheitswerte.

## Suchprotokoll

2026-12-26, PubMed: „postponement of death statin trials“, „average postponement of death preventive drugs randomised trials“. Ergänzt am 2026-12-27: Quelle zur Formel (30623465) und zum Nachlassen relativer Risiken (39570587, 12493255, 34461040, 18061058).
