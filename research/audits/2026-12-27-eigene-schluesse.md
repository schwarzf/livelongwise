# Gutachten 1: Tragen die Schlüsse?

Stand 2026-12-27. Geprüft: `exercise-healthy-years.yaml` (veröffentlicht), `risk-in-years`, `natural-experiments`, `critical-windows`, `combination-response`, Muster 6 bis 8 der Wissenskarte. Rechnungen ohne PMID sind eigene Rechnungen des Gutachters. Die Nachrechnung steckt jetzt in `topics/risk-in-years/analysis/lebenszeit.py`.

## Liste nach Dringlichkeit

| Nr. | Stelle | Urteil | Kern |
|---|---|---|---|
| **Veröffentlicht** | | | |
| 1 | These Sport, Unfall-Argument | abschwächen | Gemessen wurde Fitness mit 18, nicht Sport. Vergleichsgruppe fehlt. Unfalltod ist keine saubere Gegenprobe |
| 2 | These Sport, Zwillings-Argument | abschwächen | Zu wenig Fälle, um den üblichen Vorteil auszuschließen. Der stärkste Zwillings-Gegenbeleg fehlt |
| 3 | These Sport, Zuversicht 70 | abschwächen auf 65 | Die Erhöhung beruht auf Belegen zu etwas anderem |
| 4 | These Sport, Widerlegung und Contra | ergänzen | Keine messbare Schwelle. „94 Studien“ ungenau |
| **Vor der Veröffentlichung** | | | |
| 5 | „Dranbleiben schlägt früh anfangen“, 80 %, geplant ab 2027-01-02 | **falsch in dieser Allgemeinheit, nicht veröffentlichen** | Die Rechnung setzt voraus, was sie beweisen soll. Bei Rauchen und LDL sprechen die Daten dagegen |
| 6 | Muster 7 „Der Schutz endet mit der Maßnahme“ | **falsch als Regel** | Die 51-Studien-Arbeit widerspricht selbst. Nachwirkung bei Statinen, ADVANCE, Da Qing |
| 7 | Muster 6 „ein Zehntel“ | **falsch** | 1,44 Jahre gelten nur für 30 Jahre, 12 bis 14 für das ganze Leben. Systematische Vergleiche finden im Mittel kaum Unterschied |
| 8 | Muster 8 und Zeile „Fitness mit 18“ | abschwächen | Unter Brüdern blieb der Zusammenhang, bei Krebstod zu rund drei Vierteln |
| 9 | natural-experiments, These 65 % | nicht so veröffentlichen | Eigene Zahlen verfehlen die eigene Schwelle |
| 10 | natural-experiments, Schuljahr „20-mal so viel“ | **falsch als Verallgemeinerung** | Übliche Schätzung ist 1,9 % je Jahr, nicht 41 % |
| 11 | risk-in-years, Modell | Rechnung hält, drei Beschreibungen korrigieren | „amtlich“, „unabhängig“, „Untergrenze“ stimmen nicht |
| 12 | risk-in-years, 1/(1+RR) | hält, Bedingung ergänzen | Quelle gefunden. Lässt die Wirkung nach, sind es 52 statt 56 von 100 |
| 13 | critical-windows, These 70 % | teilen | Hält für „nie zu spät“, nicht für „keine bleibende Wirkung“ |
| 14 | combination-response, These 80 % | umbauen | Obergrenze falsch verwendet, Vergleich enthält Rauchen |

Was hält, steht am Ende.

---

## A. Veröffentlichte These `exercise-healthy-years`

### 1. Unfall-Argument (pro 2): abschwächen

**Was stimmt:** Die Zahlen. Und das Ergebnis ist ein ernstes Warnsignal für Verzerrung.

**Was nicht stimmt:**
- **Falsche Größe.** Die Studie misst einen Fahrradtest mit 18. Sport wurde nicht erfasst. Die These handelt von Training im Erwachsenenalter. Fitness hängt auch deutlich von Genen ab, wie die Autoren selbst schreiben. Das Argument ist also nur ein Hinweis aus der Nachbarschaft.
- **Vergleichsgruppe fehlt.** „53 % seltener“ gilt gegenüber dem am wenigsten fitten Fünftel, nicht gegenüber allen.
- **Gleich starker Zusammenhang beweist nicht, dass alles Verzerrung ist.** Er zeigt, dass eine Verzerrung da sein kann, die groß genug wäre. Abziehen darf man die Werte nicht: Unfall- und Krankheitstod haben nicht genau dieselben Störgründe.
- **Unfalltod ist hier keine reine Gegenprobe.** Tötungsdelikte zählen mit. Ein Leserbrief macht auf falsch eingeordnete Suizide aufmerksam (PMID 40827353, Antwort der Autoren 40852856). Von beiden ist nur der Titel frei lesbar, der Inhalt ist hier nicht geprüft. Dazu passt eine große schwedische Studie: Wenig Fitte hatten ein deutlich höheres Risiko für Suizidversuch oder Suizid. Ob Fitness davor schützt, ist offen. Gesichert ist aber nicht, dass sie solche Todesfälle gar nicht beeinflussen kann.
- **Dasselbe Register, andere Folgerung.** 2026 fand eine Arbeit an denselben 1.124.049 Männern auch unter Brüdern weniger Herz-Kreislauf-Krankheiten und zog daraus einen positiven Schluss. Ohne diesen Hinweis wirkt unser Argument einseitig.

