# Was bringt wirklich wie viel Lebenszeit? Eine ehrliche Rangliste ab 50

Stand 2026-12-27. Eigene Rechnung mit der deutschen Sterbetafel 2024 (Eurostat). Die Regeln standen vor der Rechnung fest: [METHODE.md](analysis/METHODE.md). Nachrechnen: im Ordner `analysis` mit `python3 rangliste.py`.

## Kernerkenntnis

Eine genaue Rangliste gibt es nicht, aber es gibt klare Größenklassen. Mit 50 mit dem Rauchen aufzuhören bringt im Mittel etwa 3 bis 6 Jahre. Blutdruck senken, LDL senken und andere gut geprüfte Behandlungen bringen den Menschen, die sie brauchen, ein paar Monate bis gut ein Jahr. Eine Darmspiegelung bringt im Durchschnitt aller Teilnehmenden nur 10 bis 22 Tage. Dieser Durchschnitt täuscht: Rund 6 von 1000 entgehen dem Tod durch Darmkrebs und gewinnen je etwa 11 Jahre, die übrigen gewinnen nichts. Von Platz 4 bis 18 sind benachbarte Plätze austauschbar: In 20.000 Ziehungen stimmte die Reihenfolge zweier Nachbarn dort nur in 48 bis 73 % der Fälle.

Beim Vergleich mit der Literatur fiel etwas auf. Eine viel beachtete Auswertung nennt 110 gewonnene Tage durch die kleine Darmspiegelung (37639247). Die Zahl lässt sich mit „2 % weniger Todesfälle mal 15 Jahre“ nachbilden. Nach unserer Rechnung wären bei 2 % weniger Todesfällen in 15 Jahren aber nur etwa 8 Tage gewonnen. Das ist unsere Rekonstruktion, den Methodenteil konnten wir nicht lesen.

## Die Rangliste

Unterschied der mittleren Restlebenszeit ab 50. „Lässt nach“: Die Wirkung schwindet bis 90 gleichmäßig auf null. „Bleibt“: Sie gilt bis zum Tod. Das sind zwei Szenarien, keine Grenzen. Die ganze Spanne nimmt zusätzlich die Unsicherheit der Studie auf. Den Rang bestimmt die Mitte beider Szenarien, bei reiner Beobachtung mit halber Wirkung.

| Platz | Maßnahme | Für wen | Beweis | lässt nach bis bleibt | wenn nur die Hälfte echt ist | ganze Spanne | mögliche Plätze (90 %) | Zeit dafür | PMID |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Rauchstopp mit 50 | täglich Rauchende | Versuch | 31 bis 72 Mon. | – | 22 bis 79 Mon. | 1 bis 2 | spart Zeit | 38329816, 15213107 |
| 2 | Mittelmeerkost-Programm | erhöhtes Herzrisiko | Versuch | 15 bis 34 Mon. | – | 4 bis 60 Mon. | 1 bis 8 | Kochen und Einkauf | 36990505 |
| 3 | Sehr viel Alkohol (ab 65 g am Tag) aufgeben | etwa ab 5 Gläsern am Tag | natürl. Experiment | 13 bis 31 Mon. | – | 9 bis 40 Mon. | 2 bis 5 | keine, Entzug nur ärztlich begleitet | 37000449, 26359785 |
| 4 | Blutdruck um 10 mmHg senken | Bluthochdruck | Versuch | 6 bis 15 Mon. | – | 4 bis 18 Mon. | 4 bis 11 | Minuten am Tag | 26724178 |
| 5 | Nicht sozial isoliert sein | sozial Isolierte | **nur Beobachtung** | 12 bis 29 Mon. | 6 bis 14 Mon. | 0 bis 34 Mon. | 3 bis 17 | Stunden je Woche | 37337095 |
| 6 | GLP-1-Mittel („Abnehmspritze“) | Diabetes oder Herzkrankheit | Versuch | 7 bis 13 Mon. | – | 4 bis 18 Mon. | 4 bis 11 | Minuten je Woche | 40892610 |
| 7 | Kaliumsalz statt Kochsalz | Schlaganfall oder Bluthochdruck, China, gesunde Nieren | Versuch | 6 bis 13 Mon. | – | 4 bis 21 Mon. | 4 bis 12 | keine | 38588546 |
| 8 | Nüsse, 28 g am Tag | alle ohne Nussallergie | **nur Beobachtung** | 10 bis 26 Mon. | 5 bis 13 Mon. | 0 bis 34 Mon. | 3 bis 17 | keine | 27916000 |
| 9 | LDL um 1 mmol/l senken, hohes Risiko | Herzkrankheit oder hohes Risiko | Versuch | 6 bis 11 Mon. | – | 4 bis 14 Mon. | 5 bis 12 | Sekunden am Tag | 21067804 |
| 10 | LDL um 1 mmol/l senken, keine Gefäßkrankheit | ohne Gefäßkrankheit | Versuch | 3 bis 10 Mon. | – | 1 bis 17 Mon. | 5 bis 15 | Sekunden am Tag | 22607822 |
| 11 | Krafttraining | bisher ohne Krafttraining | **nur Beobachtung** | 7 bis 17 Mon. | 3 bis 8 Mon. | 0 bis 25 Mon. | 4 bis 18 | 45 min je Woche = 1,7 Monate | 35228201 |
| 12 | Trainingsprogramm | Ältere, im Schnitt 74 | Versuch | 3 bis 8 Mon. | – | -4 bis 19 Mon. | 5 bis 23 | 150 min je Woche = 5,8 Monate | 32020543 |
| 13 | Sich nicht einsam fühlen | Einsame | **nur Beobachtung** | 6 bis 14 Mon. | 3 bis 7 Mon. | 0 bis 19 Mon. | 6 bis 18 | Stunden je Woche | 37337095 |
| 14 | 7 statt 5 Stunden Schlaf | Kurzschläfer | **nur Beobachtung** | 5 bis 12 Mon. | 2 bis 6 Mon. | 0 bis 14 Mon. | 7 bis 19 | keine Rechnung | 28889101 |
| 15 | Feinstaub (PM2,5) um 5 µg/m³ senken | alle | natürl. Experiment | 2 bis 5 Mon. | – | 1 bis 9 Mon. | 10 bis 17 | liegt meist nicht bei dir | 34998464 |
| 16 | Vitamin D als Kapsel | ohne Mangelkrankheit | Versuch | 2 bis 4 Mon. | – | -2 bis 10 Mon. | 9 bis 23 | Sekunden am Tag | 35727272 |
| 17 | Lungenkrebs-Früherkennung (CT) | stark Rauchende | Versuch | 55 bis 91 Tage | – | 1 bis 4 Mon. | 13 bis 17 | etwa ein halber Tag im Jahr | 35921047 |
| 18 | Multivitamin | alle | Versuch | 25 bis 64 Tage | – | -2 bis 6 Mon. | 12 bis 23 | Sekunden | 23255568 |
| 19 | Darmspiegelung | alle ab 50 | Versuch | 10 bis 22 Tage | – | 6 bis 31 Tage | 17 bis 19 | 1 bis 2 Tage je Untersuchung | 36215714 |
| 20 | Jährliche Grippeimpfung ab 60 | alle ab 60 | Versuch | 5 bis 12 Tage | – | 3 bis 16 Tage | 18 bis 20 | rund eine Stunde im Jahr | 29388197, 39298083 |
| 21 | Sicherheitsgurt | wer sich sonst nicht anschnallt | natürl. Experiment | 3 bis 4 Tage | – | 3 bis 5 Tage | 19 bis 21 | Sekunden | 12479905 |
| 22 | Rauchmelder | Wohnung ohne Melder | **nur Beobachtung** | 1,0 bis 1,6 Tage | 0,6 bis 1,0 Tage | 0,0 bis 2,2 Tage | 21 bis 23 | Minuten im Jahr | 9613913 |
| 23 | Fahrradhelm | Radfahrende ohne Helm | **nur Beobachtung** | 0,7 bis 1,2 Tage | 0,4 bis 0,7 Tage | 0,0 bis 1,8 Tage | 21 bis 23 | Sekunden | 29677686 |
| ohne | Eisbad | Gesunde | keine Sterbedaten | keine Zahl möglich | – | – | – | Minuten | 39879231 |

