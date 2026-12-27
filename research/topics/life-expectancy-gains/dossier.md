# Welche Länder haben in kurzer Zeit viele Lebensjahre gewonnen, und wie haben sie das geschafft?

Themen-id: `life-expectancy-gains`. Eigene Auswertung amtlicher Sterbetafeln plus Literatur. Ordner `analysis-gains/`: `METHODE.md` (Regeln vor der Rechnung), `gewinne.py` mit `ergebnis.txt`, `zusatz.py`, `ursachen.py` und `ursachen_detail.py` mit den gleichnamigen `.txt` (nachträgliche Schritte, Kennzeichen Z). Stand 2026-12-27.

## Kernerkenntnis

Unter 34 vergleichbaren Ländern gewann in den 20 Jahren vor der Pandemie keines mit 65 so viele Jahre wie Südkorea (plus 4,9), gefolgt von einem Land, das kaum jemand nennt: Irland (plus 4,3). Von 1971 bis 1991 war es Japan (plus 3,8). Doch gut die Hälfte dieser Rekorde war gemeinsamer Trend: Das mittlere Land gewann von 1998 bis 2018 ebenfalls 2,7 Jahre. Ein niedriger Anfangswert half nicht von selbst, zwischen Startwert und Zuwachs gab es keinen erkennbaren Zusammenhang. In den meisten Ländern sank die Sterblichkeit vor allem bei Herz und Kreislauf. Beim Rekordhalter Südkorea stößt man auf eine Überraschung: Fast die Hälfte des Rückgangs steht dort unter „ungenau bezeichnet oder Altersschwäche“, die Gründe seines Erfolgs sind also schlechter bekannt, als die Literatur klingt. Und wie viel Behandlung und wie viel Vorbeugung hinter den Erfolgen steckt, weiß niemand genau: Dieselbe Art von Modell nennt je nach Land 23 bis 56 % für die Behandlung, und die großen Studien, die Bevölkerungen direkt beobachteten, streiten mit den Modellen.

## Eigene Auswertung

### So wurde gerechnet
Maß ist die fernere Lebenserwartung mit 65, also die Jahre, die Menschen mit 65 bei gleichbleibenden Sterberaten im Mittel noch hätten. Mittel aus Frauen und Männern, Anfang und Ende je über drei Jahre geglättet, Fenster von 10, 15 und 20 Jahren zwischen 1970 und 2019. Quelle: OECD (amtliche Sterbetafeln, auf 0,1 Jahre gerundet), 36 Länder über 1 Million Einwohner. „Üblich“ heißt: Median aller Länder im selben Fenster. „1998 bis 2018“ steht für die Mittel 1997 bis 1999 und 2017 bis 2019.

### Ergebnis 1: Die größten Zuwächse mit 65 in 20 Jahren (je Land das beste Fenster)

| Land | Fenster | von | auf | Zuwachs | davon üblich | Anteil Trend | vorher verloren |
|---|---|---|---|---|---|---|---|
| Südkorea | 1998–2018 | 16,0 | 20,9 | 4,9 | 2,7 | 54 % | 0 |
| Irland | 1998–2018 | 15,9 | 20,2 | 4,3 | 2,7 | 62 % | 0 |
| Slowenien | 1993–2013 | 15,3 | 19,2 | 4,0 | 3,0 | 75 % | 0 |
| Estland | 1994–2014 | 13,8 | 17,7 | 3,9 | 2,9 | 74 % | 0,4 |
| Japan | 1971–1991 | 14,4 | 18,2 | 3,8 | 1,9 | 51 % | 0 |
| Portugal | 1992–2012 | 15,9 | 19,6 | 3,7 | 3,1 | 82 % | 0 |
| Finnland | 1992–2012 | 16,1 | 19,8 | 3,7 | 3,1 | 83 % | 0 |
| Tschechien | 1990–2010 | 13,6 | 17,2 | 3,6 | 3,1 | 85 % | 0 |

- **In 10 Jahren:** Irland 2000–2010 plus 2,9, Südkorea 2000–2010 plus 2,8, Estland 2002–2012 plus 2,5.
- **In 15 Jahren:** Südkorea plus 4,1, Irland plus 3,7, Slowenien, Japan und Estland je plus 3,2.
- **Mit 60 statt 65:** dieselben fünf Länder vorn (Südkorea plus 5,6, Irland plus 4,6 in 20 Jahren).
- **Erholung nach Krise:** Estland holte 0,4 der 3,9 Jahre nur zurück (mit 60 sogar 0,8 von 4,5). Bei Tschechien war der Verlust der 1960er Jahre 1990 wieder ausgeglichen, davor lagen aber zwei Jahrzehnte fast ohne Fortschritt.
- **Aufholen kommt nicht von selbst:** Korrelation zwischen Startwert und 20-Jahres-Zuwachs 0,04 (ab 1971), 0,04 (ab 1991) und −0,10 (ab 1998). 1998 starteten Bulgarien (13,8), Rumänien (14,2) und Ungarn (14,4) tiefer als Südkorea (16,0) und gewannen nur 2,0 bis 2,4 Jahre.
- **Warum nicht ab Geburt messen?** Südkorea gewann 1971 bis 1991 ab Geburt 9,5 Jahre, mit 65 nur 2,2. Der frühe Sprung kam überwiegend den Jüngeren zugute.

### Ergebnis 2: Stillstand gibt es auch in reichen Ländern