Belege:
- Zitat 40368403: "we modelled the risk of accidental mortality (e.g. drownings, homicides, car accidents, etc.) as a negative control outcome"
- Zitat 40368403: "In sibling-comparison analysis, even though all estimates attenuated, the comparably lower risk of accidental mortality vs. all-cause, cancer, and cardiovascular disease mortality remained"
- Zitat 40368403: "may not reflect a causal relationship to such an extent that is typically assumed"
- Zitat 23739044: "In fully adjusted models low cardiovascular fitness was associated with increased risk for future attempt/death by suicide [hazard ratio (HR) 1.79, 95% confidence interval (CI) 1.64-1.94]."
- Zitat 42165142: "By 65 years of age, the gap further widened, with an even larger reduction in non-AF CVD (RD, -3.91% [95% CI, -5.40% to -2.42%])"
- Zitat 42165142: "These findings support population-level efforts to improve youth cardiorespiratory fitness"

Zur Einordnung: Die Bruder-Ergebnisse von 42165142 sind kein Beweis für Ursache. In 40368403 blieb unter Brüdern auch der Unterschied bei Unfällen.

**Ersatztext (pro 2):**
> „Fitness hängt auch mit weniger Unfalltoten zusammen, und das macht vorsichtig. Von 1,1 Millionen schwedischen Männern hatte das mit 18 fitteste Fünftel ein 53 % niedrigeres Risiko für einen frühen Tod als das am wenigsten fitte. Bei tödlichen Unfällen war der Abstand genauso groß. Vermutlich leben fitte Menschen auch sonst anders. Gemessen wurde aber Fitness in der Jugend, nicht Training im späteren Leben.“

### 2. Zwillings-Argument (pro 3): abschwächen

- **Kein Unterschied gefunden heißt hier nicht, dass keiner da ist.** Der Bereich reicht bis 0,83. Genau diesen Wert fand dieselbe Studie bei nicht verwandten Männern. Der Unterschied zwischen beiden Ergebnissen ist nur knapp auffällig (eigene Rechnung: p etwa 0,054, bei großem Fitnessabstand p etwa 0,15).
- **Die Autoren nennen das selbst.** Für einen Vorteil von 15 % lag die Chance, ihn zu entdecken, bei 44 %.
- **Es fehlt der stärkste Zwillings-Gegenbeleg**, obwohl er in unserem Dossier `natural-experiments` steht. Unter eineiigen Zwillingen in Schweden starben die Aktiveren seltener. Die Autoren der zitierten Zwillingsstudie verweisen selbst darauf. Diese Arbeit misst Bewegung, also genau das Thema der These.
- Der Satz zu Finnland hält.

Belege:
- Zitat 32286630: "there was no difference in CVD and mortality between fitter twins and less fit twins (246 vs. 251 events; hazard ratio (HR) = 1.00, 95% confidence interval (CI): 0.83, 1.20)"
- Zitat 32286630: "The statistical power was estimated to be 21.6%, 44.1%, 70.1%, and 89.4% for expected hazard ratios of 0.90, 0.85, 0.80, and 0.75, respectively."
- Zitat 32286630: "indicate that PA might influence the risk of CVD and mortality through mechanisms other than a higher CRF"
- Zitat 17493950: "the more active twin had a 20% (odds ratio=0.80, 95% confidence interval: 0.65, 0.99) reduced risk of all-cause mortality"
- Zitat 17493950: "This finding supports a causal link between physical activity and mortality."
- Zitat 39821867: "The association between LTPA and lower all-cause mortality may be largely due to genetic confounding and reverse causality."

**Ersatztext (pro 3):**
> „Unter 4.260 schwedischen Zwillingspaaren traf Herzkrankheit oder Tod den fitteren Zwilling etwa genauso oft wie den anderen. Für einen kleinen Vorteil war die Studie allerdings zu klein. Auch eine finnische Zwillingsstudie spricht dafür, dass andere Unterschiede einen großen Teil des Zusammenhangs erklären.“

**Neues Contra:**
> „Nicht alle Zwillingsstudien passen zu unserer These. Unter eineiigen Zwillingen in Schweden starben die Aktiveren über knapp 30 Jahre rund 20 % seltener als ihre weniger aktiven Geschwister, statistisch knapp gesichert.“

Quelle: 17493950, muss in `data/sources/` neu angelegt werden. Die Wissenskarte verlangt für diese Arbeit den Volltext, weil in der Zusammenfassung die Zahlen für Männer nicht zusammenpassen. Der Zwillingswert ist davon nicht betroffen, trotzdem vorher prüfen.

### 3. Zuversicht 70: abschwächen auf 65

Die Erhöhung von 65 auf 70 stützt sich auf 40368403 und 32286630. Beide messen Fitness mit 18. Zu Bewegung im Erwachsenenalter sagt keine etwas Neues. Der Stand zur eigentlichen Frage ist gemischt:

| Belegart | Sterberisiko | entspricht ab 50 etwa (eigene Rechnung, Wirkung lebenslang) |
|---|---|---|
| Kohorten (36854652) | 0,69 | 3,2 Jahre |
| Eineiige Zwillinge, Schweden (17493950) | 0,80 (OR) | rund 1,9 Jahre |
| Zufallsversuche ab 65 (32020543) | 0,93 (0,83 bis 1,04) | 0,6 Jahre, möglich sind 0 bis 1,6 |
| Gene, Studie A (41579440) | kein Zusammenhang | 0 |
| Gene, Studie B (41792611) | nicht in dieser Form angegeben | 1,4 und 1,7 Jahre je Verdopplung der Chance, aktiv zu sein |

Eine klare Tendenz für „kleiner als in Kohorten“ ist da. „Kaum zusätzliche Jahre“ ist die wahrscheinlichste Lesart der Versuche, aber ein bis eineinhalb Jahre sind nicht ausgeschlossen. Das entspricht 65 nach der eigenen Skala in `docs/editorial-guidelines.md`.

- Zitat 32020543: "mortality (RR = 0.93, 95% CI 0.83-1.04), although a lower mortality risk was observed in the former group when separately analyzing clinical populations (RR = 0.67, 95% CI 0.48-0.95)"