**So liest man das richtig**
- Jede Zeile gilt nur für die genannte Gruppe. Wer nie geraucht hat, gewinnt durch Platz 1 nichts.
- Zeilen nicht addieren. Wer an einer Ursache nicht stirbt, stirbt später an einer anderen.
- Gezählt wird nur Lebenszeit. Kraft, Selbstständigkeit, weniger Schlaganfälle und Lebensfreude fehlen. Gerade bei Bewegung, Schlaf und Freundschaft ist das ein großer Teil des Nutzens.
- Die Dosis bestimmt den Platz mit. 10 mmHg und 1 mmol/l sind gesetzte Schritte. Mit 5 mmHg wären es 3 bis 7 Monate, mit 20 mmHg rechnerisch 12 bis 29. LDL um 2 statt 1 mmol/l: 11 bis 22 statt 6 bis 11.
- Zeitangaben sind eigene Schätzungen. 150 Minuten Training je Woche kosten ab 50 zusammen 5,8 Monate Lebenszeit, 45 Minuten Krafttraining 1,7.

**Maßstab Lebensumstände (keine Maßnahme, nicht im Rang):** Frauen haben mit 50 im Mittel noch 34,6 Jahre, Männer 30,6 (Eurostat, 2024). Das sind 48 Monate Unterschied. Zwischen den ärmsten und den wohlhabendsten Gegenden Deutschlands liegen ab Geburt 4,3 Jahre bei Frauen und 7,2 bei Männern (40161013). Das ist mehr als fast jede Zeile der Tabelle. Es ist ein Vergleich von Gegenden, kein Beweis für die Wirkung von Geld.

## Durchschnitt gegen Einzelfall

| | Durchschnitt aller (Wirkung bleibt) | Wer gewinnt? | Wie viel gewinnen diese? | Wer gewinnt nichts? |
|---|---|---|---|---|
| Darmspiegelung | 22 Tage | 5,9 von 1000 | etwa 11 Jahre | 994 von 1000 |
| Lungenkrebs-Früherkennung, stark Rauchende | 91 Tage | 19 von 1000 | etwa 14 Jahre | 981 von 1000 |
| Sicherheitsgurt, sonst nie angeschnallt | 4 Tage | 0,9 von 1000 | etwa 14 Jahre | 999 von 1000 |

Bei einem Blutfettsenker geht diese Aufteilung nicht. Ohne Gefäßkrankheit sterben im Modell in 10 Jahren 31,6 statt 28,8 von 1000, in 20 Jahren 114 statt 105. Ob wenige viel gewinnen oder viele wenig, kann keine Studie sehen: Beide Fälle ergeben dieselben Kurven. „Jeder lebt sieben Monate länger“ wäre also eine Erfindung.

## Passt das zu dem, was andere veröffentlicht haben?