| Land und Gruppe | Fenster | Zuwachs mit 65 | üblich |
|---|---|---|---|
| Dänemark, Frauen | 1981–2001 | 0,4 | 2,3 |
| USA, Frauen | 1981–2001 | 0,6 | 2,3 |
| Niederlande, Frauen | 1981–2001 | 1,3 | 2,3 |
| zum Vergleich Japan, Frauen | 1981–2001 | 4,7 | 2,3 |
| Deutschland, beide | 2010–2018 | 0,2 | 0,7 |
| Frankreich, beide | 2010–2018 | 0,2 | 0,7 |
| USA, beide | 2010–2018 | 0,4 | 0,7 |
| Großbritannien, beide | 2010–2018 | 0,5 | 0,7 |
| Südkorea, beide | 2010–2018 | 1,8 | 0,7 |

2023 lag Deutschland mit 65 gleichauf mit den USA (beide 19,3 Jahre im Mittel der Geschlechter). Der bekannte amerikanische Rückstand entsteht also vor 65. 1971 standen Dänemark und die USA mit 65 noch vor Japan.

### Ergebnis 3: Irlands Sprung begann vor dem Rauchverbot (Z2)
Irland verbot am 29. März 2004 als erstes Land landesweit das Rauchen am Arbeitsplatz. Der Zuwachs mit 65 je Jahr betrug 1985 bis 1999 0,11 Jahre, **1999 bis 2003 aber 0,40**, 2004 bis 2007 0,24 und 2010 bis 2019 0,12. Das steilste Stück liegt also vor dem Verbot. Das Verbot kann geholfen haben, den Sprung ausgelöst hat es nicht.

### Ergebnis 4: Woran weniger Menschen starben, 1998 bis 2018 (Z8, Z9)
Altersangeglichene Sterberate je 100.000, alle Altersgruppen, OECD. Prozent = Anteil am gesamten Rückgang. Negative Posten fehlen, die Summe kann daher über 100 liegen.

| Land | Sterberate | Herz und Kreislauf | davon Schlaganfall | Krebs und andere Neubildungen | Atemwege | ungenau, Altersschwäche |
|---|---|---|---|---|---|---|
| Südkorea | 1280 → 675 | 28 % | 23 % | 9 % | – | **45 %** |
| Irland | 1295 → 782 | 64 % | 14 % | 12 % | 22 % | 1 % |
| Portugal | 1221 → 799 | 65 % | 44 % | 3 % | 7 % | 26 % |
| Japan | 814 → 606 | 56 % | 37 % | 25 % | 20 % | – (nahm zu) |
| Tschechien | 1412 → 1000 | 94 % | 37 % | 22 % | – | – |
| Deutschland | 1088 → 847 | 97 % | 29 % | 22 % | 1 % | – |
| Median von 35 Ländern | | 72 % | | 16 % | | |

In Südkorea sank die Gruppe „ungenau bezeichnet“ von 345 auf 70 je 100.000, die Gruppe Herz und Kreislauf von 314 auf 147. Ein Teil davon ist wohl kein medizinischer Fortschritt, sondern bessere Totenscheine: Wer früher „Altersschwäche“ bekam, bekommt heute eine Diagnose. Dann wäre der Rückgang bei Herz und Kreislauf in Wahrheit größer als 28 %. Wie viel größer, lässt sich daraus nicht ablesen. Der Rückgang der Sterberate insgesamt ist davon nicht betroffen.

### Grenzen der Auswertung
- Ergebnis 4 zählt alle Altersgruppen und Sterberaten, nicht gewonnene Jahre ab 65. Es ist keine Zerlegung der Lebenserwartung.
- Je Land das beste Fenster zu wählen, übertreibt. Gegenprobe mit festen Fenstern (Z5): 1998–2018 bleiben Südkorea und Irland auf Platz 1 und 2, 1971–1991 bleibt Japan auf Platz 1.
- Gegenprobe mit UN-Daten (über Our World in Data): dieselbe Spitze, Südkorea 5,1, Irland 4,4, Japan 4,0. Chile landet dort mit 4,5 auf Platz 2, nach OECD-Daten nur bei 3,6. Chile deshalb nicht als Beispiel verwenden.
- Finnland fehlt um 1970 in der OECD-Reihe. Früheste mögliche Rechnung: 1972–1982 plus 2,0, üblich 0,9.
- Zensusanpassungen (Deutschland 2011) verschieben Werte um etwa 0,1 bis 0,2 Jahre. Der deutsche Stillstand kann dadurch etwas größer aussehen, als er war.
- 1971 lagen nur für 24 Länder Daten vor, 1998 für 34. Die Rangliste sagt nichts über Länder ohne verlässliche Sterberegister.
- Die Auswertung zeigt, *wie viel*, nicht *warum*.

## Aussagen

### suedkorea-schlaganfall
- Aussage: Südkorea gewann mit 65 von 1998 bis 2018 4,9 Jahre, 2,3 mehr als das mittlere Land. Den Abstand zu Japan verkürzte es bei 60-Jährigen von 1997 bis 2017 um 2,47 Jahre. Rechnerisch kamen 1,34 davon von Herz und Kreislauf (Schlaganfall, Herzinfarkt, Bluthochdruckherz) und 0,41 von Krebs.
- Einschränkung: Reine Zerlegung nach Totenschein, und die Totenscheine waren 1998 schwach. 45 % des Rückgangs der Sterberate bis 2018 stehen in den OECD-Daten unter „ungenau bezeichnet“ (Ergebnis 4). Auch die Autoren einer der Zerlegungen warnen davor. Mehr Todesfälle durch Demenz, Lungenkrankheiten, Suizid und Stürze zogen 0,41 Jahre wieder ab.
- Sicherheit: high (Größe des Zuwachses), low (Gründe)
- Richtung: benefit
- Art: association
- PMID: 32487053 (demografische Zerlegung) ; 32906627 (demografische Zerlegung) ; 20299661 (demografische Zerlegung) ; eigene Auswertung
- Zitat 32487053: "mortality reductions from cardiovascular diseases (stroke, ischaemic and hypertensive heart disease) and cancers (stomach, liver, lung, pancreatic cancers) in South Korea contributed to the decreased gap by 1.34 and 0.41 years, respectively"
- Zitat 32906627: "The major factors that drove that gain in life expectancy were avoidable causes such as cerebrovascular diseases and traffic accidents."
- Zitat 32906627: "the information regarding causes of death in the death certificate data for infant deaths and the elderly population may be incomplete"
- Zitat 20299661: "Rapid increases in life expectancy in South Korea were mostly achieved by reductions in infant mortality and in diseases related to infections and blood pressure."
- Gelesen: Volltextteile (32487053, 32906627) ; Zusammenfassung (20299661)