**Neuer Eintrag in `history` (alte Einträge bleiben):**
> confidence: 65, „Wir haben unsere eigene Erhöhung überprüft und nehmen sie zurück. Die schwedischen Studien messen Fitness mit 18 Jahren, nicht Training im Erwachsenenalter. Außerdem gibt es eine Zwillingsstudie, in der die Aktiveren seltener starben.“

### 4. Widerlegung und Beobachtungs-Contra: ergänzen

- „Deutlich seltener“ ist nicht messbar, die Redaktionsregel verlangt möglichst ein messbares Ergebnis.
- „In 94 Beobachtungsstudien lag das Sterberisiko …“ ist ungenau. 94 Kohorten umfasste die ganze Auswertung, zur Gesamtsterblichkeit lagen 50 Einzelergebnisse vor.
- „Ein so stabiles Muster kann kaum nur Zufall sein“ trifft den Einwand nicht. Niemand sagt Zufall, der Einwand ist Verzerrung, und die ist ebenfalls stabil.
- Zitat 36854652: "The evidence base was largest for all-cause mortality (50 separate results; 163 415 543 person-years, 811 616 events)"

**Ersatztext Contra 1:**
> „In einer großen Auswertung von 94 Bevölkerungsstudien lag das Sterberisiko bei der empfohlenen Menge Bewegung rund 31 % niedriger als ohne Bewegung. Dass dahinter ausschließlich Verzerrung steckt, ist möglich, aber nicht gezeigt.“

**Ersatztext Widerlegung:**
> „Eine lange randomisierte Studie mit vorher inaktiven Menschen, in der die Trainingsgruppe mindestens 20 % seltener stirbt. Das wären nach unserer Rechnung ab 50 etwa zwei zusätzliche Jahre.“

Englische und spanische Fassung müssen in allen vier Punkten mitgeändert werden.

---

## B. `risk-in-years`

### 5. „Dranbleiben schlägt früh anfangen“, 80 %: falsch in dieser Allgemeinheit

**Der Hauptfehler ist ein Zirkelschluss.** `life()` lässt die Wirkung am Tag des Aufhörens auf null fallen und am Tag des späten Beginns sofort voll einsetzen. Unter dieser Annahme gewinnt „spät und dauerhaft“ immer, weil die meisten Menschen spät sterben. Das ist keine Prüfung, sondern die Annahme in anderer Form. Nachgerechnet, RR 0,8, ab 40, Eurostat-Sterbetafel Deutschland 2024:

| Annahme | 40 bis 60, dann aufgehört | ab 60 bis zum Ende | Sieger |
|---|---|---|---|
| wie im Dossier, Wirkung bleibt | 0,3 Jahre | 1,7 | spät |
| wie im Dossier, Wirkung lässt bis 90 nach | 0,3 | 0,4 bis 0,5 | spät, knapp |
| Restwirkung halbiert sich alle 10 Jahre | 0,9 | 1,7 oder 0,4 | hängt vom Nachlassen ab |
| Schutz sammelt sich an (je Jahr gleich viel) und bleibt | 1,9 | 1,5 | **früh** |

Lässt die Wirkung im Alter nach, wie das Dossier für möglich hält, kippt das Ergebnis schon, wenn dauerhaft nur etwa 6 % der Wirkung übrig bleiben. Bleibt sie voll erhalten, kippt es erst bei etwa 80 %.

**Prüfung je Faktor:**

| Faktor | Trägt der Satz? | Warum |
|---|---|---|
| Rauchen | **nein** | Aufhören mit 40 bringt etwa 9 Jahre, mit 60 etwa 4. Die 20 früheren rauchfreien Jahre sind also rund 5 wert, mehr als alles ab 60. Auch die eigenen Zahlen in `critical-windows` (5,6 mit 45, 1,7 mit 65) zeigen das. Einen echten Versuch „nur von 40 bis 60 rauchfrei“ gibt es nicht |
| LDL | **eher nein** | Gene und Langzeitkohorten sprechen für angesammelte Wirkung. Statine wirken nach Studienende in der Vorbeugung teils nach |
| Blutdruck | **teilweise** | Wirkt schnell, SPRINT verlor den Vorteil. ADVANCE-ON behielt einen Teil, und junge Jahre hinterlassen in Kohorten Spuren |
| Bewegung | **offen** | Spät aktiv zu werden geht mit ähnlichem Vorteil einher. Aber die Wirkung auf die Lebensdauer ist nicht einmal gesichert |

Stärkste Gegenbelege:
- Zitat 32207405: "Those who have smoked cigarettes since early adult life but stop at 30, 40, 50, or 60 years of age, gain, respectively, about 10, 9, 6, and 4 years of life expectancy, compared with those who continue smoking."
- Zitat 23107252: "the respective relative risks were 1·05 (95% CI 1·00-1·11) and 1·20 (1·14-1·26) for all-cause mortality"
- Zitat 23083789: "This represents a 3-fold greater reduction in the risk of CHD per unit lower LDL-C than that observed during treatment with a statin started later in life"
- Zitat 32972526: "The same area accumulated at a younger age, compared with older age, resulted in a greater risk increase, emphasizing the importance of optimal LDL-C control starting early in life."
- Zitat 31319915: "young adult LDL ≥100 mg/dl (compared with <100 mg/dl) was associated with a 64% increased risk for CHD, independent of later adult exposures"
- Zitat 26864092: "Men allocated to pravastatin had reduced all-cause mortality (hazard ratio, 0.87; 95% confidence interval, 0.80-0.94; P=0.0007)" (5 Jahre Behandlung, 20 Jahre Beobachtung; spätere Einnahme nur 5 Jahre lang erfasst)
- Zitat 30287603: "Pooled post-trial HR for the three primary prevention studies demonstrated possible post-trial legacy effects on CVD mortality (HR=0.87; 95% CI 0.79 to 0.95)"