| Thema | Veröffentlicht | Unsere Rechnung | Warum anders |
|---|---|---|---|
| Rauchstopp um 50 | 6 Jahre (15213107, 23343063) | 2,6 bis 6,0 Jahre | „Bleibt“ passt genau. „Lässt nach“ ist beim Rauchen zu streng, 6 Jahre ist der bessere Wert |
| Viel Alkohol | 4 bis 5 Jahre ab 40 bei über 350 g je Woche (29676281) | 1,1 bis 2,6 Jahre | Wir nehmen das kleinere Risiko aus der Auswertung von 107 Kohorten. Mit dem Wert aus eineiigen Zwillingen (26359785) wären es 2,7 bis 7 Jahre. Unser Wert ist also eher zu niedrig |
| Strenger Blutdruck | 2,9 Jahre mit 50 (0,9 bis 5,0) (32101262) | 0,5 bis 1,2 Jahre für 10 mmHg | Dahinter steht eine viel stärkere Wirkung (rechnerisch 28 % weniger Todesfälle statt 13 %), aus einem Versuch, der vorzeitig endete. Später war sein Vorteil verschwunden (36223105) |
| Statine | 12,6 Tage in der Studienzeit (31073857) | 3 bis 11 Monate | Andere Fenster: wenige Jahre gegen das ganze Restleben |
| Bewegung | 4,5 Jahre bei sehr viel, ab 40 (23139642) | Versuche 3 bis 8 Monate, Kohorten 15 bis 39 | Kohorten vergleichen Menschen, die sich auch sonst unterscheiden. Versuche sind kurz, und die Teilnehmenden sind älter |
| Feinstaub | 0,61 Jahre je 10 µg/m³ in den USA (19164188), 0,64 Jahre je 10 µg/m³ gröberer Staub in China (28893980) | 0,2 bis 0,45 Jahre je 5 µg/m³ | Passt gut zusammen |
| „Microlives“ | 1 halbe Stunde je Tag. Statin +1, erste 20 Minuten Bewegung +2, 15 bis 24 Zigaretten −10 | 1 am Tag entspricht ab 50 rund 8 Monaten. Also Statin 8, Bewegung 16, Rauchen 82 Monate | Statin und Rauchen passen. Bewegung liegt dort doppelt so hoch wie in den Versuchen, weil Kohortenwerte ohne Abzug eingehen |

**Zu den Microlives** (23247978): Das Original war nicht erreichbar, die Werte stammen aus der Wikipedia-Tabelle dazu und sind vor Nutzung zu prüfen. Einen veröffentlichten Grundsatzartikel dagegen haben wir nicht gefunden. Unsere eigenen Einwände: Die Einheit setzt voraus, dass die Wirkung ursächlich ist und lebenslang gleich bleibt. Sie klingt nach einem täglichen Guthaben, obwohl niemand abends 30 Minuten länger lebt. Und sie zeigt keine Unsicherheit. Spiegelhalter warnt selbst, dass die Wahl des Vergleichsmenschen das Ergebnis stark verändert (27496144).

**Zu den 110 Tagen:** Aus der Zusammenfassung lassen sich die Werte nachbilden, wenn man nur (1 − relatives Risiko) mit der Nachbeobachtungszeit malnimmt:

| Test | Rechnung | veröffentlicht | Fläche zwischen den Überlebenskurven, unsere Rechnung |
|---|---|---|---|
| Koloskopie | 1 % von 10 Jahren = 37 Tage | 37 (−146 bis 146) | 2 Tage |
| Kleine Darmspiegelung | 2 % von 15 Jahren = 110 Tage | 110 (0 bis 274) | 8 Tage |
| Lungen-CT | 3 % von 10 Jahren = 110 Tage | 107 (−286 bis 430) | 8 Tage |

Bei der Koloskopie ist der Eingangswert öffentlich: 0,99 mit Bereich 0,96 bis 1,04 (36214590). Genau daraus folgen 37, 146 und −146. 1 % weniger *Todesfälle* ist aber nicht 1 % mehr *Lebenszeit*, denn die meisten überleben die zehn Jahre sowieso. Gegenprobe ohne Modell: Ein Hundertstel weniger bei 11 Todesfällen je 100 Menschen ist rund 1 verhinderter Todesfall je 1000. Selbst wenn jeder davon am ersten Tag passiert wäre, kämen in zehn Jahren höchstens 4 Tage je Teilnehmer heraus. Drei Leserbriefe und eine Antwort der Autoren (38165696, 38165670, 38165695) sind erschienen, ihren Inhalt konnten wir nicht lesen. Vielleicht steht der Einwand dort schon. Das heißt nicht, dass Früherkennung nutzlos ist. Es heißt, dass die Zahl weder für noch gegen sie taugt.

## Überschätzt und unterschätzt

**Überschätzt, gemessen an Lebenszeit**
- *Vitaminkapseln und Eisbad.* In Versuchen kein gesicherter Unterschied bei der Sterblichkeit, beim Eisbad gibt es gar keine Daten dazu.
- *Früherkennung als Ersatz fürs Aufhören.* Stark Rauchende gewinnen durch die CT-Untersuchung im Mittel 2 bis 3 Monate, durch den Rauchstopp 31 bis 72. Beides zusammen ist sinnvoll, ersetzen kann sie ihn nicht.
- *Mittelmeerkost auf Platz 2.* Den Platz hat unsere Regel vergeben, wir halten ihn für zu hoch (siehe unten).

**Unterschätzt**
- *Blutdruck und LDL.* Unspektakulär, aber die am besten geprüften Monate der Liste.
- *Soziale Isolation.* Der Zusammenhang ist mehr als doppelt so stark wie beim Gefühl der Einsamkeit (Risiko +32 gegen +14 %). Ob mehr Kontakt das Leben verlängert, ist unbewiesen.
- *Was längst wirkt.* Gurt und Rauchmelder stehen unten, weil fast alle sie schon nutzen. Der Gewinn ist verbucht. Wer sie weglässt, zahlt ihn zurück. Bei Jüngeren zählt ein Unfalltod zudem viel mehr verlorene Jahre.