### suedkorea-kein-gesundheitswunder
- Aussage: Südkoreas Rekordzuwachs fiel in eine Zeit, in der viele Risiken nicht sanken. Zwischen 1998 und 2012 blieb der Anteil mit Bluthochdruck bei Männern fast gleich (32,5 auf 31,5 %), hohes Cholesterin wurde häufiger (7,2 auf 12,6 %), Adipositas bei Männern auch. Nur das Rauchen der Männer ging deutlich zurück (65,1 auf 47,0 %).
- Einschränkung: Der Anteil mit Diagnose sagt nicht, wie gut der Blutdruck eingestellt war. Bessere Behandlung könnte den Rückgang der Schlaganfälle miterklären, das ist hier nicht gezeigt. „Adipositas“ folgt der koreanischen Grenze.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 24742812 (wiederholte Bevölkerungsstichproben)
- Zitat 24742812: "From 1998 to 2012, significant decrease in the prevalence of hypertension was observed in both men (32.5 to 31.5%) and women (26.9 to 24.3%). Smoking rates decreased only in men (65.1 to 47.0%)"
- Gelesen: Zusammenfassung

### irland-der-vergessene-aufsteiger
- Aussage: Irland gewann mit 65 von 1998 bis 2018 4,3 Jahre, so viel wie kein anderes Land in Europa. Unter den 15 alten EU-Ländern (mit Großbritannien) hatten irische Männer den größten Gewinn aus weniger Herz-Kreislauf-Todesfällen: 3,16 Jahre Lebenserwartung ab Geburt zwischen 1995–1999 und 2015–2019, im Mittel waren es 2,26. Ein Modell für die Jahre davor (1985 bis 2000) schreibt 43,6 % des Rückgangs bei Herzkranken der Behandlung zu und 48,1 % günstigeren Risiken.
- Einschränkung: Für den steilen Anstieg ab 2000 haben wir keine Zerlegung nach Behandlung und Risiken gefunden. Das Modell endet genau dort, wo es spannend wird. Nach Todesursachen kamen von 1998 bis 2018 64 % des Rückgangs von Herz und Kreislauf und 22 % von den Atemwegen (Ergebnis 4). Zuwanderung in den 2000er Jahren könnte mitspielen, geprüft ist das nicht.
- Sicherheit: high (Zuwachs), low (Gründe)
- Richtung: benefit
- Art: association
- PMID: 37676425 (demografische Zerlegung, 28 Länder) ; 16537349 (Modellrechnung IMPACT) ; 17584932 (Modellrechnung IMPACT) ; eigene Auswertung
- Zitat 37676425: "Among men, declines in CVD mortality in the founding countries of the EU were larger contributors to increasing LE over the last decades than malignant neoplasms: 2.26 years were gained by CVD declines versus 1.07 years for cancer"
- Zitat 16537349: "Some 43.6% of the observed decrease in mortality was attributed to treatment effects and 48.1% to favourable population risk factor trends"
- Gelesen: Volltextteile mit Tabelle 1 (37676425) ; Zusammenfassung (16537349, 17584932)

### irisches-rauchverbot-teil-aber-nicht-ausloeser
- Aussage: Nach dem irischen Rauchverbot von 2004 sank die Gesamtsterblichkeit ab 35 in einer Zeitreihe sofort um 13 % (95-%-Bereich 1 bis 24 %). Der Anstieg der Lebenserwartung war aber schon 1999 bis 2003 am steilsten, vor dem Verbot. In einem neueren Vergleich von 141 US-Landkreisen gingen umfassende Rauchverbote mit 12 weniger Herz-Kreislauf-Todesfällen je 100.000 Menschen und Jahr einher.
- Einschränkung: Die irische Studie hat kein Vergleichsland, der Sofort-Effekt ist unwahrscheinlich groß und sein Bereich reicht fast bis null. Proben mit falschen Startterminen ergaben meist kleinere oder keine Effekte, das spricht für die Studie. Eine zusätzliche Beschleunigung nach dem Verbot sahen die Autoren nicht. Die US-Studie nutzt Vergleichskreise und ist damit stärker, bleibt aber ein natürliches Experiment.
- Sicherheit: moderate (Rauchverbote helfen), low (Größe in Irland)
- Richtung: benefit
- Art: association
- PMID: 23637964 (unterbrochene Zeitreihe) ; 42340981 (synthetische Kontrolle, 2026) ; 31533693 (Metaanalyse) ; eigene Auswertung (Z2)
- Zitat 23637964: "an immediate 13% decrease in all-cause mortality (RR: 0.87; 95% CI: 0.76-0.99)"
- Zitat 23637964: "Post-ban annual trend reductions were not detected for any smoking-related causes of death."
- Zitat 23637964: "The testing of false ban implementation dates showed that immediate mortality effects were either non-significant or smaller in magnitude compared to actual ban effects."
- Zitat 42340981: "Implementation of comprehensive smoke-free laws was associated with a mean annual reduction of 12.0 (95% CI, -21.3 to -2.7) CVD deaths per 100 000 population over 12 postpolicy years."
- Zitat 31533693: "There was an 8% decline in AMI mortality after introducing smoke-free legislation (RR = 0.92, 95% confidence interval (CI): 0.90-0.94)."
- Gelesen: Volltextteile (23637964) ; Zusammenfassung (42340981, 31533693)

