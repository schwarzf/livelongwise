# Wann im Jahr sterben Menschen, und was davon ist vermeidbar?

Themen-id: `seasonal-mortality`. Eigene Auswertung von Wochendaten aus 13 Ländern plus Literatur. Skript: `seasonal-mortality.py`, Ergebnisse: `seasonal-mortality.csv`. Stand 2026-12-27.

## Kernerkenntnis

In Deutschland starben in den neun Wintern vor der Pandemie im Mittel rund 43.700 Menschen mehr, als nach den übrigen Monaten zu erwarten war, etwa 5 % aller Todesfälle eines Jahres. Der Winter trifft aber nicht dort am härtesten, wo er am kältesten ist: Portugal kam auf 29 % mehr Todesfälle je Woche, Finnland auf 12 %, und das bleibt auch bei gleicher Altersmischung so. Die Grippe erklärt einen Teil, aber wohl nicht den größeren: Selbst in grippearmen Wintern lag der Januar rund 20 % über dem ruhigen Sommerniveau. Ein eigener Weihnachtsgipfel, für die USA oft beschrieben, ist in deutschen Tageszahlen nicht nachweisbar, wohl aber ein kleiner Überschuss von gut 2 % in der ersten Januarwoche. Und der Sommer holt auf: Zwei Hitzewochen im Juni und Juli 2026 brachten Deutschland rund 11.100 Todesfälle über dem Sommerniveau, mehr als jede andere Sommerspitze seit 2010.

## Eigene Auswertung

### Vorher festgelegt

Fragen und Rechenwege standen fest, bevor Ergebnisse angesehen wurden. Einschränkung: Beim Testen der Schnittstelle waren die deutschen Wochenwerte von Dezember 2025 bis Anfang Oktober 2026 kurz sichtbar, also auch die Hitzespitze 2026. Alles, was danach dazukam, heißt unten Z und ist nachträglich.

- **Daten:** Todesfälle je Kalenderwoche und Alter (Eurostat demo_r_mwk_05) für Deutschland, Österreich, Niederlande, Polen, Frankreich, Schweden, Finnland, Norwegen, Dänemark, Italien, Spanien, Portugal, Griechenland, ab 2010 (Italien ab 2011, Frankreich ab 2013, Griechenland ab 2015). Heizgradtage und Kühlgradtage (nrg_chdd_m), Bevölkerung (demo_pjan). Anteil positiver Grippeproben (WHO FluNet) und bestätigte Covid-Todesfälle (WHO), beide über Our World in Data. Todesfälle je Tag in Deutschland 2000 bis 2026 (Destatis, Statistischer Bericht 12613).
- **Zeiträume:** Winter 2010/11 bis 2018/19 als Hauptzeitraum. 2019/20 bis 2021/22 (Pandemie) nur getrennt. 2022/23 bis 2025/26 als Wiederholung.
- **Meldeverzug:** Die letzten acht gelieferten Wochen je Land bleiben draußen. Werte für 2025 und 2026 sind vorläufig.
- **Winterindex (F1):** mittlere Todesfälle je Woche von Dezember bis März gegen August bis November davor und April bis Juli danach. **Ruhige Basis:** Median der Wochen 20 bis 40.
- **Winter-Paradox (F2):** Rangkorrelation von Heizgradtagen und Winterindex über die Länder, p-Wert durch Vertauschen.
- **Grippe (F3):** Regression mit Länderkonstanten, Unsicherheit durch wiederholtes Ziehen ganzer Winter; grippearmes gegen grippestarkes Drittel der Winter je Land.
- **Hitze (F4):** Wochen 22 bis 37 mit mindestens 10 % über der ruhigen Basis.
- **Feiertage (F5):** Abweichung der Tageszahlen vom Wintertrend, der ohne die Tage vom 18.12. bis 8.1. geschätzt wird. Scheinprüfung mit um 28 und 35 Tage verschobenem Datum.

Unsicherheit: Klammern sind 95-%-Intervalle über die Winter. Bei vier Wintern (Griechenland, Zeitraum ab 2022/23) sind sie breit und nur ein Anhalt.

### Ergebnis 1: Winterüberschuss nach Land und Alter (2010/11 bis 2018/19)