## Angriff auf die eigene Rangfolge

1. **Welche Plätze sind austauschbar?** 20.000 Ziehungen, in denen Studienfehler, Nachlassen und Verzerrung zufällig schwanken. Von 253 Paaren haben 155 (61 %) in mindestens 90 % der Ziehungen dieselbe Reihenfolge. Von den 22 Nachbarpaaren sind es nur 5. Sicher sind diese Stufen:
   - A: Rauchstopp (Platz 1 in 94 % der Ziehungen)
   - B: sehr viel Alkohol aufgeben, darüber oder darunter Mittelmeerkost (56 zu 44)
   - C: Platz 4 bis 14, Behandlungen und Lebensweise. Blutdruck, GLP-1, Kaliumsalz und LDL bei hohem Risiko liegen nur in 50 bis 83 % der Ziehungen vor Nüssen, Krafttraining oder Trainingsprogramm
   - C2: Feinstaub, Vitamine, Lungen-CT. Die vier genannten Behandlungen liegen in mindestens 95 % der Ziehungen davor, die beobachteten Lebensweisen nicht
   - D: Darmspiegelung, Grippeimpfung
   - E: Gurt, dann Rauchmelder und Helm
2. **Die Hälfte ist eine Setzung.** Ist der Zusammenhang voll echt, steigt Krafttraining von Platz 11 auf 6 und Nüsse von 8 auf 5. Ist er gar nicht echt, fallen Isolation, Nüsse, Krafttraining, Einsamkeit und Schlaf auf Platz 17 bis 21. Der Rang dieser fünf Zeilen misst vor allem unseren Glauben an Kohorten.
3. **Mittelmeerkost.** Die Netzwerk-Auswertung nennt 28 % weniger Todesfälle (36990505). Der größte Einzelversuch fand in der Gesamtsterblichkeit keinen Unterschied zu fettarmer Kost: 1,0 (0,81 bis 1,24) (30864165). Das kleine Lyon-Experiment mit 605 Herzkranken zieht den Wert nach oben. Rechnet man mit dem Wert, den dieselbe Auswertung für fettarme Kost nennt (16 % weniger), bleiben 8 bis 18 Monate, also Stufe C.
4. **Kaliumsalz.** Praktisch ein einziger chinesischer Versuch trägt das Ergebnis. Ohne ihn ist es nicht mehr gesichert (41578335). Für Deutschland, wo das meiste Salz aus Brot, Wurst und Fertigessen kommt, ist der Gewinn wahrscheinlich kleiner. Das ist unsere Einschätzung.
5. **Grippeimpfung.** Die Wirkung gegen Ansteckung ist hier als Schutz vor Tod eingesetzt, das ist eher günstig. Ein natürliches Experiment in England fand um den 65. Geburtstag gar keinen Unterschied (32120383). Nach einem frischen Herzinfarkt ist der Nutzen dagegen deutlich größer (35486404).
6. **Darmspiegelung.** Für Menschen, die wirklich hingehen, nennt der einzige große Koloskopie-Versuch 0,70, aber mit einem Bereich von 0,26 bis 1,25 (42102826). Unser Wert stützt sich auf die kleine Spiegelung.
7. **Verschiedene Menschen in einer Liste.** Ein Trainingsversuch mit 74-Jährigen und ein Rauchstopp mit 50 sind streng genommen nicht vergleichbar. Die Startgefahr je Gruppe haben wir geschätzt. Setzt man überall den Durchschnitt ein, ändert sich kein Rangwert um mehr als 3 Monate.

## Aussagen

### rauchstopp-mit-50
- Aussage: Wer mit 50 aufhört zu rauchen, gewinnt gegenüber Weiterrauchenden im Mittel etwa 3 bis 6 Jahre. Veröffentlichte Schätzungen liegen bei 6 Jahren. Ein Versuch mit Aufhörprogramm fand weniger Todesfälle: 8,83 statt 10,38 je 1000 Personenjahre.
- Einschränkung: Die Größe stammt aus Kohorten. Der Versuch prüfte ein Programm bei Menschen mit verengten Atemwegen, nicht das Aufhören selbst.
- Sicherheit: high
- Richtung: benefit
- Art: causal
- PMID: 15213107 (cohort) ; 23343063 (cohort) ; 38329816 (cohort) ; 15710956 (rct)
- Zitat 15213107: "Cessation at age 60, 50, 40, or 30 years gained, respectively, about 3, 6, 9, or 10 years of life expectancy."
- Zitat 15213107: "cessation at age 50 halved the hazard"
- Zitat 23343063: "gained about 10, 9, and 6 years of life, respectively, as compared with those who continued to smoke"
- Zitat 38329816: "current smokers had higher hazard ratios for death compared with never smokers (2.8 for women, 2.7 for men)"
- Zitat 15710956: "All-cause mortality was significantly lower in the special intervention group than in the usual care group (8.83 per 1000 person-years vs. 10.38 per 1000 person-years; P = 0.03)."
- Gelesen: Zusammenfassung