Fairness: Genstudien messen lebenslange Unterschiede und werden leicht überdehnt. Zitat 31475726: "However, these findings cannot be assumed to represent the magnitude of benefit achievable from treatment of these risk factors." Und über alle acht Statinstudien war die Nachwirkung auf Herztod nicht gesichert: Zitat 30287603: "The pooled data from all eight studies showed no evidence overall of legacy effects on CVD mortality".

**Heikel:** Der Satz könnte Jüngere dazu bringen, Rauchstopp oder LDL aufzuschieben. Das wäre die falsche und riskante Lesart.

**Ersatztext Thesen-Kandidat:**
> „**Es ist fast nie zu spät, aber früh zählt beim Rauchen und beim LDL mehr.** Beim Blutdruck lohnt vor allem, gute Werte dauerhaft zu halten: Der Schutz setzt schnell ein und schwindet oft, wenn der Druck wieder steigt. Beim Rauchen und beim LDL-Cholesterin sammelt sich der Schaden an. Dort sind frühe Jahre besonders wertvoll. Zuversicht 75 %. Widerlegt wäre das, wenn lange Nachbeobachtungen von Blutdruckstudien eine ebenso starke Nachwirkung zeigten wie Rauchstopp in jungen Jahren.“

**Ersatztext Kernerkenntnis (statt „Dranbleiben zählt also viel mehr als früh anfangen …“):**
> „Wie viel nach dem Aufhören bleibt, hängt vom Faktor ab. Unsere Rechnung nimmt an, dass die Wirkung sofort endet. Dann blieben nach zehn Jahren rund drei Monate. Beim Rauchstopp und wohl auch beim LDL stimmt das nicht, dort wirkt die gute Zeit nach. Umgekehrt nimmt die Rechnung an, dass ein später Start sofort voll wirkt. Auch das ist zu günstig: Wer mit 60 statt mit 50 aufhört zu rauchen, gewinnt etwa 4 statt 6 Jahre, also zwei Drittel, nicht neun Zehntel.“

### 11. Modell: Rechnung hält, drei Beschreibungen sind falsch

**Nachgerechnet:** Beide Skripte laufen und liefern genau die Tabellen des Dossiers. Zweite, eigene Rechnung mit der Eurostat-Sterbetafel (`demo_mlifetable`, einzelne Altersjahre bis 94):

| | Dossier 2021 | Eurostat 2021 | Eurostat 2024 |
|---|---|---|---|
| Restlebenszeit mit 50 / 65 / 80 | 32,5 / 19,8 / 9,6 | 32,2 / 19,3 / 8,9 | 32,6 / 19,7 / 9,1 |
| 20 % weniger, ab 50, bleibt | 2,1 | 1,9 | 1,9 |
| 20 %, ab 50, lässt nach | 0,8 | 0,8 | 0,7 |
| 20 %, ab 65, bleibt | 1,8 | 1,6 | 1,6 |
| 50 %, ab 50, bleibt | 6,6 | 6,0 | 5,9 |
| 20 %, nur zehn Jahre ab 50 | 2,9 Monate | 2,8 | 2,6 |
| Abstand zweier gleicher 50-Jähriger | 12,8 | nicht gerechnet | 12,0 |

Die Botschaft „ein bis zwei Jahre“ hält. Die Obergrenzen liegen etwa 10 % zu hoch.

**Fehler 1, „amtliche Lebenserwartung mit 80“:** Die verwendeten 9,6 Jahre (Our World in Data) sind nicht der amtliche Wert. Eurostat nennt für 2021 8,9 Jahre. Das Modell wird genau an dieser Zahl geeicht, deshalb ist die Sterblichkeit ab 85 zu niedrig (85 bis 89: 39 statt 45 %). Empfehlung: auf Eurostat 2024 umstellen. Damit entfällt auch das Pandemiejahr.

**Fehler 2, „Unabhängige Gegenprobe“:** Nur halb richtig. Die Werte mit 45 und 65 stammen aus derselben Tabelle wie der Eichwert mit 80 und enthalten ihn rechnerisch. Geprüft wird so nur der Abschnitt bis 80. Der größte Teil des Gewinns entsteht danach.

**Fehler 3, „Untergrenze“:** Das ist keine Grenze, sondern ein Szenario.
- Endet die Wirkung schon mit 80, sind es 0,5 Jahre. Ist die Hälfte des Zusammenhangs Verzerrung, noch weniger.
- Der Startpunkt liegt fest bei 50. Wer 65 ist, startet im Modell schon mit nur 62 % der Wirkung. Die Spalte „ab 65, lässt nach“ zeigt daher nicht 20 %, sondern rund 13 % weniger Risiko. Beginnt der volle Effekt mit 65, sind es 0,7 statt 0,5 Jahre (Eurostat 2024; mit den Dossierdaten 0,8).

**Wie stark schrumpfen relative Risiken wirklich? Das war als offen notiert, es gibt gute Belege:**

| Faktor | jünger | älter | Quelle |
|---|---|---|---|
| Nie geraucht gegen je geraucht, Sterblichkeit | 0,60 (50 bis 59) | 0,81 (ab 80), noch etwa 40 % der Wirkung | 39570587, Kohorten |
| Genug Bewegung, Sterblichkeit | 0,84 (20 bis 29) | 0,78 (ab 80), **schrumpft nicht** | 39570587, Kohorten |
| Blutdruck, Gefäßtod | – | mit 80 bis 89 etwa halb so stark wie mit 40 bis 49 | 12493255, Kohorten |
| Blutdruck je 5 mmHg, Herz-Kreislauf-Ereignisse | 0,82 (unter 55) | 0,91 (75 bis 84), 0,99 (ab 85) | 34461040, Versuche |
| Cholesterin je 1 mmol/l, Herztod | 0,44 (40 bis 49) | 0,83 (70 bis 89) | 18061058, Kohorten |
| Statine, große Gefäßereignisse | – | nimmt leicht ab, nicht gesichert | 30712900, Versuche |