| Land | Index gesamt | zusätzliche Tote je Winter | je 100.000 Einwohner | unter 65 | ab 85 |
|---|---|---|---|---|---|
| Portugal | 29,2 % (23,5 bis 34,8) | 9.609 | 92 | 13,1 % | 39,3 % |
| Spanien | 23,0 % (18,6 bis 27,4) | 28.992 | 62 | 10,4 % | 29,7 % |
| Italien | 20,0 % (16,3 bis 23,7) | 39.661 | 66 | 8,3 % | 25,7 % |
| Frankreich (6 Winter) | 17,4 % (12,1 bis 22,7) | 32.470 | 49 | 4,5 % | 27,1 % |
| Griechenland (4 Winter) | 16,1 % (5,9 bis 26,4) | 6.271 | 59 | 6,2 % | 21,1 % |
| Österreich | 16,0 % (11,1 bis 21,0) | 4.035 | 47 | 6,1 % | 21,4 % |
| Schweden | 15,8 % (13,1 bis 18,4) | 4.489 | 46 | 5,8 % | 20,8 % |
| Niederlande | 15,5 % (10,6 bis 20,4) | 7.146 | 42 | 4,8 % | 25,0 % |
| **Deutschland** | **15,2 % (10,7 bis 19,7)** | **43.746** | **54** | **7,3 %** | **20,7 %** |
| Norwegen | 14,4 % (10,8 bis 18,0) | 1.873 | 36 | 4,4 % | 19,7 % |
| Polen | 13,8 % (10,0 bis 17,7) | 17.330 | 46 | 7,4 % | 19,8 % |
| Dänemark | 13,8 % (10,6 bis 17,0) | 2.333 | 41 | 8,7 % | 18,3 % |
| Finnland | 11,8 % (9,6 bis 14,1) | 2.004 | 37 | 3,8 % | 17,4 % |

Der Überschuss steigt in jedem Land mit dem Alter. Nach der Pandemie ist das Bild ähnlich, in Deutschland 15,9 % (12,1 bis 19,8), im Mittel 51.593 zusätzliche Todesfälle je Winter.

Zwischen einzelnen Wintern liegen Welten. In Deutschland waren es 2013/14 rund 21.400 zusätzliche Todesfälle, 2017/18 rund 67.000. Der erste Winter war mild und grippearm, der zweite kälter und grippestark; was davon wie viel ausmacht, zeigt der Vergleich zweier Winter nicht.

Die sterbeärmste Zeit liegt im Hochsommer und Frühherbst: in Deutschland im Mittel Woche 37 (91 % des Jahresmittels), die sterbereichste Woche 9 (116 %). Portugal reicht von 85 bis 126 %.

### Ergebnis 2: Das Winter-Paradox hält der Prüfung stand

Je weniger Heizgradtage, desto höher der Winterindex: Rangkorrelation -0,65 (p = 0,020; 13 Länder, 2015/16 bis 2018/19). Bei gleicher Altersmischung -0,62 (p = 0,027), bei der absoluten Rate je 100.000 -0,77 (p = 0,003). Ohne je ein Land bleibt der Index zwischen -0,79 und -0,55. In den Wintern 2022/23 bis 2025/26 wiederholt sich das Muster schwächer (-0,60; p = 0,032); mit der ruhigen Sommerbasis als Bezug ist es dort nicht mehr gesichert (-0,35; p = 0,25).

Zwei Vorbehalte. Griechenland passt nicht ins Bild: mild, aber nur 16 %. Und die Aussage gilt nur zwischen Ländern. Innerhalb der Länder waren kältere Winter der Tendenz nach tödlicher, gesichert ist das hier nicht (6,4 Prozentpunkte je 1.000 Heizgradtage; -4,2 bis 29,1).

### Ergebnis 3: Der Januar bleibt gefährlich, auch ohne Grippewelle

- Im grippeärmsten Drittel der Winter lagen die Wochen 1 bis 6 im Mittel der 13 Länder 19,6 % (14,7 bis 24,5) über der ruhigen Basis, im grippestärksten 27,1 % (23,3 bis 30,9). Unterschied: 7,5 Punkte (4,0 bis 11,1).
- Die Regression sagt für einen Winter ganz ohne Grippenachweis 11,9 % (9,1 bis 17,2) voraus, gegenüber 17,1 % im Mittel. Rein rechnerisch blieben also rund zwei Drittel.
- Schon im Dezember, meist vor der Grippewelle, lagen die Wochen 49 bis 51 rund 14 bis 15 % über der Basis.
- **Naturversuch 2020/21:** Die Grippe fiel fast aus. In Norwegen, Finnland und Dänemark gab es zugleich vergleichsweise wenige bestätigte Covid-Todesfälle, und der Winter war gemessen an den Heizgradtagen normal kalt (Abweichung unter 1 %). Mit der vorher festgelegten Basis (Sommer davor und danach) sank die Winterlast von 15,8 auf 8,1 %, ohne bestätigte Covid-Todesfälle auf 3,8 %. Das sähe nach einem großen Erfolg der Kontaktregeln aus. Es hängt aber an der Basis: Schreibt man den Sommertrend 2010 bis 2019 fort (Z), sind es 13,8 % statt 15,6 %, ohne bestätigte Covid-Todesfälle 9,3 %. In Finnland blieb dann gar kein Rückgang der Gesamtlast übrig (14,2 gegen 14,2 %). Vermutlich lag das Sommerniveau 2021 selbst hoch. Der Naturversuch taugt deshalb nur als grobe Spanne.