### sehr-viel-alkohol
- Aussage: 65 g Alkohol und mehr am Tag gehen mit 35 % höherer Sterblichkeit einher als lebenslange Abstinenz. Wer davon ganz loskommt, gewinnt rechnerisch etwa 13 bis 31 Monate.
- Einschränkung: Beobachtung, gestützt durch eineiige Zwillinge. Kein Versuch hat Aufhören und Sterblichkeit geprüft. Ob das Risiko nach dem Aufhören ganz zurückgeht, ist offen.
- Sicherheit: moderate
- Richtung: harm
- Art: causal
- PMID: 37000449 (meta-analysis) ; 26359785 (cohort, Zwillinge) ; 29676281 (cohort)
- Zitat 37000449: "and 65 or more grams (RR, 1.35; 95% CI, 1.23-1.47; P < .001)"
- Zitat 26359785: "within discordant monozygotic (MZ) twin pairs (HR = 2.24, 95% CI = 1.31-3.85), with comparable effect size"
- Zitat 29676281: "or >350 g per week had lower life expectancy at age 40 years of approximately 6 months, 1-2 years, or 4-5 years, respectively"
- Gelesen: 37000449 Volltextteile samt Tabelle 2, sonst Zusammenfassung

### blutdruck-monate
- Aussage: 10 mmHg weniger oberer Blutdruck senkte die Sterblichkeit in Versuchen um 13 %. Das entspricht ab 50 etwa 6 bis 15 Monaten.
- Einschränkung: Hochrechnung auf das ganze Leben, die Versuche dauerten wenige Jahre. Viele Teilnehmende hatten ein erhöhtes Risiko.
- Sicherheit: high für die Wirkung, low für die Zahl der Monate
- Richtung: benefit
- Art: causal
- PMID: 26724178 (meta-analysis) ; 32101262 (rct)
- Zitat 26724178: "led to a significant 13% reduction in all-cause mortality (0·87, 0·84-0·91)"
- Zitat 32101262: "At age 50 years, the estimated residual survival was 37.3 years with intensive treatment and 34.4 years with standard treatment (difference, 2.9 years [95% CI, 0.9-5.0 years]; P = .008)."
- Gelesen: Zusammenfassung

### ldl-hohes-und-niedriges-risiko
- Aussage: Je 1 mmol/l weniger LDL sank die Sterblichkeit insgesamt um 10 %, bei Menschen ohne Gefäßkrankheit um 9 %. Auf das ganze Leben gerechnet sind das ab 50 etwa 6 bis 11 und 3 bis 10 Monate.
- Einschränkung: Der kurzfristige Nutzen unterscheidet sich stark. Ohne Gefäßkrankheit wären es im Modell nach fünf Jahren 11 statt 12 Tote je 1000. „Ohne Gefäßkrankheit“ heißt nicht „niedriges Risiko“.
- Sicherheit: high für die Wirkung, low für die Zahl der Monate
- Richtung: benefit
- Art: causal
- PMID: 21067804 (meta-analysis) ; 22607822 (meta-analysis) ; 31073857 (meta-analysis)
- Zitat 21067804: "all-cause mortality was reduced by 10% per 1·0 mmol/L LDL reduction (RR 0·90, 95% CI 0·87-0·93; p<0·0001)"
- Zitat 22607822: "all-cause mortality (RR 0·91, 95% CI 0·85-0·97), and the proportional reductions were similar by baseline risk"
- Zitat 31073857: "Meta-analysis of 16 trials provided a summary estimate of outcome postponement for all-cause mortality of 12.6 days"
- Gelesen: Zusammenfassung

### glp1-hohes-risiko
- Aussage: GLP-1-Mittel senkten bei Menschen mit hohem Risiko die Sterblichkeit in 21 Versuchen um 12 %, hochgerechnet etwa 7 bis 13 Monate ab 50.
- Einschränkung: Mittlere Dauer 2,4 Jahre. Gilt nicht für gesunde Menschen, die abnehmen möchten.
- Sicherheit: high für die Wirkung, very-low für die Zahl der Monate
- Richtung: benefit
- Art: causal
- PMID: 40892610 (meta-analysis)
- Zitat 40892610: "GLP-1 RAs reduced all-cause death (incidence rate ratio [IRR]: 0.88; 95% CI: 0.84-0.92; needed to treat [NNT] = 121)"
- Zitat 40892610: "Mean follow-up duration was 2.4 years."
- Gelesen: Zusammenfassung

### bewegung-versuch-gegen-kohorte
- Aussage: In Kohorten sterben ausreichend Aktive 31 % seltener, rechnerisch 15 bis 39 Monate. In Versuchen mit Älteren waren es 7 %, statistisch nicht gesichert, also 3 bis 8 Monate, möglich sind auch null oder mehr als ein Jahr.
- Einschränkung: Die Versuche liefen meist kurz, das Durchschnittsalter war 74. Weniger Stürze und bessere Körperfunktion sind belegt und zählen hier nicht mit.
- Sicherheit: low
- Richtung: mixed
- Art: association
- PMID: 32020543 (meta-analysis) ; 36854652 (meta-analysis)
- Zitat 32020543: "mortality (RR = 0.93, 95% CI 0.83-1.04), although a lower mortality risk was observed in the former group when separately analyzing clinical populations (RR = 0.67, 95% CI 0.48-0.95)"
- Zitat 36854652: "Associations were stronger for all-cause (relative risk (RR) at 8.75 mMET-hours/week: 0.69, 95% CI 0.65 to 0.73)"
- Gelesen: Zusammenfassung