- Zitat 39570587: "the association between PA and mortality risk remained consistent across the adult lifespan, which contrasts with other modifiable health factors, for which associations with mortality risk diminished with age"
- Zitat 39570587: "and 0.81 (95% CI, 0.78-0.83) those aged 80 years and older"
- Zitat 12493255: "All of these proportional differences in vascular mortality are about half as extreme at ages 80-89 years as at ages 40-49 years, but the annual absolute differences in risk are greater in old age."
- Zitat 34461040: "0·82 (95% CI 0·76-0·88) in individuals younger than 55 years"
- Zitat 18061058: "a third (0.66 [0.65-0.68]), and a sixth (0.83 [0.81-0.85]) lower IHD mortality in both sexes at ages 40-49, 50-69, and 70-89 years, respectively"
- Zitat 30712900: "Although proportional reductions in major vascular events diminished slightly with age, this trend was not statistically significant (ptrend=0·06)."

Folgerung: „Null mit 90“ ist für die meisten Faktoren vorsichtig, für Rauchen zu streng, für Bewegung (in Kohorten) unpassend. Als vorsichtiges Szenario ist es fair, als „Untergrenze“ nicht. Eigene Rechnung zum Rauchmuster (0,60 bis 0,81): 2,8 Jahre, zwischen 4,4 (konstant) und 1,6 (Null mit 90).

**Ersatztext Methode:**
> „Ab 83 steigt das Risiko so, dass die Lebenserwartung mit 80 aus derselben Datenquelle getroffen wird. Eine zweite Rechnung mit der Sterbetafel von Eurostat für 2024 ergibt etwas kleinere Gewinne: 1,9 statt 2,1 Jahre bei 20 % weniger Risiko ab 50. Wir zeigen zwei Szenarien, keine Grenzen. Günstig: Die Wirkung bleibt bis zum Tod gleich. Vorsichtig: Sie lässt ab 50 gleichmäßig nach und ist mit 90 verschwunden. In Studien schrumpft der Zusammenhang bei Rauchen, Blutdruck und Cholesterin mit dem Alter, bei Bewegung nicht. Ist ein Teil des Zusammenhangs nur Verzerrung, fällt der Gewinn noch kleiner aus.“

In den Tabellen „Obergrenze/Untergrenze“ durch „günstig/vorsichtig“ ersetzen und die Spalte „ab 65, lässt nach“ neu rechnen (voller Wert mit 65: 0,3 / 0,7 / 1,1 / 2,0 Jahre bei 10 / 20 / 30 / 50 %, Eurostat 2024).

### 12. Formel 1/(1+RR): hält, Bedingung ergänzen

Mathematisch richtig, wenn (a) das Verhältnis bis zum letzten Todesfall gleich bleibt, (b) beide Personen sonst genau gleich und unabhängig sind und (c) die Hazard Ratio gemeint ist, nicht ein Verhältnis von Prozentanteilen. Die offene Quelle ist gefunden:
- Zitat 30623465: "The probabilistic index is the probability that the event time of an exposed or treated subject exceeds the event time of an unexposed or untreated subject conditional on the other covariates. It arises as a well known and simple transformation of the hazard ratio"
- Zitat 18559414: "is equivalent to a Cox proportional hazard model with a parameter equal to the probability that a patient given one treatment will have an event earlier than if the same patient were given a different treatment"

Das Dossier nennt in der Kernerkenntnis nur den günstigen Fall. Mit nachlassender Wirkung sind es 52 von 100, bei nur zehn Jahren Wirkung 50,4. Die 73 % beim Rauchen gelten nur, wenn RR 2,7 bis ins höchste Alter bliebe, und das tut es nicht (siehe oben). Rauchbeispiel streichen oder als Höchstwert kennzeichnen.

**Ersatztext:**
> „Und der Zufall bleibt groß: Mit 20 % weniger Risiko überlebt man einen sonst gleichen, gleich alten Menschen in höchstens 56 von 100 Fällen, nicht in 80. Lässt die Wirkung im Alter nach, sind es nur etwa 52.“

---

## C. „Schutz sammelt sich nicht an“ (Muster 7, `critical-windows` blutdruck-kein-guthaben)

### 6. Muster 7: falsch als allgemeine Regel, für Blutdruck abschwächen

**Was 42387214 zeigt:** Während der Behandlung bleibt der *relative* Vorteil pro Jahr etwa gleich oder wird etwas kleiner. Der Nutzen in absoluten Zahlen wächst mit jedem Jahr: beim Herz-Kreislauf-Ereignis von 0,30 Prozentpunkten nach einem Jahr auf 1,25 nach fünf. Die Autoren warnen ausdrücklich vor genau unserer Lesart. Und die Studie untersucht nicht, was nach dem Absetzen geschieht. Als Beleg für „Der Schutz endet mit der Maßnahme“ taugt sie nicht.
- Zitat 42387214: "Notably, the absence of progressively increasing proportional effects should not be interpreted as evidence of no cumulative absolute treatment benefit."
- Zitat 42387214: "For MACE, the absolute risk reduction increased from 0.30% (95% CI: 0.20−0.40) at 1 year to 1.25% (0.94−1.57) at 5 years"
- Zitat 42387214: "trials included in this study had a median follow-up of only 4.2 years, which is potentially insufficient to detect longer-term benefits"

**Was 36223105 zeigt:** Nach 3,3 Jahren Behandlung und insgesamt 8,8 Jahren war bei der Sterblichkeit kein Vorteil mehr da. Grenzen: nur Sterbedaten, Blutdruckverlauf nur bei 2.944 von 9.361 Menschen, und SPRINT war vorzeitig gestoppt worden, was den Anfangseffekt eher zu groß erscheinen lässt. Außerdem verschwand nicht jeder Vorteil: Bei leichten Denkstörungen und Demenz zusammen blieb er nach rund 7 Jahren bestehen (allein für Demenz nicht gesichert).
- Zitat 39819096: "a composite of MCI or probable dementia was lower with intensive treatment (HR, 0.89; 95% CI, 0.79, 0.99)"