### japan-blutdruck-vor-kueche
- Aussage: Japan lag 1971 mit 65 im Mittelfeld und stand 1991 bis 2023 fast durchgehend vorn. Ein Modell für 2001 bis 2019 schreibt dem gesunkenen Blutdruck rund 540.000 und dem Rückgang des Rauchens 280.000 verhinderte Herzinfarkte und Schlaganfälle zu. Gewicht, Bewegung sowie Obst und Gemüse entwickelten sich leicht ungünstig. Für tödliche Herzkrankheit 1980 bis 2012 nennt ein anderes Modell 56 % Behandlung und 35 % Risiken.
- Einschränkung: Modelle, keine Versuche. Sie zählen Erkrankungen oder Herztote, nicht gewonnene Jahre. Die niedrige Zahl von Herzinfarkten in Japan war schon vorher da und wird mit Ernährung und wenig Übergewicht erklärt, bewiesen ist das nicht. Die beiden Modelle sind nicht vergleichbar (anderer Zeitraum, andere Krankheit).
- Sicherheit: moderate
- Richtung: benefit
- Art: association
- PMID: 40688166 (Modellrechnung, 2025) ; 30826193 (Modellrechnung IMPACT) ; 32661353 (Übersicht) ; 21885105 (Übersicht) ; 18174657 (Übersicht) ; eigene Auswertung
- Zitat 40688166: "Individual contributions were: SBP 540,000; smoking 280,000; LDL-c 27,000; HbA1c 7900; BMI -15,000; PA -16,000; and FV consumption -11,000."
- Zitat 30826193: "Approximately 56% (95% uncertainty interval [UI]: 54-59%) of the CHD mortality decrease, corresponding to 42,300 (40,900-44,700) fewer CHD deaths, was attributable to medical and surgical treatments."
- Zitat 32661353: "As recently as the 1960s, life expectancy in Japan was the shortest among the G7 countries, owing to relatively high mortality from cerebrovascular disease-particularly intracerebral hemorrhage-and stomach cancer."
- Zitat 21885105: "The improvement in population health continued after the mid-1960s through the implementation of primary and secondary preventive community public health measures for adult mortality from non-communicable diseases"
- Gelesen: Zusammenfassung

### zwei-doerfer-in-akita
- Aussage: Der beste Vergleich vor Ort stammt aus Nordostjapan. Eine Gemeinde bot ab 1963 dauerhaft kostenlose Blutdruckmessung, Aufklärung und Nachsorge, eine andere fuhr das Programm ab 1968 zurück und nahm Gebühren. Bei Männern sanken die Schlaganfälle bis 1982–1987 um 75 gegen 29 %. Bei Frauen sanken sie in beiden Orten gleich stark, um 45 bis 65 %.
- Einschränkung: Nur zwei Orte, nicht ausgelost. Der Befund gilt nur für Männer, und bei Frauen fehlt jeder Unterschied. Auch das spricht für einen starken allgemeinen Trend.
- Sicherheit: low
- Richtung: mixed
- Art: association
- PMID: 9707185 (kontrollierter Gemeindevergleich, nicht randomisiert)
- Zitat 9707185: "In men, stroke incidence declined more (P < 0.001) in the full intervention (42% in the period 1970 to 1975, 53% in the period 1976 to 1981, and 75% in the period 1982 to 1987) than in the minimal intervention community (5% increase, 20% decrease, and 29% decrease, respectively)"
- Zitat 9707185: "in women, the stroke incidence declined about 45% to 65% in both communities"
- Gelesen: Zusammenfassung

### nordkarelien-vorsprung-und-trend
- Aussage: In Nordkarelien sank die Zahl der Herztoten unter 35- bis 64-jährigen Männern in den 1970er Jahren um 24 %, im übrigen Finnland um 12 %. Bis 2012 ging es dort um 82 % nach unten, von 643 auf 118 je 100.000. Weil auch der Rest des Landes aufholte, lässt sich nur der frühe Vorsprung überhaupt dem Projekt zuordnen. Ein Modell für ganz Finnland (1982 bis 1997) schreibt 53 bis 72 % den Risiken und 23 % der Behandlung zu.
- Einschränkung: Eine Provinz, nicht ausgelost, mit den höchsten Ausgangswerten. Die Reihe beginnt 1969, drei Jahre vor dem Projekt. Die Auswertungen stammen großenteils vom Projektteam. Die Sterbezahlen gelten für Menschen von 35 bis 64 und nicht für 65-Jährige.
- Sicherheit: moderate (Rückgang), low (Anteil des Projekts)
- Richtung: benefit
- Art: association
- PMID: 6407602 (Vergleich von Provinzen) ; 27242088 (Übersicht des Projektteams) ; 16150890 (Modellrechnung IMPACT) ; 19959603 (Bevölkerungsstichproben) ; 8989120 (Herzinfarktregister)
- Zitat 6407602: "The decline in coronary mortality in this county between 1969 and 1979 was 24% in men and 51% in women. The decline in the rest of Finland over the same period was 12% in men and 24% in women."
- Zitat 27242088: "From the early 1970s to 2012, CHD mortality decreased by 82% (from 643 to 118 per 100,000) among working-age (35 to 64 years) men."
- Zitat 16150890: "Improved treatments explained approximately 23% of the mortality reduction, and risk factors explained some 53-72% of the reduction."
- Zitat 8989120: "in southwestern Finland, the decline in case-fatality rate had the major role"
- Zitat 19959603: "Risk factor changes explained a 60% reduction in coronary mortality in middle-aged men while the observed reduction was 80%."
- Gelesen: Zusammenfassung