### nur-beobachtung
- Aussage: Bei Nüssen, Krafttraining, Isolation, Einsamkeit und kurzem Schlaf gibt es nur Zusammenhänge mit der Sterblichkeit. Voll echt wären es je nach Zeile 5 bis 29 Monate, halb echt 2 bis 14, sonst null.
- Einschränkung: Eine Genstudie fand für kurzen Schlaf keinen ursächlichen Zusammenhang mit der Sterblichkeit.
- Sicherheit: very-low
- Richtung: mixed
- Art: association
- PMID: 27916000 (meta-analysis) ; 35228201 (meta-analysis) ; 37337095 (meta-analysis) ; 28889101 (meta-analysis) ; 39883542 (cohort)
- Zitat 27916000: "all-cause mortality, 0.78 (95% CI: 0.72-0.84, I2 = 66%, n = 15)"
- Zitat 35228201: "Muscle-strengthening activities were associated with a 15% lower risk of all-cause mortality (RR 0.85; 95% CI 0.79 to 0.93; p<0.001)"
- Zitat 37337095: "pooled effect size for social isolation, 1.32; 95% confidence interval (CI), 1.26 to 1.39; P < 0.001; pooled effect size for loneliness, 1.14; 95% CI, 1.08 to 1.20; P < 0.001"
- Zitat 28889101: "the pooled relative risk (RR) was 1.06 (95% CI, 1.04-1.07) per 1-hour reduction"
- Zitat 39883542: "We found no causal association between sleep duration, short sleep, long sleep, chronotype, daytime sleepiness, insomnia, and mortality risk."
- Gelesen: 35228201 Volltextteile samt Tabelle 1, sonst Zusammenfassung

### frueherkennung-durchschnitt-taeuscht
- Aussage: Eine Darmspiegelung bringt ab 50 im Mittel 10 bis 22 Tage. Dahinter stehen etwa 6 von 1000 Menschen, die je rund 11 Jahre gewinnen. In Versuchen mit der kleinen Spiegelung starben nach 15 Jahren 0,13 von 100 weniger an Darmkrebs.
- Einschränkung: Lebenslange Hochrechnung. Schäden und Überdiagnosen sind nicht abgezogen. Die eine große Koloskopie-Studie fand nach 13 Jahren weniger Krebs, aber keinen gesicherten Unterschied bei den Todesfällen.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 36215714 (rct) ; 42102826 (rct) ; 38680938 (review)
- Zitat 36215714: "The rate difference for CRC mortality was 0.13 deaths (CI, 0.07 to 0.19 deaths) per 100 persons, and the MRR was 0.80 (CI, 0.72 to 0.88)."
- Zitat 42102826: "One colonoscopy significantly reduced colorectal cancer incidence but not mortality over 13 years."
- Zitat 42102826: "per-protocol RR 0·70 [0·26-1·25]"
- Zitat 38680938: "potentially important gains in a few individuals (i.e., cancer-specific deaths prevented with screening) are averaged for all screened"
- Gelesen: 38680938 Volltext, sonst Zusammenfassung

### lungen-ct-gegen-rauchstopp
- Aussage: Die CT-Früherkennung senkte bei stark Rauchenden die Zahl der Lungenkrebstoten um 21 %. Das sind im Mittel etwa 2 bis 3 Monate, der Rauchstopp bringt ein Vielfaches.
- Einschränkung: Gerechnet mit Untersuchungen bis etwa 75 und Wirkung bis 80. Falscher Alarm und Überdiagnosen sind nicht abgezogen.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 35921047 (meta-analysis) ; 31995683 (rct) ; 21714641 (rct)
- Zitat 35921047: "RR 0.79, 95% CI 0.72 to 0.87; 8 trials, 91,122 participants; moderate-certainty evidence"
- Zitat 31995683: "lung-cancer mortality was 2.50 deaths per 1000 person-years and 3.30 deaths per 1000 person-years, respectively"
- Zitat 21714641: "lung cancer accounted for 24.1% of all the deaths in the trial"
- Gelesen: 21714641 Volltextteile, sonst Zusammenfassung

### kapseln-ohne-gesicherten-gewinn
- Aussage: Multivitamine und Vitamin D änderten die Sterblichkeit in Versuchen nicht nachweisbar (0,98 und 0,96, beide Bereiche schließen 1 ein).
- Einschränkung: Ein kleiner Nutzen von wenigen Monaten ist nicht ausgeschlossen. Gilt nicht bei festgestelltem Mangel.
- Sicherheit: moderate
- Richtung: none
- Art: causal
- PMID: 23255568 (meta-analysis) ; 35727272 (systematic-review) ; 38922615 (cohort)
- Zitat 23255568: "no effect of multivitamin-multimineral treatment on all-cause mortality (RR: 0.98; 95% CI: 0.94, 1.02) was observed"
- Zitat 35727272: "Vitamin D use was not significantly associated with all-cause mortality (OR, 0.96 [95% CI, 0.91-1.02]; 27 RCTs [n=117 082])"
- Zitat 38922615: "MV use was not associated with a mortality benefit"
- Gelesen: Zusammenfassung

### unfallschutz-laengst-verbucht
- Aussage: Der Gurt senkt das Sterberisiko im Unfall um rund 61 %, ein funktionierender Rauchmelder das Sterberisiko bei Bränden mit Toten etwa ebenso stark. Trotzdem sind es ab 50 im Mittel nur Tage, weil solche Tode selten sind: 2025 starben 348 Menschen durch Rauch und Feuer, 2024 wurden 1165 im Pkw und 445 auf dem Rad getötet (Destatis).
- Einschränkung: Alte US-Daten zu Unfällen und Bränden mit Toten. Der Helmwert gilt für Getötete und Schwerverletzte zusammen. Gurt- und Melderquote sind angenommen.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 12479905 (cohort) ; 9613913 (cohort) ; 29677686 (meta-analysis)
- Zitat 12479905: "the relative risk of death among belted compared with unbelted occupants was 0.39 (95% confidence interval (CI) 0.37-0.41)"
- Zitat 9613913: "Overall, a functioning smoke detector lowered the risk of death (OR, 0.39; 95% CI, 0.18-0.83)."
- Zitat 29677686: "the total number of killed or seriously injured cyclists by 34%"
- Gelesen: Zusammenfassung