**Gegenbelege, die Muster 7 nicht nennt:**
- ADVANCE-ON (Blutdruck gleich nach Studienende angeglichen, Vorteil bei Tod blieb). Zitat 25234206: "attenuated but still evident at the end of follow-up"
- SHEP, 22 Jahre. Zitat 22187278: "life expectancy gain, expressed as the area between active (n = 2365) and placebo (n = 2371) survival curves, was 105 days (95% CI, -39 to 242; P = .07) for all-cause mortality and 158 days (95% CI, 36-287; P = .009) for cardiovascular death" (bei der Gesamtsterblichkeit nicht gesichert)
- Statine in der Vorbeugung (26864092 und 30287603, siehe Punkt 5).
- **Da Qing selbst.** Sechs Jahre Programm, Vorteil über 30 Jahre. Hätte der Schutz mit dem Programm geendet, wären nach unserer Rechnung etwa 0,2 Jahre zu erwarten gewesen, nicht 1,44. Muster 6 und 7 widersprechen sich also. Ob die Teilnehmer weitermachten, ist unbekannt: Zitat 31036503: "we did not have information about adherence to lifestyle recommendations beyond the end of the trial interventions"

**Ersatztext Muster 7:**
> „**Blutdruckschutz braucht Dauer.** Der Schutz setzt im ersten Jahr ein. Das Risiko sinkt danach pro Jahr nicht noch stärker, aber mit jedem behandelten Jahr werden mehr Ereignisse verhindert. Nach dem Ende einer strengen Behandlung schwand der Vorteil in SPRINT, in ADVANCE blieb ein Teil. Eine allgemeine Regel ist das nicht: Rauchstopp, frühe Zuckerbehandlung, Statine in der Vorbeugung und das Programm von Da Qing wirkten nach.“

**Ersatztext `critical-windows`, Aussage blutdruck-kein-guthaben, erster Satz:**
> „Blutdrucksenkung wirkt schnell, und ihr relativer Nutzen wächst mit den Jahren nicht weiter. In absoluten Zahlen wächst er: Je 5 mmHg Senkung waren es nach einem Jahr 0,30 und nach fünf Jahren 1,25 Prozentpunkte weniger Herz-Kreislauf-Ereignisse.“

**Tabelle „Zählt laufend“:**
> „Blutdruck: Schutz am sichersten, solange der Wert unten bleibt. Nach Studienende schwand er ganz (SPRINT) oder teilweise (ADVANCE).“ Einstufung: „belegt für zwei Studien, uneinheitlich“.

Schritt 3 („Der Schutz ist kein Sparbuch“, belegt) besser so: „Gute Blutdruckwerte weiter messen, auch wenn sie lange gut waren. Verlass dich nicht darauf, dass alter Schutz anhält.“

**Nicht übernehmen:** Den Schlusssatz der Zusammenfassung von 42387214, wonach Behandlung bei hohem Risiko mehr bringt als lange Behandlung bei niedrigem. Als Leserbotschaft könnte er vom Behandeln abhalten.

### 13. `critical-windows`, These 70 %: teilen

- **Teil 1 hält:** Später Beginn nützt noch, bei Rauchen, Blutdruck bis 84 und Statinen ab 70. Dafür wären auch 80 % vertretbar.
- **Teil 2 trägt nicht:** „nicht durch eine bleibende Prägung“. Die genannte Widerlegung („gleiche Gesamtdauer, früher besser“) ist für LDL in Beobachtungsdaten schon eingetreten (32972526, siehe Punkt 5). Kein Zufallsversuch, aber ein direkter Treffer.
- Im „Stärksten Contra“ fehlen WOSCOPS (26864092) und die Genstudie (23083789). ASCOT allein ist nicht der stärkste Gegenbeleg.

**Ersatztext:**
> „**These:** Für Erwachsene ist es bei Rauchen, Blutdruck und LDL fast nie zu spät. Später Beginn nützt noch, früher Beginn nützt mehr. Zuversicht 80 %. Offen bleibt, ob frühe gute Jahre über ihre Dauer hinaus nachwirken. Beim LDL spricht einiges dafür.“ (Bewegung nur als Zusammenhang nennen, nicht als belegten Nutzen für die Lebensdauer.)

---

## D. Da Qing gegen Kohorten

### 7. Muster 6 „etwa ein Zehntel“: falsch, streichen

**Drei Fehler:**
1. **Verschiedene Zeitfenster.** Die 1,44 Jahre sind die Fläche zwischen den Überlebenskurven, die nach 30 Jahren endet. Damals lebten noch 43 % der Kontrollgruppe und 50 % der Programmgruppe. Extrapoliert wurde nur der Median. Die 12 bis 14 Jahre gelten dagegen für das ganze restliche Leben. Rechne ich HR 0,74 mit passender Sterblichkeit durch, ergibt sich für 30 Jahre 1,3 (Studie: 1,44), lebenslang aber etwa 2,7 Jahre (mit den Studiengrenzen 1,0 bis 4,4). Im gleichen 30-Jahre-Fenster und bei der Sterblichkeit von Da Qing kämen auch die Kohortenwerte (HR 0,26) nur auf etwa 4 Jahre. Auf gleicher Grundlage ist es ein Fünftel bis ein Drittel, kein Zehntel.
2. **Verschiedene Dosis.** Fünf gegen null Gewohnheiten, samt Nichtrauchen und Gewicht, gegen sechs Jahre Beratung zu Kost oder Bewegung. Der Abstand misst vor allem den Unterschied der Eingriffe, nicht falsche Versprechen der Kohorten.
3. **Ein Einzelfall wird zur Regel.** „Versuche bringen etwa ein Zehntel dessen, was Kohorten versprechen“ ist als Aussage über Versuche widerlegt. Drei systematische Vergleiche finden im Mittel kaum Unterschiede, wenn Frage und Vergleich ähnlich sind. Einzelne Vergleiche können stark abweichen, vor allem bei Nährstoffspiegeln.