### nordkarelien-liess-sich-kaum-kopieren
- Aussage: 36 ähnliche Gemeindeprogramme gab es zwischen 1970 und 2008. Wo Sterblichkeit gemessen wurde, zeigte die Richtung nach unten, aber meist nicht gesichert. In 14 Zufallsversuchen mit 139.256 Teilnehmenden änderte Beratung zu mehreren Risiken die Gesamtsterblichkeit in der Allgemeinbevölkerung nicht (Chancenverhältnis 1,00; 0,96 bis 1,05). Bei Menschen mit Bluthochdruck oder Diabetes dagegen schon.
- Einschränkung: Viele Versuche waren kurz, im Mittel aller 55 Versuche 12 Monate. Beratung ist nicht dasselbe wie ein anderes Angebot im Laden oder in der Kantine, das wurde hier nicht geprüft. Bei den Untergruppen mit Bluthochdruck und Diabetes ist aus der Zusammenfassung nicht klar, welcher Wert für welchen Endpunkt gilt.
- Sicherheit: moderate
- Richtung: none
- Art: causal
- PMID: 21249647 (Cochrane, Metaanalyse von RCTs) ; 20667932 (systematische Übersicht)
- Zitat 21249647: "Fourteen trials (139,256 participants) with reported clinical event endpoints, the pooled ORs for total and CHD mortality were 1.00 (95% CI 0.96 to 1.05) and 0.99 (95% CI 0.92 to 1.07), respectively."
- Zitat 20667932: "In all cases, these net changes were positive but were largely nonsignificant."
- Gelesen: Zusammenfassung

### tschechien-und-estland-nach-1990
- Aussage: Nach zwei verlorenen Jahrzehnten gewann Tschechien mit 65 von 1990 bis 2010 3,6 Jahre, 0,5 mehr als üblich. Der Rückgang bei Herz und Kreislauf trug dort mehr als die Hälfte zum Gewinn ab Geburt bei. Ein Modell verteilt den Rückgang tödlicher Herzkrankheit (1985 bis 2007, minus 66 % bei Männern) auf 52 % Risiken und 43 % Behandlung. Estland zog Litauen davon: Bei Herzkranken sank die Sterberate um 6,6 statt 2,2 % im Jahr.
- Einschränkung: Politischer Umbruch, neue Lebensmittel, Medikamente und Alkoholpreise kamen gleichzeitig, sauber trennen lässt sich das nicht. In Estland ist ein Teil Erholung. Ein Teil des Unterschieds zu Litauen kann an der Art liegen, Todesursachen einzutragen.
- Sicherheit: moderate
- Richtung: benefit
- Art: association
- PMID: 23180867 (Modellrechnung IMPACT) ; 29299013 (demografische Zerlegung) ; 36310159 (Zeitreihenvergleich) ; 9552904 (ökologisch, Polen) ; eigene Auswertung
- Zitat 23180867: "Changes in CHD risk factors explained approximately 52% of the total mortality decrease, and improvements in medical treatments approximately 43%."
- Zitat 29299013: "For both sexes and in both countries, cardiovascular diseases contributed to more than 50% of the gain in life expectancy."
- Zitat 36310159: "For ischemic heart disease mortality Estonia exhibited a relatively larger decline over the 19-year period (AAPC = -6.61%, 95% CI: [-7.02%, -6.21%], P < .001) as compared to Lithuania (AAPC = -2.23%, 95% CI: [-3.40%, -1.04%], P < .001)."
- Zitat 9552904: "However, between 1986-90 and 1994 there was a marked switch from animal fats (estimated availability down 23%) to vegetable fats (up 48%) and increased imports of fruit."
- Gelesen: Volltextteile (29299013, 36310159) ; Zusammenfassung (23180867, 9552904)

### daenemark-eine-generation-raucherinnen
- Aussage: Dänische Frauen gewannen mit 65 zwischen 1981 und 2001 nur 0,4 Jahre, Japanerinnen 4,7. Der dänische Stillstand hing an den Jahrgängen 1915 bis 1945. Setzt man für sie schwedische Sterberaten ein, bleibt der Abstand zu Schweden klein. Rechnet man rauchbedingte Todesfälle heraus, schrumpft er ebenfalls deutlich.
- Einschränkung: Rechenexperiment, kein Beweis. Die rauchbedingten Todesfälle sind geschätzt. Der Aufschwung danach ist zum Teil schlicht der Abgang dieser Jahrgänge und nicht der Erfolg einer Maßnahme. Von 1998 bis 2018 lag Dänemark mit plus 3,0 nur wenig über dem üblichen Maß.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 27035998 (demografische Analyse) ; 27637782 (demografische Analyse) ; 11854342 (Alters-Perioden-Kohorten-Analyse) ; eigene Auswertung
- Zitat 27035998: "When we assumed that Danish women born 1915-1945 had the same survival probabilities as Swedish women, the gap remained small and roughly constant."
- Zitat 27637782: "The major reason for the stagnation in Danish women's partial life expectancy at age 50 was found to be smoking-related mortality in the interwar generations."
- Zitat 11854342: "the high risk of dying among Danish women is associated with being born between the two world wars. A similar pattern was not seen for men."
- Gelesen: Zusammenfassung