Schwäche: Der Anteil positiver Proben misst die Stärke einer Welle ungenau. 2016/17 war in Deutschland tödlich (21,9 %), hat aber nur einen mittleren Grippe-Index (32). Solche Messfehler lassen die Grippe in der Regression harmloser aussehen, als sie ist.

### Ergebnis 4: Hitze gegen Winter

Auf derselben ruhigen Basis brachte ein Winter in Deutschland (Wochen 49 bis 14) im Mittel rund 53.600 zusätzliche Todesfälle, die Sommerspitzen rund 1.460 je Sommer (2010/11 bis 2018/19). In Griechenland ist der Abstand am kleinsten: 7.426 gegen 748, seit 2022/23 nur noch 5.255 gegen 1.030.

2026 fällt heraus. In den Wochen 26 und 27 (22. Juni bis 5. Juli) starben in Deutschland rund 11.100 Menschen mehr als auf dem Sommerniveau, 31 % darüber. Der Hitzesommer 2018 kam auf rund 7.350 in drei Wochen. Je Woche waren diese Hitzewochen tödlicher als eine mittlere Winterwoche: rund 5.550 gegen rund 3.100 im Winter 2025/26 (55.720 in 18 Wochen). Die Woche 26 lag 36 % über der Basis; die schlimmste Winterwoche des Zeitraums, Woche 10 im Jahr 2018, 63 %.

Unabhängige Gegenprobe: Das RKI schätzt mit einem Temperaturmodell bis Woche 37 rund 16.000 Hitzetote für 2026 (14.400 bis 17.600), Quelle: rki.de, Bericht zur Hitzemortalität, gelesen am 2026-12-27.

Grenze der Methode: Sie erfasst nur ausgeprägte Spitzen, keine mäßig heißen Tage, und unterschätzt Hitze deshalb. Einige Spitzen fallen mit Covid zusammen (Schweden 2020, teils Sommer 2021 und 2022) oder mit Monaten ohne überdurchschnittliche Kühlgradtage.

### Ergebnis 5: Weihnachten und Neujahr

| Fenster, Deutschland, 24 Winter ohne 2020/21 und 2021/22 | Abweichung vom Wintertrend |
|---|---|
| 18. bis 23. Dezember | +1,5 % (-0,2 bis +3,2) |
| 24. bis 26. Dezember | -0,4 % (-2,7 bis +2,1) |
| 27. bis 30. Dezember | +0,5 % (-1,3 bis +2,3) |
| 31. Dezember und 1. Januar | +1,0 % (-1,0 bis +3,0) |
| 2. bis 8. Januar | **+2,4 % (+1,3 bis +3,5)** |

An den Feiertagen selbst ist also kein Überschuss nachweisbar. In der Woche danach schon, und das hält anderen Trendformen stand (+1,8 bis +2,3 %). Die Scheinprüfungen an vier verschobenen Daten zeigen in diesem Fenster nichts (zwischen -0,4 und +0,2 %). Umgerechnet ist es wenig: im Mittel rund 550 Todesfälle vom 24. Dezember bis 8. Januar, mit einem Intervall, das null einschließt (-169 bis 1.268). Ganz einheitlich ist das Bild nicht: 2000/01 bis 2009/10 lagen auch Silvester und Neujahr darüber (+2,2 %; 0,2 bis 4,2) und Weihnachten der Tendenz nach (+2,1 %; -0,6 bis +4,8), seit 2010/11 nicht mehr (-2,0 %; -5,7 bis +1,7 für den 24. bis 26. Dezember). Einen mäßigen Weihnachtseffekt von 1 bis 2 % schließen die Daten nicht aus.

Die Wochendaten aller 13 Länder passen dazu: Weihnachtswoche +0,5 % (-0,7 bis +1,7), Neujahrswoche +2,9 % (+2,0 bis +3,8). In Schweden, wo die große Herzinfarktstudie herkommt, sind es +2,2 % (-1,0 bis +5,5) und +4,6 % (+2,5 bis +6,7).

Ob dahinter verschobene Arztbesuche, Ansteckung bei Familientreffen, Alkohol oder eine Eigenart der Januarkurve stecken, sagen diese Zahlen nicht. Todesursachen je Tag sind nicht enthalten.

### Nachträgliche Schritte (Z)