„Kein fairer Vergleich, aber die Größenordnung zählt“ rettet den Satz nicht: Gerade die Größenordnung ist das Falsche.

- Zitat 31036503: "from areas under the survival curves as a summation of yearly discrete survival function"
- Zitat 31036503: "We fitted a parametric model with Weibull distribution to extrapolate the median survival time."
- Zitat 31036503: "fewer all-cause deaths (0·74, 0·61-0·89; p=0·0015)"
- Zitat 29712712: "The multivariable-adjusted hazard ratios for mortality in adults with 5 compared with zero low-risk factors were 0.26 (95% confidence interval [CI], 0.22-0.31) for all-cause mortality"
- Zitat 34526355: "On average, the difference in pooled results between estimates from BoE(RCT) and BoE(CS) was small."
- Zitat 38177572: "For binary outcomes, the RRR was 1.04 (95% confidence interval (CI) 0.99 to 1.10"
- Zitat 35538478: "On average, the pooled effect estimates between RCTs and cohort studies did not differ."

Gegengewicht: Auch Da Qing ist unsicher. 576 Menschen, ungleiches Rauchen am Start (nach Korrektur laut Autoren nur kleine Änderung), und das größere US-Programm fand keinen Unterschied bei der Sterblichkeit (34697033, im Dossier genannt).

**Ersatztext Muster 6:**
> „**Kohorten und Versuche messen oft Verschiedenes.** Fünf gesunde Gewohnheiten gegen keine einzige: 12 bis 14 Jahre Unterschied, einschließlich Rauchen. Sechs Jahre Programm zu Kost und Bewegung in China: 1,4 Jahre innerhalb von 30 Jahren, hochgerechnet auf das ganze Leben vielleicht zwei bis drei. Das US-Programm fand nichts. Solche Zahlen nie als Quote gegenüberstellen. Bei gleicher Frage stimmen Versuche und Kohorten im Mittel recht gut überein, bei Nährstoffspiegeln und Bewegung oft nicht.“

**Ersatztext `combination-response`, Kernerkenntnis, Satz 2:**
> „Das am längsten beobachtete Lebensstilprogramm im Zufallsversuch (Da Qing) brachte innerhalb von 30 Jahren im Mittel 1,44 Jahre. Die beiden Zahlen lassen sich nicht verrechnen: Die Kohorte schätzt das ganze restliche Leben und vergleicht Extreme samt Rauchen, der Versuch zählt nur 30 Jahre und prüft ein sechsjähriges Programm.“

**Für einen Artikel fair:** „Wer schon alle fünf Gewohnheiten hat, lebt viel länger als jemand ohne jede. Wer in der Lebensmitte mit besserem Essen und Bewegung anfängt, gewinnt im besten Versuch wahrscheinlich einige Jahre, im größten gar keine messbaren.“

Der veröffentlichte Artikel `was-haelt-dem-test-stand.mdx` (Zeile 141) sagt „Nach 30 Jahren hatten sie im Schnitt knapp anderthalb Jahre länger gelebt“ und nennt die US-Studie. **Das ist richtig und kann bleiben.**

### 14. `combination-response`, These „unter einem Drittel“, 80 %: umbauen

- Die „obere Grenze 2,68“ ist die Grenze für 30 Jahre. Lebenslang gerechnet liegt sie bei etwa 4,4 Jahren, also mitten in der Schwelle von 4 bis 4,7.
- Der Vergleich ist fast von selbst wahr: Die 12 bis 14 Jahre enthalten den Rauchstopp, die These schließt ihn aus.

**Ersatztext:**
> „**These:** Wer in der Lebensmitte Ernährung, Bewegung und Gewicht verbessert, ohne Rauchstopp und ohne Medikamente, gewinnt im Mittel weniger als drei Lebensjahre. Zuversicht 70 %. Dafür: US-Programm und Look AHEAD ohne gesicherten Überlebensvorteil. Dagegen: Da Qing, das hochgerechnet auf 1 bis gut 4 Jahre kommt. Widerlegt durch einen großen Versuch mit mindestens 30 % weniger Todesfällen über 15 Jahre (entspricht lebenslang etwa drei Jahren).“

---

## E. `natural-experiments`

### 8. Fitness mit 18 (Kernerkenntnis, Tabelle, Muster 8): abschwächen

- „Bei Fitness mit 18 … bleibt wenig oder nichts Gesichertes übrig“ stimmt nur für die 4.260 Zwillingspaare. In den viel größeren Bruder-Vergleichen (477.453 Männer) blieb der Zusammenhang, wenn auch kleiner. Beim Krebstod sank er von HR 0,71 auf 0,78, es blieben also etwa 73 % (eigene Rechnung, Logarithmus). Das Dossier nennt die 0,78, zieht aber den falschen Schluss.
- Fair ist: Zwillinge null, Brüder abgeschwächt, Unfälle auch unter Brüdern verschieden. Ergebnis: Störgründe sind belegt, ihr Anteil ist unbekannt.
- „Unfälle, die Ausdauer kaum verhindern kann“: siehe Punkt 1.
- Zitat 40338834: "a finding that persisted in sibling comparisons"
- Zitat 40338834: "individuals in the highest quartile of fitness had a lower risk of overall cancer mortality (adjusted hazard ratio [HR]: 0.71, 95% confidence interval [CI] 0.67, 0.76; P < 0.001)"