### stillstand-seit-2011
- Aussage: Seit etwa 2011 stockt der Zuwachs fast überall. Im Mittel von 16 europäischen Ländern und den vier britischen Landesteilen fiel er ab Geburt von 0,23 auf 0,15 Jahre pro Jahr, in England von 0,25 auf 0,07. Norwegen hielt sein Tempo. Rechnerisch bremste vor allem, dass Herz-Kreislauf-Todesfälle langsamer zurückgingen. Für Großbritannien gelten Sparpolitik und Grippe als Erklärungen, eine Übersicht nennt die Belege für eine Hauptrolle beider schwach.
- Einschränkung: Modelldaten (GBD), die Risiken werden mit der Sterblichkeit nur verglichen. Dass „Regierungspolitik“ die Unterschiede erklärt, ist Deutung der Autoren, kein Ergebnis. Zwischen Jahrgängen, Winterwellen und Politik lässt sich so nicht trennen.
- Sicherheit: high (Verlangsamung), low (Gründe)
- Richtung: harm
- Art: association
- PMID: 39983748 (GBD-Zerlegung, 2025) ; 33625483 (Übersicht) ; 40973729 (demografische Zerlegung, 2025) ; 30111634 (demografische Zerlegung, Druckfehlerberichtigung 2018) ; eigene Auswertung
- Zitat 39983748: "Deaths from cardiovascular diseases were the primary driver of reductions in life expectancy improvements during 2011-19"
- Zitat 33625483: "However, the evidence for a dominant role for either of these is weak."
- Zitat 40973729: "From 2010 to 2019, the contribution of CVD to LE65 more than halved"
- Zitat 30111634: "In most countries experiencing declines in life expectancy, these declines were predominantly driven by trends in older age (≥65 years) mortality"
- Gelesen: Volltextteile (39983748) ; Zusammenfassung (übrige)

### was-versuche-wirklich-belegen
- Aussage: Ob ein Land wegen einer Maßnahme länger lebt, wurde nie ausgelost. Belegt sind einzelne Bausteine. 10 mmHg weniger oberer Blutdruck durch Medikamente: 13 % weniger Todesfälle und 27 % weniger Schlaganfälle. Ein Rauchstopp-Angebot: 8,83 statt 10,38 Todesfälle je 1.000 Personenjahre. Salzersatz mit Kalium in 600 chinesischen Dörfern: 39 statt 45 Todesfälle je 1.000 Personenjahre.
- Einschränkung: Die Blutdruckversuche gelten überwiegend für Menschen mit erhöhtem Risiko, das Rauchstopp-Ergebnis für Menschen mit beginnender Atemwegsverengung, der Salzersatz für Ältere mit Bluthochdruck oder nach Schlaganfall. Kein Versuch zeigt, wie viele Jahre ein ganzes Land dadurch gewinnt.
- Sicherheit: high (für diese Gruppen)
- Richtung: benefit
- Art: causal
- PMID: 26724178 (Metaanalyse von RCTs) ; 15710956 (rct) ; 34459569 (Cluster-rct)
- Zitat 26724178: "in the populations studied, led to a significant 13% reduction in all-cause mortality (0·87, 0·84-0·91)"
- Zitat 15710956: "All-cause mortality was significantly lower in the special intervention group than in the usual care group (8.83 per 1000 person-years vs. 10.38 per 1000 person-years; P = 0.03)."
- Zitat 34459569: "death (39.28 events vs. 44.61 events per 1000 person-years; rate ratio, 0.88; 95% CI, 0.82 to 0.95; P<0.001)"
- Gelesen: Zusammenfassung

## Widersprüche und Gegenbelege

### Behandlung oder Vorbeugung? Die Antwort hängt am Werkzeug

Alle fünf Zeilen stammen aus demselben Modelltyp (IMPACT) und betreffen nur die koronare Herzkrankheit.

| Land | Zeitraum | Rückgang tödlicher Herzkrankheit | Behandlung | Risiken | PMID |
|---|---|---|---|---|---|
| Finnland | 1982–1997 | 63 % | 23 % | 53 bis 72 % | 16150890 |
| Tschechien, 25 bis 74 Jahre | 1985–2007 | 66 % (Männer), 65 % (Frauen) | 43 % | 52 % | 23180867 |
| Irland, 25 bis 84 Jahre | 1985–2000 | 47 % | 44 % | 48 % | 16537349 |
| USA, 25 bis 84 Jahre | 1980–2000 | rund 50 % | 47 % | 44 % | 17554120 |
| Japan, 35 bis 84 Jahre | 1980–2012 | 61 % | 56 % | 35 % | 30826193 |

- **Was das Modell tut:** Es nimmt Wirkungen aus Versuchen und Kohorten, multipliziert sie mit Veränderungen im Land und verteilt den Rückgang. Es prüft nicht, ob es ohne diese Veränderungen anders gekommen wäre. Die Summen nahe 100 % sind kein Beweis.
- **Der direkte Test fiel schwächer aus:** Das WHO-Projekt MONICA beobachtete 38 Bevölkerungen. Änderungen bei Rauchen, Blutdruck, Cholesterin und Gewicht passten nur schlecht zum Trend der Herzinfarkte (10703799). Änderungen der Behandlung passten viel besser (10703800), doch die Autoren warnen selbst, dass Wohlstand dahinterstecken könnte. Zugleich entfielen zwei Drittel des Rückgangs auf seltenere Infarkte und nur ein Drittel auf besseres Überleben (10334252). Die drei Ergebnisse ergeben kein einfaches Bild.
- **Lücke:** Die meisten Modelle enden bei 74 oder 84 Jahren und lassen den Schlaganfall weg. Für den Zuwachs *mit 65* in Südkorea oder Irland gibt es, soweit wir fanden, keine solche Aufteilung.

- Zitat 10703799: "The model of trends in 10-year coronary-event rates against risk scores and single risk factors showed a poor fit, but this was improved with a 4-year time lag for coronary events."
- Zitat 10703800: "The apparent effects of the treatment might be exaggerated by other changes in economically successful populations, so their specificity needs further assessment."
- Zitat 10334252: "in populations in which mortality decreased, coronary-event rates contributed two thirds and case fatality one third"
- Zitat 17554120: "Approximately half the decline in U.S. deaths from coronary heart disease from 1980 through 2000 may be attributable to reductions in major risk factors and approximately half to evidence-based medical therapies."