- **Datenreparatur:** Vier Wochen am Jahreswechsel waren offenkundig falsch zugeordnet oder unvollständig (Niederlande 2025-W01 und 2025-W52, Finnland 2022-W52 mit 209 statt rund 1.386 Todesfällen und 2026-W01). Sie wurden durch den Median der Nachbarwochen ersetzt, F5 lässt diese Winter aus. Vorher zeigte der Mittelwert der Neujahrswoche +2,4 %, danach +2,9 %; der Hauptzeitraum ist nicht betroffen.
- Fortgeschriebener Sommertrend für 2020/21, Hitzewochen 2026 nach Alter, Anteil an allen Todesfällen.
- **Rechenbeispiel, keine Prognose:** Hätte Deutschland einen so niedrigen altersbereinigten Winterindex wie Finnland, wären es rund 9.800 zusätzliche Wintertote weniger, in Portugal rund 5.700. Das zeigt eine Größenordnung, nicht, dass sie erreichbar ist.

## Aussagen

### winterueberschuss-deutschland
- Aussage: In den neun Wintern vor der Pandemie starben in Deutschland je Winter im Mittel rund 43.700 Menschen mehr als nach den übrigen Monaten zu erwarten, 15 % mehr je Woche und rund 5 % aller Todesfälle. Ab 85 waren es 21 %, unter 65 gut 7 %. Für Finnland beschreibt eine Registerstudie dieselbe Zunahme mit dem Alter.
- Einschränkung: Der Index zählt Todesfälle nach Kalender, nicht nach Ursache. Er ist kein Maß für Kältetote.
- Sicherheit: high
- Richtung: harm
- Art: association
- PMID: 38309756 (Registerstudie) ; eigene Auswertung (F1, Z3)
- Zitat 38309756: "The relative risk of winter death increased with age but did not vary by income."
- Gelesen: Zusammenfassung

### winter-paradox
- Aussage: Milde Länder haben in Europa relativ mehr zusätzliche Wintertote als kalte: Portugal 29 %, Finnland 12 % (2010/11 bis 2018/19). Eine Studie zu 1988 bis 1997 fand für Portugal schon 28 %, das Muster ist also mindestens 30 Jahre alt.
- Einschränkung: Ländervergleich mit 13 Punkten. Er beweist nicht, dass schlechte Dämmung die Ursache ist; Wohlstand, Versorgung und Meldewesen unterscheiden sich ebenfalls. In 39 Städten der USA und Frankreichs fand eine andere Arbeit keinen Unterschied zwischen warmen und kalten Städten.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 14573581 (Ländervergleich) ; 26495037 (Zeitreihen) ; eigene Auswertung (F2)
- Zitat 14573581: "Portugal suffers from the highest rates of excess winter mortality (28%, CI=25% to 31%)"
- Zitat 26495037: "excess winter mortality did not depend on seasonal temperature range, and was no lower in warmer vs. colder cities"
- Gelesen: Zusammenfassung

### kaelte-ist-nicht-winter
- Aussage: Wintertote und Kältetote sind zweierlei. In London fielen über 40 % der Kälte zugerechneten Todesfälle außerhalb von Dezember bis März an. Für Deutschland schätzt eine Zeitreihenstudie, dass 3 bis 4 % aller Todesfälle mit Kälte zusammenhängen und knapp 1 % mit Hitze (2000 bis 2023), bei der Kälte mit sinkender Tendenz seit etwa 2015.
- Einschränkung: Modellrechnungen, die stark davon abhängen, wie die Jahreszeit herausgerechnet wird. Eine Gegenarbeit hält viele Kältezahlen genau deshalb für zu hoch.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 26986872 (Zeitreihe London) ; 42163796 (Zeitreihe Deutschland) ; 39181156 (Modell Europa) ; 26495037 (Gegenposition)
- Zitat 26986872: "Over 40% of cold-attributable deaths occurred outside of the December-March period"
- Zitat 42163796: "We estimate that 4-5% of deaths are temperature-associated; typically, 3-4% are linked to cold, and just under 1% to heat."
- Zitat 26495037: "inadequate control for seasonality in analyses of the effects of cold temperatures led to spuriously large assumed cold effects"
- Gelesen: Zusammenfassung