**Ersatztext Tabelle „Was übrig bleibt“:** „Ein Teil sind Herkunft und Lebenslage, wie groß, ist offen. Zwillinge: kein Unterschied. Brüder: kleinerer Unterschied, aber auch bei Unfällen.“

**Ersatztext Muster 8:**
> „**Schützt es auch vor Unfällen?** Männer, die mit 18 fit waren, starben auch seltener durch Unfälle, und zwar im gleichen Maß. Solche Gegenproben warnen, dass etwas anderes mitspielt. Wie viel, sagen sie nicht. Rauchen und viel Alkohol bestehen den Vergleich unter eineiigen Zwillingen.“

### 9. These „Was wir zuführen, besteht den Familientest“, 65 %: nicht so veröffentlichen

Die These verlangt, dass von den Vorteilen durch Fitness, Bildung und Wohlstand unter Zwillingen im Mittel weniger als die Hälfte bleibt. Dagegen stehen:
- Krebstod und Fitness unter Brüdern: etwa 73 % bleiben (40338834).
- Bewegung unter eineiigen Zwillingen in Schweden: OR 0,80 gegen 0,64 bei Männern und 0,75 bei Frauen in der Gesamtgruppe, also grob die Hälfte bis drei Viertel (17493950, Zahlen vor Nutzung am Volltext prüfen).
- Bildung bei amerikanischen Zwillingen: nur wenig Schwund (32696150, im Dossier).
- Lotto und Pflichtschuljahr sind keine Zwillingsvergleiche und prüfen die These nicht.

Tragfähig wäre nur die erste Hälfte.

**Ersatztext:**
> „**These:** Der Schaden durch Rauchen und viel Alkohol liegt nicht an Herkunft oder Genen. Er zeigt sich fast unvermindert auch unter eineiigen Zwillingen. Zuversicht 85 %. Bei Fitness, Bildung und Geld ist das Bild gemischt.“ (Das ist weniger streitbar. Wenn daraus keine These wird, reicht es als Aussage im Artikel.)

### 10. Pflichtschuljahr „41 % je Schuljahr, etwa 20-mal so viel“: falsch als Verallgemeinerung

Die 41 % stammen aus einem Vergleich schwedischer Männer von 30 bis 64 und stehen in der Quelle als Gegenüberstellung. Als „der gewöhnliche Vergleich“ taugen sie nicht. Die große weltweite Auswertung von 603 Studien kommt auf 1,9 % je Schuljahr, bei 18- bis 49-Jährigen auf 2,9 %. Das ist fast gleich viel wie die 2,1 % aus den Reformen. Der Befund „erzwungenes Schuljahr bringt viel weniger“ fällt damit weg oder kehrt sich zu „bringt etwa gleich viel“ um.
- Zitat 38278172: "with an average reduction in mortality risk of 1·9% (95% uncertainty interval 1·8-2·0) per additional year of education"
- Zitat 25618830: "This effect might be compared with the total educational gradients of mortality rates in Swedish men at ages 30-64."

**Ersatztext Aussage:**
> „Ein vom Gesetz erzwungenes Schuljahr ging in europäischen Reformen mit 2,1 % geringerer Sterblichkeit bei Männern unter 40 einher. Das liegt nahe an dem, was Beobachtungsstudien weltweit je Schuljahr finden (1,9 %, bei 18- bis 49-Jährigen 2,9 %). Die Ergebnisse einzelner Reformen gehen weit auseinander, bei Frauen zeigte sich teils kein Vorteil.“

Tabelle, Zeile „Schuljahr“: Beobachtung „1,9 % weniger je Jahr (38278172)“, „Was übrig bleibt“: „Etwa gleich viel, Ergebnisse uneinheitlich“. Kernerkenntnis: „bei Schulbildung meist weniger“ streichen. In der These entfällt „2,1 statt 41 %“.

---

## Was hält

- **risk-in-years:** Rechenwege, Tabellen, Botschaft „ein bis zwei Jahre“, Altersregel (Verdopplung etwa alle 7 Jahre) und die Auflösung „Tage in der Studie, mehr im ganzen Leben“, solange dabeisteht, dass die lebenslange Zahl eine Hochrechnung ist.
- **natural-experiments:** Rauchen und starkes Trinken unter eineiigen Zwillingen, Zuckerrationierung samt Kritik, Gewicht und Zwillinge, Rente, Lotto. Die Einschränkungen dort sind angemessen.
- **critical-windows:** „Umkehr im Alter ist oft ein Warnzeichen“, Blutzucker früh gegen spät (samt Hinweis, dass die Studien sich mehrfach unterscheiden), Alterungsschübe.
- **combination-response:** Blutdruck addiert sich nicht voll, Nicht-Ansprecher, Regression zur Mitte. Die Einschränkung unter `jahre-kohorte-gegen-versuch` nennt den ungleichen Vergleich schon ehrlich, nur Zeitfenster und „ein Zehntel“ sind falsch.
- **These Sport:** Grundrichtung, Stürze und Gehen, Zufallsversuche ohne nachweisbaren Vorteil, britische Gegenstudie. Der Artikel `bewegung.mdx` ist vorsichtiger als die These und braucht keine Änderung.

## Grenzen dieses Gutachtens

- Leserbrief und Antwort zu 40368403 nur dem Titel nach bekannt. Der Zusatzteil mit der Definition der Unfälle war nicht zugänglich, ebenso der Inhalt der Korrekturen zu 39570587 und 39819096.
- Volltext in Teilen gelesen: 40368403, 32286630, 31036503, 42387214, 39570587, 32207405. Sonst Zusammenfassungen.
- Die lebenslange Hochrechnung für Da Qing nimmt an, dass HR 0,74 bis zum Tod gilt. Sie passt für die ersten 30 Jahre zur Studie, danach ist sie eine Annahme.
- Keine systematische Suche. Werkzeug: lit.py, Eurostat-API, OpenAlex (nur für den Leserbrief), 2026-12-27.