## Widersprüche und Gegenbelege

- **Mittelmeerkost:** Netzwerk-Auswertung gegen größten Einzelversuch.
  - Zitat 36990505: "prevention of all cause mortality (odds ratio 0.72, 95% confidence interval 0.56 to 0.92; patients at intermediate risk: risk difference 17 fewer per 1000 followed over five years)"
  - Zitat 30864165: "total mortality (HR 1.0, 95% CI 0.81 to 1.24) over 4.8 years"
- **Kaliumsalz:**
  - Zitat 38588546: "salt substitute may reduce risk for all-cause mortality (6 RCTs; 27 710 participants; rate ratio [RR], 0.88 [95% CI, 0.82 to 0.93]; low certainty)"
  - Zitat 41578335: "excluding this trial eliminated statistical significance for all-cause mortality"
- **Grippeimpfung:**
  - Zitat 29388197: "from 6% to 2.4% (risk ratio (RR) 0.42, 95% confidence interval (CI) 0.27 to 0.66; low-certainty evidence)"
  - Zitat 32120383: "no evidence indicated that vaccination reduced hospitalizations or mortality among elderly persons"
  - Zitat 35486404: "A treatment interaction was detected between patients with recent ACS (RR, 0.55; 95% CI, 0.41-0.75) and without recent ACS (RR, 1.00; 95% CI, 0.68-1.47)"
  - Zitat 39298083: "we estimated 175,858 (176,482 with age stratification) influenza-associated excess all cause deaths between 1995-1996 and 2017-2018"
- **Feinstaub:**
  - Zitat 34998464: "with a hazard ratio (HR) of 1·053 (95% CI 1·021-1·085) per 5 μg/m3 increment in PM2·5"
  - Zitat 28893980: "reduces life expectancy by 0.64 years (95% confidence interval = 0.21-1.07)"
  - Zitat 19164188: "was associated with an estimated increase in mean (+/-SE) life expectancy of 0.61+/-0.20 year (P=0.004)"
  - Die Europäische Umweltagentur schätzt für Deutschland 2023 noch 26 vorzeitige Todesfälle je 100.000 (Eurostat `sdg_11_52`). Das entspräche im Modell rund 2 Monaten.
- **Die 110 Tage:**
  - Zitat 37639247: "The only screening test with a significant lifetime gain was sigmoidoscopy (110 days; 95% CI, 0-274 days)."
  - Zitat 36214590: "The risk of death from any cause was 11.03% in the invited group and 11.04% in the usual-care group (risk ratio, 0.99; 95% CI, 0.96 to 1.04)."
  - Zitat 38680938: "They used the relative risk of death from any cause measured from randomized trials of cancer screenings and the average follow-up time of the unscreened group to obtain estimates of lifetime gained with screening"
- **Strenger Blutdruck:**
  - Zitat 36223105: "there was no longer evidence of benefit for cardiovascular mortality (HR, 1.02; 95% CI, 0.84-1.24) or all-cause mortality (HR, 1.08; 95% CI, 0.94-1.23)"
- **Bewegung als Lebensjahre:**
  - Zitat 23139642: "with a gain of 4.5 (95% CI: 4.3-4.7) y at the highest level"
- **Lebensumstände:**
  - Zitat 40161013: "life expectancy in the most deprived areas was 4.3 years (females) and 7.2 years (males) lower than in the least deprived areas"
- **Eisbad:**
  - Zitat 39879231: "the current evidence base is constrained by few RCTs, small sample sizes, and a lack of diversity in study populations"
- **Vergleichsmensch:**
  - Zitat 27496144: "This choice of a ‘standard’ individual can have a major impact on the properties of the procedure."

## Was man daraus machen kann

1. Wer raucht: zuerst das. Kein anderer Punkt der Liste kommt heran. Beratung und Medikamente helfen beim Aufhören. (belegt)
2. Den eigenen Blutdruck kennen und LDL ärztlich einordnen lassen. (belegt)
3. Bei sehr viel Alkohol ärztliche Hilfe holen. Plötzliches Absetzen allein kann lebensgefährlich sein. (Größe übertragen aus Beobachtung)
4. Das Angebot zur Darmkrebs-Früherkennung nicht nach Tagen beurteilen, sondern so: Sechs von 1000 gewinnen etwa elf Jahre, und vorher weiß niemand, wer das ist. (eigene Rechnung auf Versuchsbasis)
5. Gurt, Melder und Helm beibehalten. Der Aufwand ist fast null, und wer durch sie überlebt, gewinnt im Schnitt mehr als zehn Jahre. (belegt)
6. Bewegung und Freunde nicht nach Monaten aussuchen, sondern nach dem Leben, das sie möglich machen. (Körperfunktion und Stürze belegt, Lebensdauer offen)

## Warnhinweise

- Nichts hier ist ein Grund, Medikamente abzusetzen oder Impfungen und Früherkennung auszulassen. Kleine Durchschnitte können für Einzelne Jahre bedeuten.
- Kaliumsalz ist bei Nierenschwäche und mit manchen Herz- und Blutdruckmitteln gefährlich. Vorher ärztlich klären.
- Alkoholentzug nach starkem Trinken nur mit ärztlicher Begleitung.
- Alle Monatszahlen sind Hochrechnungen. Kein Versuch hat Menschen von 50 bis zum Tod begleitet.

## Thesen-Kandidat