### grippe-ist-nur-ein-teil
- Aussage: Grippestarke Winter sind tödlicher, aber auch im grippeärmsten Drittel lag der Jahresbeginn im Mittel von 13 Ländern rund 20 % über dem Sommerniveau, im stärksten 27 %. Wie stark die Winter schwanken, zeigt das europäische Netz EuroMOMO: 32 bis 120 zusätzliche Todesfälle je 100.000 Personenjahre zwischen 2015/16 und 2017/18.
- Einschränkung: Der Grippe-Index ist ungenau und unterschätzt die Rolle der Grippe eher. Andere Atemwegserreger und Kälte sind nicht getrennt.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 41540002 (Überwachungsdaten) ; eigene Auswertung (F3)
- Zitat 41540002: "ranged from 31.9 (95% CI: 30.0; 33.9) in the 2015/16 season to 120.4 (95% CI: 117.8; 123.0) in the 2017/18 season"
- Gelesen: Volltextteile

### infekt-und-herzinfarkt
- Aussage: In den sieben Tagen nach einem Grippenachweis war die Rate der Klinikaufnahmen wegen Herzinfarkt sechsmal so hoch wie bei denselben Menschen in der übrigen Zeit. Absolut: 20 der 364 Infarkte fielen in diese Woche.
- Einschränkung: Vergleich innerhalb derselben Personen, kein Versuch. Es waren Menschen, die überhaupt getestet wurden, also eher schwer Erkrankte. Auch andere Viren zeigten Zusammenhänge.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 29365305 (selbstkontrollierte Fallserie)
- Zitat 29365305: "The incidence ratio of an admission for acute myocardial infarction during the risk interval as compared with the control interval was 6.05 (95% confidence interval [CI], 3.86 to 9.50)."
- Gelesen: Zusammenfassung

### impfung-nach-herzinfarkt
- Aussage: Nach einem Herzinfarkt senkte die Grippeimpfung in einem Placeboversuch die Todesfälle binnen zwölf Monaten von 4,9 auf 2,9 %, also um etwa 20 je 1.000. Eine Metaanalyse von fünf Versuchen bei Herzkranken kommt auf ein relatives Risiko von 0,58.
- Einschränkung: Der Versuch wurde wegen der Pandemie vorzeitig beendet, das vergrößert Effekte oft. Er trägt einen großen Teil der Metaanalyse. Bei Herzschwäche verfehlte ein größerer Versuch (5.129 Teilnehmende) seine Hauptziele, Lungenentzündungen wurden seltener.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 34459211 (rct) ; 39710016 (meta-analysis) ; 36400089 (rct)
- Zitat 34459211: "Rates of all-cause death were 2.9% and 4.9% (hazard ratio, 0.59 [95% CI, 0.39-0.89]; P=0.010)"
- Zitat 39710016: "all-cause mortality (RR = 0.58, 95% CI 0.40-0.84, high certainty)"
- Zitat 36400089: "The first co-primary outcome occurred in 380 (14·8%) of 2560 participants in the vaccine group and 410 (16·0%) of 2569 participants in the placebo group"
- Gelesen: Zusammenfassung

### impfung-aeltere-allgemein
- Aussage: Für ältere Menschen insgesamt ist belegt, dass die Impfung Grippe seltener macht (6 auf 2,4 % je Saison). Weniger Todesfälle sind durch Versuche nicht belegt, weil die alten Studien dafür zu klein waren. Neuere Großversuche verglichen nur starken mit normalem Impfstoff: weniger Klinikaufnahmen wegen Grippe, Todesfälle 0,61 gegen 0,62 %.
- Einschränkung: Fehlender Beleg ist kein Gegenbeleg. Eine Auswertung an der britischen Altersgrenze von 65 fand keinen Rückgang der Todesfälle, gilt aber nur für Menschen um 65, bei denen der Winterüberschuss klein ist. Die Versuche zum starken Impfstoff bezahlte der Hersteller.
- Sicherheit: moderate
- Richtung: mixed
- Art: causal
- PMID: 29388197 (Cochrane) ; 41115437 (gepoolte rct) ; 32120383 (natürliches Experiment)
- Zitat 29388197: "Older adults receiving the influenza vaccine may experience less influenza over a single season compared with placebo, from 6% to 2.4%"
- Zitat 41115437: "All-cause mortality occurred with similar frequency in both groups (1421 [0·61%] vs 1437 [0·62%]; rVE 1·2%, -6·3 to 8·3; p=0·38)."
- Zitat 32120383: "no evidence indicated that vaccination reduced hospitalizations or mortality among elderly persons"
- Gelesen: Zusammenfassung