### Weitere Gegenbelege
- **Salz:** In Finnland sank der Salzverbrauch der Männer von 13,9 auf 9,7 g am Tag bis Anfang der 2000er Jahre und stagniert seitdem (42063398). Die Lebenserwartung mit 65 stieg weiter (2002 bis 2019 um 2,6 Jahre). Wie viele Jahre das Salz beitrug, ist nicht beziffert.
- **Obst und Fett in Polen:** Die Autoren halten den Wechsel von tierischen zu pflanzlichen Fetten und mehr Obst für die beste Erklärung des schnellen Rückgangs nach 1991 (9552904). Das ist ein Ausschlussverfahren mit Verfügbarkeitsdaten, kein Nachweis.
- **Nicht nur das Herz:** Dänemark hielt sein Tempo nach 2011 mit weniger Krebstoten, während der Beitrag des Herzens schrumpfte (39983748, Volltext).
- **Alkohol:** Für Estland nennen Autoren höhere Alkoholsteuern und die Finanzkrise als mögliche Gründe, schreiben aber selbst, dass sie nur Vermutungen anstellen können (36310159, Volltext).

- Zitat 42063398: "Mean salt intake decreased until the early 2000s (men: from 13.9-9.7 g/d; women: from 11.1-7.6 g/d) but plateaued thereafter"
- Zitat 36310159: "our findings are observational in nature, thus we can only hypothesize as to why these countries differ"

## Was man daraus machen kann
1. **Blutdruck kennen und behandeln lassen.** In den Arbeiten zu Japan und Südkorea taucht er immer wieder auf, und er ist sehr gut in Versuchen geprüft (belegt für Menschen mit erhöhtem Risiko, 26724178). Messen kostet Minuten. Medikamente nur mit der Praxis ändern.
2. **Nicht rauchen, und wenn doch, Hilfe beim Aufhören nehmen.** Das Angebot eines Programms senkte im Zufallsversuch die Sterblichkeit (belegt, 15710956). Dänemark zeigt, wie lange eine Rauchergeneration nachwirkt.
3. **Ab dem Moment, in dem eine Diagnose da ist, die Behandlung ernst nehmen.** Beratung half in Versuchen vor allem Menschen mit Bluthochdruck oder Diabetes, nicht der Allgemeinheit (belegt, 21249647).
4. **Die Umgebung ändern statt nur den Vorsatz.** Reine Beratung senkte die Sterblichkeit nicht. Ein rauchfreies Zuhause und weniger salzige Produkte im Schrank brauchen keinen täglichen Willen (übertragen, nicht für Einzelne geprüft).
5. **Salz mit Bedacht.** Kaliumsalz half in China (belegt, 34459569). Bei Nierenschwäche oder Mitteln, die Kalium erhöhen, vorher ärztlich klären.
6. **Mit 65 ist es nicht zu spät.** In 20 Jahren kamen genau in diesem Alter bis zu fünf Jahre hinzu (übertragen: Das ist ein Mittelwert von Ländern, keine Prognose für dich).

## Warnhinweise
- Lebenserwartung ist eine Rechnung mit den Sterberaten eines Jahres, keine Vorhersage für einzelne Menschen.
- Länderzuwächse nie als „Wirkung“ einer Maßnahme schreiben. Auch Rückgänge um 80 % enthalten den allgemeinen Trend.
- Prozentanteile der Modelle (etwa „die Hälfte war Vorbeugung“) immer als Modellschätzung kennzeichnen und nie auf Lebensjahre übertragen.
- Kaliumsalz kann bei Nierenkrankheit und bestimmten Medikamenten gefährlich sein.
- Bei PMID 37676425 stehen in Tabelle 1 für Frauen aus Großbritannien und Slowenien dieselben Werte (78,89 und 83,83). Vermutlich ein Fehler, diese beiden Zeilen nicht verwenden.

## Thesen-Kandidat
**These:** Auch der nächste Rekordhalter unter den reichen Ländern (20 Jahre, Alter 65, bis 2045) wird seinen Vorsprung unter den klar benannten Todesursachen vor allem Herz und Kreislauf verdanken, nicht dem Krebs und nicht neuen Mitteln gegen das Altern.
- Zuversicht: 60 %
- Stärkstes Pro: In allen 35 Ländern trugen Herz und Kreislauf von 1998 bis 2018 mehr zum Rückgang der Sterberate bei als Krebs (Median 72 gegen 16 %). Südkorea verkleinerte den Abstand zu Japan zu mehr als der Hälfte über Herz und Kreislauf (1,34 von 2,47 Jahren). Irische Männer führen in der alten EU bei Gesamtgewinn und Herzgewinn. Wo es stockt, stockt auch dieser Rückgang (39983748, 32179670).
- Stärkstes Contra: Der Vorrat schrumpft. In Ländern mit niedriger Herzsterblichkeit bleibt weniger zu holen, und Dänemark hielt sein Tempo zuletzt mit Krebs. In Südkorea ist der größte Posten gar nicht benannt, die These steht dort auf unsicherem Grund.
- Was sie widerlegen würde: Ein Land auf Platz 1 oder 2 der 20-Jahres-Zuwächse mit 65, bei dem Krebs oder eine andere Gruppe in der Zerlegung mehr beiträgt als Herz und Kreislauf.
- Zitat 32179670: "Here we show that a stagnating decline in cardiovascular disease (CVD) mortality was the main culprit, outpacing and overshadowing the effects of all other causes of death."