**Jede Top-10-Liste mit genauen Plätzen für ein längeres Leben ist erfunden. Unterhalb von Rauchen und sehr viel Alkohol lassen sich nur grobe Stufen trennen, keine Plätze.** Zuversicht 80 %.
- Stärkstes Pro: Von 22 Nachbarpaaren sind nur 5 zu mindestens 90 % sicher geordnet, zwischen Platz 4 und 18 keines.
- Stärkstes Contra: Wer Beobachtungsstudien voll vertraut, bekommt eine klarere Ordnung. Und manches steht fest: Blutdruck senken liegt in mindestens 98 % der Ziehungen vor Vitaminkapseln.
- Widerlegt wäre das durch große Versuche mit Todesfällen als Ziel zu Bewegung, Nüssen oder Kontakten, nach denen mindestens die Hälfte der Nachbarplätze zwischen 4 und 18 zu 90 % feststeht.

Nicht als These, aber als Prüfauftrag: die Rechenweise hinter den 110 Tagen. Vor jeder Veröffentlichung Volltext und Leserbriefe lesen. Zuversicht in unsere Rekonstruktion 85 %.

## Offene Fragen und laufende Studien

- Steht im Methodenteil von 37639247 wirklich (1 − RR) mal Nachbeobachtung? Volltext und Leserbriefe waren nicht frei lesbar.
- Verlängert mehr Kontakt das Leben Isolierter? Ein ausreichend großer Versuch ist uns nicht bekannt.
- Wirkt Kaliumsalz auf Todesfälle auch außerhalb Chinas? Bis Oktober 2025 gab es dazu keine Sterbedaten aus anderen Ländern (41578335).
- Die Koloskopie-Studie läuft weiter (NCT00883792).
- Aktuelle deutsche Gurt-, Helm- und Melderquoten fehlen uns im Original. 98 % (2014) und 44 % stammen nur aus Suchergebnissen.

## Stoff für den Artikel

- (a) **Leitfrage:** Was verlängert mein Leben wirklich, und um wie viel?
- (b) **Einstieg:** Eine Darmspiegelung bringt im Schnitt etwa zwei Wochen. Und doch gewinnen manche elf Jahre. Wie kann beides stimmen?
- (c) **Drei Irrtümer**
  1. „30 Tage im Schnitt heißt 30 Tage für mich.“ Nein, meist heißt es für wenige sehr viel und für die anderen nichts.
  2. „Wer unten steht, ist unwichtig.“ Gurt und Rauchmelder stehen unten, weil sie fast überall schon wirken.
  3. „Platz 6 ist besser als Platz 9.“ Die Spannen überlappen so stark, dass man fast würfeln könnte.
- (d) **Grafik:** Waagerechte Balken auf logarithmischer Achse von 1 Tag bis 10 Jahre, volle Spanne blass, Szenarien kräftig, Beobachtung schraffiert. Null passt nicht auf diese Achse, also bei reiner Beobachtung einen offenen Pfeil nach links zeichnen. Daten: `analysis/rangliste.csv`. Quelle: eigene Rechnung, Eurostat-Sterbetafel 2024, Studien je Zeile.
- (e) **Interaktiv:** „Wie viel glaubst du?“ Ein Regler von 0 bis 100 %, wie viel der Beobachtungsstudien echt ist. Die Balken ordnen sich neu. Dazu ein zweiter Schalter „Wirkung bleibt / lässt nach“. Es braucht keine persönlichen Daten.
- (f) **Auf keinen Fall behaupten:** dass jemand persönlich X Monate gewinnt. Dass man Zeilen addieren darf. Dass Früherkennung oder Impfung sich „nicht lohnt“. Dass Nüsse, Krafttraining oder Freunde nachweislich das Leben verlängern. Dass die Autoren der 110 Tage falsch gerechnet haben, solange der Volltext nicht gelesen ist. Dass Mittelmeerkost gesichert Platz 2 ist.

## Suchprotokoll

2026-12-27, PubMed über lit.py: Rauchstopp und Sterblichkeit, Blutdrucksenkung und Tod, Statine bei niedrigem Risiko, „lifetime gained cancer screening“, Salzersatz und Sterblichkeit, „microlives“, „effective age“, Einsamkeit und Sterblichkeit, Fahrradhelm, Rauchmelder, Sicherheitsgurt, Grippeimpfung ab 65 und Übersterblichkeit in Deutschland, Schlafdauer, Sigmoidoskopie, Alkohol und Zwillinge, GLP-1 und Sterblichkeit, PREDIMED und Sterblichkeit, Multivitamin, SPRINT und Restlebenszeit. OpenAlex und Europe PMC für Kommentare zu 37639247. Ohne Treffer: neuere WHO-Auswertung zu Feinstaub, Kritik an Microlives, Brandtote in Deutschland (PubMed), Eisbad und Sterblichkeit.

Amtliche Daten: Eurostat `demo_mlifetable` (2024), `hlth_cd_aro` (2023, Deutschland), `sdg_11_52` (2023). Destatis, Statistischer Bericht Todesursachen 2025 (Tabelle 23211-b11, X00-X09) und Verkehrsunfälle 2024 (Tabelle 46241-07).

Nicht erreichbar: bmj.com (Microlives im Original), understandinguncertainty.org, Volltext von 37639247 und seine Leserbriefe, BASt-Quoten im Original. Keine systematische Suche, die meisten Quellen nur in der Zusammenfassung gelesen.

## Dateien

- `analysis/METHODE.md`: Regeln vor der Rechnung, Nachträge getrennt
- `analysis/rangliste.py`: Rechnung, `ausgabe.txt`: ihre Ausgabe, `rangliste.csv`: alle Zeilen in Monaten
- `analysis/lebenszeit.py`, `sterbetafel.py`, `sterbetafel.csv`: unveränderte Kopien aus `risk-in-years`
- `analysis/todesursachen.py`, `todesursachen.csv`: Eurostat. `brandtote_verkehr.csv`: Destatis, von Hand übertragen