### daemmen-staerker-als-heizen
- Aussage: In Neuseeland starben Ältere mit früherer Herz-Kreislauf-Behandlung im Krankenhaus nach einer Dämmung ihres Hauses seltener als ähnliche Menschen in ungedämmten Häusern (Risikoverhältnis 0,67). Eine neue Heizung allein brachte keinen erkennbaren Vorteil. Ein Zufallsversuch mit 1.350 Haushalten zeigt: Dämmung machte Schlafzimmer nur 0,5 °C wärmer, die Bewohner berichteten aber seltener schlechte Gesundheit.
- Einschränkung: Die Sterbedaten stammen nicht aus einem Zufallsversuch, die Heizgruppe war klein, Rauchen und Gewicht fehlten. Bei Menschen mit Lungenleiden war der Vorteil nicht gesichert (0,66 bis 1,05). Im Zufallsversuch wussten die Bewohner von der Dämmung. Neuseelands Häuser sind oft schlecht gedämmt, die Übertragung auf Deutschland ist offen.
- Sicherheit: low
- Richtung: benefit
- Art: association
- PMID: 29138207 (Quasi-Experiment) ; 17324975 (Cluster-rct) ; 33376083 (Quasi-Experiment)
- Zitat 29138207: "had an HR for all-cause mortality of 0.673 (95% CI 0.535 to 0.847) (p<0.001) relative to control group members"
- Zitat 29138207: "There was no evidence of an additional benefit from receiving heating."
- Zitat 17324975: "Insulation was associated with a small increase in bedroom temperatures during the winter (0.5 degrees C)"
- Zitat 33376083: "representing 9.26 (95% confidence interval 9.05 to 9.47) fewer hospital admissions per 1000 in the intervention population"
- Gelesen: Volltextteile (29138207), sonst Zusammenfassung

### blutdruck-im-winter
- Aussage: Der Blutdruck liegt im Sommer im Mittel etwa 5/3 mmHg niedriger als im Winter. In einem Versuch mit 359 älteren Menschen senkte die Anleitung, morgens vor dem Aufstehen das Wohnzimmer zu heizen, den oberen Wert um 4,4 mmHg.
- Einschränkung: Nur Blutdruck gemessen, keine Infarkte oder Todesfälle. Kurzer, offener Versuch in Japan mit einem Zielwert von 24 °C.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 26372318 (rct) ; 32102047 (meta-analysis)
- Zitat 26372318: "significantly decreased SBP and DBP by 4.43/2.33 mmHg (95% confidence interval 0.97-7.88/0.08-4.58 mmHg)"
- Zitat 32102047: "The average BP decline in hot season is at about 5/3 (SBP/DBP) mmHg"
- Gelesen: Zusammenfassung

### weihnachten-herzinfarkt-aber-kein-sterbegipfel
- Aussage: In Schweden gab es an Heiligabend 37 % mehr Herzinfarkte als in den Wochen davor und danach (69 statt 50 am Tag), an Silvester dagegen nicht. Im Gesamtbild der Todesfälle ist das kaum zu sehen: In Deutschland wichen der 24. bis 26. Dezember nicht vom Wintertrend ab, erst der 2. bis 8. Januar lag 2,4 % darüber.
- Einschränkung: Verschiedene Endpunkte: Infarkte sind nur ein Teil aller Todesfälle, ein Anstieg dort kann im Gesamtwert untergehen. In den USA fanden sich Gipfel an Weihnachten und Neujahr bei Menschen, die außerhalb der Klinik oder in der Notaufnahme starben, nicht bei den übrigen. Unsere Daten trennen das nicht.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 30541902 (Registerstudie) ; 20805014 (Totenscheine USA) ; 16283475 (Nordostengland) ; eigene Auswertung (F5)
- Zitat 30541902: "The highest associated risk was observed for Christmas Eve (1.37, 1.29 to 1.46, P<0.001)."
- Zitat 20805014: "In contrast, deaths in non-DOA/ED settings display no holiday spikes."
- Zitat 16283475: "A spike in mortality attributable to increases in cardiac and respiratory deaths was seen on New Year's Day but not on Christmas Day."
- Gelesen: Volltextteile (30541902), sonst Zusammenfassung

## Widersprüche und Gegenbelege