## Offene Fragen und laufende Studien
- Warum stieg die Lebenserwartung in Irland ab 2000 so steil? Wir fanden keine Arbeit, die das nach Behandlung, Risiken, Jahrgängen und Zuwanderung trennt.
- Woran starben die vielen älteren Menschen in Südkorea, die 1998 noch unter „ungenau bezeichnet“ liefen? Und wie viel des Rückgangs beim Schlaganfall war Behandlung des Blutdrucks? Nicht geklärt.
- Unterschiede zwischen Jahrgängen: In Irland und anderen englischsprachigen Ländern lebten ältere männliche Jahrgänge relativ gut, jüngere haben Nachteile (39373551). Der Fortschritt mit 65 könnte also später nachlassen.
- Holt Deutschland den Stillstand nach der Pandemie auf? 2024 lag die Lebenserwartung mit 65 bei 18,0 Jahren (Männer) und 21,2 (Frauen), fast genau wie 2019 (18,1 und 21,3).
- Laufende Studien im üblichen Sinn gibt es zu dieser Frage nicht, Länder werden nicht ausgelost.
- Zitat 39373551: "In the pre-pandemic period, the increase in life expectancy slowed in all English-speaking countries, except Ireland, mainly due to stagnating or rising mortality at young-middle ages."

## Stoff für den Artikel
**(a) Leitfrage:** Was haben die Länder gemacht, die mit 65 am schnellsten Lebensjahre gewannen, und wie viel davon war einfach der Zug der Zeit?

**(b) Einstieg:** 1981 hatten 65-jährige Frauen in den USA im Mittel noch 18,5 Jahre vor sich, in Japan 18,0. Zwanzig Jahre später waren es 19,1 und 22,7. Gleicher Start, 0,6 gegen 4,7 gewonnene Jahre.

**(c) Drei Irrtümer**
1. *„Südkorea wurde gesünder und lebt deshalb länger.“* Bluthochdruck blieb fast gleich häufig, hohes Cholesterin nahm zu. Gesunken sind die Todesfälle, unter den klar benannten vor allem durch Schlaganfall. Fast die Hälfte des Rückgangs hat keine klare Ursache auf dem Totenschein.
2. *„Nordkarelien beweist, dass ein Dorfprogramm Leben rettet.“* Der Vorsprung der 1970er Jahre war da, aber es war eine Provinz ohne Los, und das übrige Finnland zog nach. Nachahmer hatten meist keine gesicherte Wirkung auf die Sterblichkeit.
3. *„Wer unten startet, holt automatisch auf.“* Startwert und Zuwachs hingen in drei Zeiträumen nicht zusammen. Bulgarien startete tiefer als Südkorea und gewann nicht einmal halb so viel.

**(d) Grafik:** Waagerechte Balken, Zuwachs mit 65 von 1998 bis 2018, geteilt in „hat das mittlere Land auch gewonnen“ (2,7) und „darüber hinaus“. Südkorea 4,9, Irland 4,3, Portugal 3,5, Estland 3,5, Großbritannien 3,0, Dänemark 3,0, Japan 2,6, Deutschland 2,2, USA 1,8, Litauen 1,5. Quelle: OECD Health Statistics, eigene Rechnung (`analysis-gains/fenster.csv`). Ergänzend eine Irland-Linie mit Markierung des Rauchverbots.

**(e) Interaktives Element:** Zwei Regler, Startjahr und Land. Angezeigt werden der Zuwachs in 20 Jahren, der Zuwachs des mittleren Landes und der Rang. Vorher darf man tippen: „Wer gewann am meisten?“ Alles aus der offenen Tabelle, keine persönlichen Angaben.

**(f) Nicht behaupten**
- dass eine bestimmte Maßnahme einem Land X Jahre gebracht hat
- dass „die Hälfte Vorbeugung, die Hälfte Medizin“ ein Messergebnis ist
- dass Irlands Rauchverbot den Sprung auslöste, oder dass es nutzlos war
- dass Essen allein Japan alt macht
- dass Südkoreas Erfolg erklärt ist
- dass eine Regierung oder Partei schuld am Stillstand ist
- dass eine einzelne Person durch Nachmachen fünf Jahre gewinnt

## Suchprotokoll
Datum 2026-12-27.
- **Daten:** OECD SDMX (DSD_HEALTH_STAT@DF_LE 1.1), Eurostat demo_mlexpec (Alter 65), Our World in Data „life expectancy at different ages“ (UN WPP 2024, HMD). OECD-Todesursachen (DSD_HEALTH_STAT@DF_COM 1.1), altersangeglichen, für Ergebnis 4.
- **Abweichung der Quellen:** Eurostat nennt für Deutschland 1990 höhere Werte (15,1 und 19,0) als für 1991 (14,2 und 17,9), offenbar ein Bruch in der Gebietsdefinition. Deshalb für Deutschland OECD-Werte.
- **PubMed und Europe PMC:** Zerlegungen für Südkorea, Dänemark, Estland, Tschechien, Japan, Irland, Finnland; IMPACT-Modelle; Nordkarelien und Kritik; Gemeindeprogramme; Rauchverbote; MONICA; Stillstand seit 2010; Salz in Finnland; Salzersatz.
- **Im Volltext in Teilen gelesen:** 39983748, 37676425, 29299013, 36310159, 23637964, 32487053, 32906627, 32179670.
- **Nicht frei lesbar über unser Werkzeug:** 16537349, 7053619 (frühe Bewertung von Nordkarelien, ohne Zusammenfassung, deshalb nicht verwendet), 6407602, 20299661, 27035998, 16150890, 23180867, 30826193, 21885105.
- **Nichts gefunden:** eine Zerlegung für Irland nach 2000 in Behandlung und Risiken, eine Aufteilung des koreanischen Rückgangs nach Behandlung und Risiken, eine eigene Methodenkritik der IMPACT-Modelle.