- **Ist es die Kälte?** London sagt ja: Ohne kältebedingte Todesfälle sank der Winterindex von 1,19 auf 1,07 (PMID 26986872). Die Arbeit zu 39 Städten sagt eher nein (PMID 26495037). Unsere Daten entscheiden das nicht. Auch in London hing die Härte eines Winters nicht mit der Zahl der Wintertoten zusammen, wohl aber mit den der Kälte zugerechneten.
- **Impfung des Pflegepersonals:** Cochrane findet in vier Versuchen weniger Todesfälle bei Heimbewohnern (9 auf 6 %), aber kaum einen Unterschied bei Grippe selbst. Die Autoren schreiben, der Rückgang lasse sich so nicht erklären (PMID 40013540). Das ist ein Warnzeichen für Verzerrung, kein Beweis für einen großen Effekt.
- **Heizkostenzuschuss:** Eine britische Zeitreihe schreibt ihm fast die Hälfte des Rückgangs der Wintertoten seit 1999/2000 zu (PMID 25174042). Es gibt keine Vergleichsgruppe, und gleichzeitig änderte sich vieles. Sicherheit: very-low.
- **RSV-Impfung:** Im dänischen Versuch mit 131.276 Menschen ab 60 gab es 3 statt 18 RSV-Klinikaufnahmen (PMID 40888695). Für Todesfälle nennt die Zusammenfassung kein Ergebnis.
- **Schulkinder impfen:** Als Japan Schulkinder gegen Grippe impfte, sanken die Wintertoten, danach stiegen sie wieder (PMID 11259722). Ein reiner Zeitvergleich, seit Jahrzehnten umstritten; Sicherheit: low.
- **Bewegung:** Training senkte die Zahl der Atemwegsinfekte nicht (RR 1,00; 0,77 bis 1,30), wohl aber die Krankheitstage um gut zwei im Beobachtungszeitraum, bei niedriger Sicherheit (PMID 32246780). Zu Wintertoten gibt es keine Versuche.
- **Hitze gegen Kälte:** Europaweit rechnet ein Modell mit 8,3 Kältetoten je Hitzetoten (PMID 39181156). Bei uns liegt das Verhältnis Winter zu Sommerspitzen höher, weil unser Maß mäßige Hitze nicht erfasst und der Winter mehr ist als Kälte. Beide Verhältnisse nicht vermischen.

## Was man daraus machen kann

1. **Grippeimpfung im Herbst, besonders bei Herzkrankheit.** Nach einem Infarkt durch Versuche belegt, für alle Älteren ist weniger Grippe belegt, weniger Tod nicht. Impfstoff und Zeitpunkt mit der Praxis klären.
2. **Morgens zuerst das Zimmer wärmen, dann aufstehen.** Belegt für den Blutdruck, übertragen auf Infarkte und Todesfälle.
3. **Dichtmachen vor nachheizen.** Zugluft stoppen, Rollläden nachts zu, Dämmung ansprechen. Für Dämmung gibt es quasi-experimentelle Belege; für Zugluftstopper und Rollläden ist es übertragen.
4. **Beschwerden nicht über die Feiertage tragen.** Verzögerte Hilfe ist eine mögliche, nicht bewiesene Erklärung für Feiertagsgipfel. Der Rat ist unabhängig davon richtig.
5. **Mit Infekt nicht zum Familienbesuch bei sehr Alten.** Übertragen: Infekte gehen Herzinfarkten oft voraus; ein Versuch zu dieser Verhaltensregel fehlt.
6. **Den Sommer genauso ernst nehmen.** Hitzeplan für Angehörige ab 75, bevor die Hitze kommt. Übertragen aus den Sterbezahlen.

## Warnhinweise

- Brustschmerz, Atemnot, halbseitige Schwäche oder Verwirrtheit: 112, auch an Heiligabend.
- Blutdruckmittel nicht selbst nach Jahreszeit ändern. Wer im Winter höhere oder im Sommer sehr niedrige Werte misst, bespricht das in der Praxis.
- Nie mit Grill, Gasherd oder Heizpilz im Raum heizen: Gefahr einer Kohlenmonoxidvergiftung.
- Menschen mit Demenz und in Heimen hatten in Finnland ein etwas höheres relatives Winterrisiko (PMID 38309756). Wärme und Infektschutz dort mitdenken.

## Thesen-Kandidat

**These:** Auch ohne jede Grippe bliebe in Europa mehr als die Hälfte der zusätzlichen Wintertoten. Wer nur impft, löst weniger als die Hälfte des Problems.

- Zuversicht: 60 %. Der zweite Satz kann als „Impfen lohnt nicht“ missverstanden werden, so nicht veröffentlichen.
- Stärkstes Pro: Zwei Wege führen in dieselbe Gegend. Die Regression lässt ohne Grippe 11,9 von 17,1 % übrig (Intervall 9,1 bis 17,2), der Naturversuch 2020/21 mit fortgeschriebenem Sommertrend 9,3 von 15,6 %, und schon der Dezember liegt vor der Grippewelle hoch.
- Stärkstes Contra: Der Grippe-Index misst ungenau und unterschätzt die Grippe. Mit der vorher festgelegten Basis blieben 2020/21 nur 3,8 von 15,8 %. Der günstigere Rechenweg wurde nachträglich gewählt.
- Widerlegt wäre sie, wenn ein besseres Grippemaß (Anteil positiver Proben mal Arztbesuche wegen Atemwegsinfekten) den Rest unter die Hälfte drückt, oder wenn ein künftiger Winter fast ohne Grippe und Covid eine Winterlast unter 7 % zeigt.

## Offene Fragen und laufende Studien

- Senkt Dämmung Todesfälle? Ein Zufallsversuch mit diesem Endpunkt ist uns nicht bekannt; die Fallzahl dafür wäre sehr groß.
- Warum hat Griechenland trotz milder Winter einen mittleren Index? Mit vier Vorpandemie-Wintern ist das offen.
- Warum lag die Sterblichkeit in der Neujahrswoche in Schweden, Norwegen, Portugal und Italien klar über dem Trend? Tagesdaten nach Todesursache könnten es zeigen.
- War der starke relative Anstieg bei unter 65-Jährigen in der Hitze 2026 (+42 % über der Basis, rund 1.900 Todesfälle) echt? Das RKI schätzt für diese Gruppe über den ganzen Sommer rund 1.510. Die Daten sind vorläufig.
- Laufende Studien wurden nicht systematisch im Register gesucht.

## Stoff für den Artikel

- **(a) Leitfrage:** Warum sterben im milden Portugal im Winter relativ mehr Menschen als im eisigen Finnland, und was heißt das für die eigene Wohnung?
- **(b) Einstieg:** Portugal 29 %, Deutschland 15 %, Finnland 12 %. Der Winter ist dort am gefährlichsten, wo man ihn am wenigsten erwartet.
- **(c) Drei Irrtümer:**
  1. „Kalte Länder haben die meisten Wintertoten.“ Umgekehrt, zumindest im Verhältnis und in diesen 13 Ländern.
  2. „An Weihnachten sterben besonders viele.“ In Schweden mehr Herzinfarkte, ja. In deutschen Sterbezahlen kein Gipfel an den Feiertagen, sondern ein kleiner in der Woche nach Neujahr.
  3. „Wintertote sind Grippetote.“ Auch grippearme Winter liegen am Jahresbeginn rund 20 % über dem Sommerniveau.
- **(d) Grafik:** Jahreskurven der Todesfälle je Kalenderwoche für Portugal, Deutschland und Finnland, Jahresmittel = 100 (CSV, Teil `Verlauf`; Quelle: Eurostat demo_r_mwk_05, eigene Berechnung). Dazu als Punkt die Woche 26 des Jahres 2026 in Deutschland, deutlich als anderes Jahr gekennzeichnet.
- **(e) Interaktiv:** „Welche Woche ist die ruhigste?“ Leser schätzen für ein Land die sterbeärmste und sterbereichste Woche, dann erscheint die echte Kurve. Umschalter zwischen Land und „alle / ab 85“. Keine persönlichen Angaben nötig.
- **(f) Darf der Artikel nicht behaupten:** dass 43.700 Todesfälle durch Kälte entstehen oder vermeidbar sind; dass Dämmen nachweislich Leben rettet; dass die Grippeimpfung bei Älteren nicht wirke; dass Kontaktregeln die Wintertoten halbiert hätten; dass Feiertage Todesfälle verursachen; dass Hitze harmloser sei als Winter, denn je Woche war Juni 2026 tödlicher als eine mittlere Winterwoche.

## Suchprotokoll

Datum 2026-12-27. PubMed über lit.py: excess winter mortality Europe; excess winter deaths index misleading; winter mortality seasonality influenza temperature contribution; Christmas New Year holiday mortality; SWEDEHEART Christmas; Mortality spike New Year; high-dose influenza vaccine randomized mortality; influenza vaccination after myocardial infarction randomized; influenza vaccine heart failure randomized; vaccines for preventing influenza in the elderly; regression discontinuity influenza elderly; influenza vaccinating health care workers nursing home; Howden-Chapman insulating houses; home insulation mortality cohort New Zealand; Fyfe home insulation; housing improvements Cochrane; winter fuel payment mortality; indoor temperature blood pressure; blood pressure seasonal variation; exercise acute respiratory infections; RSV vaccine older adults randomized; heat mortality Germany 2026. Europe PMC: drei Suchen zu Heizkosten, Dämmung und 2020/21, ohne neuen Treffer. RKI: ein Websuchlauf, Bericht zur Hitzemortalität direkt gelesen.

Volltextteile gelesen: PMID 29138207, 30541902, 41540002. Für PMID 42163796 war kein Volltext abrufbar.

Nicht verwendet: PMID 36934727 (Bedenkenhinweis, in der Wissenskarte als Falle geführt), Ersatz ist 39181156. Lücken: Arbeiten von Ökonomen zu Heizpreisen und Wintertoten stehen nicht in PubMed und wurden nicht geprüft; ein Grippemaß aus Arztbesuchen liegt für die 13 Länder nicht einheitlich vor; Kühlgradtage für 2026 fehlen bei Eurostat noch.
