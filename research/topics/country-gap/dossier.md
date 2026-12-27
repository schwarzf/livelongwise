# Warum Deutschland trotz hoher Gesundheitsausgaben kürzer lebt, und warum die USA noch weiter zurückliegen

## Kernerkenntnis
Der Rückstand auf Westeuropa ist alt, und er hat sich seit 2000 etwa verdoppelt: von gut 0,7 Jahren auf rund 1,4 Jahre im Jahr 2019 (PMID 38637470). Seitdem ist er nach amtlichen Zahlen weiter gewachsen, nach Einwohnern gewichtet auf rund 2,0 Jahre im Jahr 2023 (Eurostat, eigene Rechnung). Die ungewichtete Auswertung weiter unten (0,25 und 1,24 Jahre) zählt Irland so viel wie Frankreich und unterschätzt den Abstand. Für den Artikel Eurostat-Werte nehmen. Zwei Länder, zwei Muster: Gegenüber Spanien, der Schweiz, Italien, Frankreich und Japan entsteht der deutsche Abstand überwiegend ab 65 (gegenüber italienischen Männern nur zur Hälfte); gegenüber Deutschland verlieren die USA ihre Jahre fast vollständig vor 65. Rechnerisch steckt hinter dem deutschen Rückstand vor allem die Herz-Kreislauf-Sterblichkeit. Überraschend ist, was ihn nicht einfach erklärt: Bei Bluthochdruck war Deutschland im jüngsten Vergleich (Daten bis höchstens 2017) unter den Besten, Spanien, Italien und Japan unter den Schlechtesten, und trotzdem leben die Menschen dort länger. Warum genau in Deutschland mehr Menschen an Herz und Kreislauf sterben, ist ungeklärt, und ein Teil des Unterschieds kann an der Art liegen, wie Todesursachen eingetragen werden.

## Teil A: Eigene Auswertung offener Daten
Skript und Tabelle: [analysis/](analysis/). Daten über Our World in Data, Abruf 2026-12-26. Rohquellen: UN World Population Prospects 2024 (Lebenserwartung), WHO Mortality Database und WHO Global Health Estimates (Sterberaten), WHO Global Health Observatory (Tabak, Adipositas, Alkohol), OECD (Ausgaben). „Westeuropa" meint hier das ungewichtete Mittel von 15 Ländern ohne Deutschland.

**Grundregel für alles Folgende:** Verglichen werden Länder, nicht Menschen. Zusammenhänge zwischen Ländern sind keine Ursachen. Mit 23 Ländern, vielen Merkmalen und 15 Kennzahlen entstehen leicht Zufallstreffer.

### A1. Abstand zu Deutschland bei der Lebenserwartung ab Geburt, in Jahren (plus = dort höher)
| Land | 1990 | 2000 | 2005 | 2010 | 2019 | 2023 |
|---|---|---|---|---|---|---|
| Deutschland, Niveau | 75,34 | 78,06 | 79,25 | 80,08 | 81,19 | 81,38 |
| Spanien | +1,66 | +1,36 | +1,07 | +1,92 | +2,29 | +2,29 |
| Schweiz | +2,04 | +1,78 | +1,98 | +2,21 | +2,59 | +2,58 |
| Italien | +1,65 | +1,55 | +1,77 | +2,05 | +2,15 | +2,34 |
| Frankreich | +1,49 | +0,99 | +1,08 | +1,32 | +1,54 | +1,95 |
| Japan | +3,65 | +3,12 | +2,75 | +2,83 | +3,23 | +3,33 |
| USA | +0,03 | −1,25 | −1,73 | −1,41 | −2,27 | −2,07 |
| Mittel 15 westeurop. Länder | +0,87 | +0,25 | +0,41 | +0,76 | +1,18 | +1,24 |
| Rang Deutschlands unter 16 | 12 | 10 | 10 | 13 | 16 | 15 |

Gewinn von 2000 bis 2019: Deutschland 3,1 Jahre, Mittel der 15 Länder 4,1 Jahre, USA 2,1 Jahre.

### A2. Nach Geschlecht und mit 65
| 2023 | Männer ab Geburt | Männer mit 65 | Frauen ab Geburt | Frauen mit 65 |
|---|---|---|---|---|
| Deutschland, Niveau | 79,02 | 18,18 | 83,76 | 21,33 |
| Spanien | +1,94 | +1,30 | +2,56 | +2,07 |
| Schweiz | +2,99 | +1,87 | +2,08 | +1,49 |
| Italien | +2,55 | +1,49 | +1,99 | +1,42 |
| Frankreich | +1,41 | +1,82 | +2,33 | +2,44 |
| Japan | +2,67 | +1,80 | +3,99 | +3,52 |
| USA | −2,15 | **+0,50** | −1,91 | −0,11 |

Mit 65 lag Deutschland 2023 (beide Geschlechter) auf Platz 16 von 16. Ein 65-jähriger Mann in den USA hatte dagegen statistisch sogar etwas mehr Jahre vor sich als einer in Deutschland.

### A3. Wo der Abstand entsteht (Zerlegung nach Arriaga in „vor 65" und „ab 65", 2019, also vor der Pandemie)
| Vergleich | Männer: gesamt = vor 65 + ab 65 | Frauen: gesamt = vor 65 + ab 65 |
|---|---|---|
| Spanien minus Deutschland | 1,91 = 0,77 + 1,14 | 2,60 = 0,67 + 1,93 |
| Schweiz minus Deutschland | 3,07 = 1,36 + 1,71 | 2,02 = 0,70 + 1,32 |
| Italien minus Deutschland | 2,32 = 1,14 + 1,17 | 1,86 = 0,67 + 1,19 |
| Frankreich minus Deutschland | 0,92 = −0,34 + 1,27 | 2,03 = 0,04 + 1,99 |
| Japan minus Deutschland | 2,54 = 1,04 + 1,49 | 3,89 = 0,76 + 3,13 |
| USA minus Deutschland | −2,37 = −2,58 + 0,21 | −2,07 = −1,76 − 0,31 |

Dieser Befund braucht keine Todesursachen und ist deshalb unempfindlich gegen Unterschiede beim Ausfüllen von Totenscheinen. Von 100 Jungen erreichen nach der Sterblichkeit von 2019 rund 86 in Deutschland, 91 in der Schweiz und 80 in den USA das Alter 65.

### A4. Gegenüberstellung mit Risiken und Ausgaben
| Kennzahl | D | ESP | CHE | ITA | FRA | JPN | USA | Median reicher Länder |
|---|---|---|---|---|---|---|---|---|
| Tabak, % ab 15 Jahren, 2000 | 34,9 | 34,7 | 30,4 | 25,9 | 34,5 | 33,4 | 38,6 | 34,8 |
| Tabak, % ab 15 Jahren, 2020 | 23,7 | 28,5 | 24,1 | 23,0 | 33,8 | 19,5 | 18,3 | 22,4 |
| Alkohol, Liter rein/Kopf, 2019 | 12,2 | 10,9 | 10,4 | 8,0 | 11,3 | 6,7 | 9,6 | 9,9 |
| Adipositas, %, 2019 | 20,6 | 17,4 | 10,7 | 14,9 | 12,0 | 4,9 | 39,6 | 18,6 |
| Ausgaben/Kopf, KKP-Dollar von 2020, 2019 | 6.987 | 3.819 | 7.481 | 3.932 | 5.755 | 4.826 | 11.067 | 5.458 |
| Herz-Kreislauf-Tod je 100.000, altersstand., 1990 | 296 | 213 | 212 | 224 | 153 | 168 | 245 | 245 |
| dasselbe, 2019 | 119 | 78 | 76 | 90 | 63 | 67 | 126 | 80 |
| Drogentod je 100.000, 2019 | 2,0 | 1,8 | 2,7 | 0,9 | 2,0 | 0,2 | 20,2 | 2,0 |
| Tötungen je 100.000, 2019 | 0,9 | 0,6 | 0,5 | 0,7 | 1,0 | 0,2 | 5,7 | 1,0 |
| Verkehrstod je 100.000, 2019 | 3,9 | 4,0 | 2,2 | 5,5 | 5,2 | 3,2 | 12,1 | 4,2 |

Auffällig: Beim Alkohol steht Deutschland auf Platz 1 von 23, beim Tabak heute nahe der Mitte und unter Spanien und Frankreich. Die Herz-Kreislauf-Sterberate fiel von 1990 bis 2019 um 60 %, in Spanien und der Schweiz um 64 %, in Dänemark um 71 %, in den USA um 49 %. Deutschland ist also nicht stehen geblieben, sondern von einem hohen Ausgangspunkt etwa gleich schnell gefallen. Relativ zu Spanien stieg das Verhältnis von 1,39 auf 1,53. In den USA betrug der Rückgang von 2010 bis 2019 nur noch 9 % (Deutschland 22 %).

### A5. Korrelationen über reiche Länder mit der Lebenserwartung 2019
| Kennzahl | mit USA (n=23) | ohne USA (n=22) |
|---|---|---|
| Ausgaben pro Kopf | r = −0,47 [−0,82; +0,29] | r = −0,05 [−0,52; +0,40] |
| Tabak 2020 | +0,05 [−0,32; +0,34] | −0,05 [−0,42; +0,33] |
| Alkohol 2019 | −0,27 [−0,59; +0,06] | −0,34 [−0,68; +0,04] |
| Adipositas 2019 | −0,69 [−0,88; −0,24] | −0,54 [−0,80; −0,10] |
| Herz-Kreislauf-Sterberate 2019 (WHO-Schätzung) | −0,69 [−0,83; −0,46] | −0,62 [−0,80; −0,38] |

Was man daran lernt:
- **Mehr Geld, kürzeres Leben? Nein.** Der negative Zusammenhang stammt allein von den USA. Ohne sie ist er null. Unter reichen Ländern sagt die Ausgabenhöhe über die Lebenserwartung praktisch nichts, in keine Richtung. Das heißt nicht, dass Versorgung nutzlos ist: Ohne Ausgaben gäbe es andere Ergebnisse, und Kranke verursachen selbst Kosten.
- **Rauchen sieht harmlos aus und ist es nicht.** Heutige Raucherquoten spiegeln nicht die Toten von heute, weil Schäden erst etwa 30 bis 40 Jahre später voll sichtbar werden. Rechnet man über Lungenkrebs zurück, trug Rauchen in 30 europäischen Ländern durchgehend mehr als 20 % zu den Unterschieden der Lebenserwartung bei (PMID 31943074: "the contribution of smoking to country differences in e0 was higher than 20% throughout the period"). Das ist das Paradebeispiel dafür, warum Länderkorrelationen täuschen.
- **Adipositas ist nicht stabil:** Ohne USA, Japan und Südkorea schrumpft der Zusammenhang auf r = −0,31 [−0,67; +0,15]. Er hängt also stark an wenigen Ländern.
- **Herz-Kreislauf ist teils eingebaut:** Diese Todesfälle sind selbst Teil der Lebenserwartung. Gegenprobe Dänemark: Herz-Kreislauf-Rate 77 statt 119, Lebenserwartung 2019 trotzdem nur 0,24 Jahre höher als in Deutschland, bei Frauen sogar 0,12 niedriger.

### Grenzen von Teil A
- UN-Schätzungen weichen leicht von der Human Mortality Database ab: Für Spanien nennt die Fachliteratur 2019 einen Abstand von 2,1 (Männer) und 3 Jahren (Frauen), hier 1,9 und 2,6. Richtung und Muster stimmen überein.
- Tabak, Adipositas und Alkohol sind WHO-Modellschätzungen, keine gleichartigen Messungen. „Tabak" umfasst alle Tabakarten.
- Das Überleben bis 65 stammt aus der Weltbank-Kopie derselben UN-Daten; die Zerlegung teilt nur in zwei Altersgruppen.
- Rohe, nicht altersstandardisierte Raten bei Drogen, Tötungen und Verkehr.
- **Vermeidbare Todesfälle (nachgetragen am 2026-12-27, amtliche EU-Daten):** Deutschland liegt schlechter als seine Nachbarn und bei der Vorbeugung sogar schlechter als der EU-Durchschnitt. Je 100.000 Menschen unter 75, altersstandardisiert, 2023:

  | | durch Vorbeugung vermeidbar | durch Behandlung vermeidbar |
  |---|---|---|
  | Deutschland | 157 | 83 |
  | EU (27) | 151 | 87 |
  | Frankreich | 127 | 59 |
  | Spanien | 110 | 60 |
  | Schweden | 106 | 58 |
  | Schweiz | 100 | 43 |
  | Italien | 98 | 62 |

  2019 lag Deutschland bei der Vorbeugung mit 150 noch unter dem EU-Wert von 154, 2023 mit 157 darüber (EU 151). Etwa drei Viertel des deutschen Anstiegs sind COVID-19 (5,4 von 7,4 Punkten). Rechnet man es heraus, blieb Deutschland fast stehen, während die EU besser wurde. Gegenüber Spanien entfallen von 47 zusätzlichen vermeidbaren Todesfällen 12 auf Alkohol (15,3 gegen 3,2), 11 auf die Lungenkrankheit COPD (17,3 gegen 6,6) und 7 auf koronare Herzkrankheit (17,2 gegen 10,0). Bei Lungenkrebs ist der Abstand aber klein (31,3 gegen 29,8), bei Männern sogar umgekehrt (38,8 gegen 44,1), nur bei Frauen liegt Deutschland höher (24,5 gegen 16,9). Rauchen erklärt den Unterschied zu Spanien deshalb wohl nur bei Frauen zum Teil, und Unterschiede beim Ausfüllen der Totenscheine sind möglich.
  Grenzen: Einzelne Ursachen hängen davon ab, wie Totenscheine ausgefüllt und verschlüsselt werden, besonders bei Alkohol. Krankheiten wie die koronare Herzkrankheit zählen je zur Hälfte in beide Spalten. „Vermeidbar“ gilt für Gruppen, nicht für einzelne Menschen. Quelle: Eurostat, Datensatz [hlth_cd_apr](https://ec.europa.eu/eurostat/databrowser/view/hlth_cd_apr/default/table), Stand 2026-03-17, Auszug in [avoidable-mortality.csv](analysis/avoidable-mortality.csv).

## Aussagen

### abstand-waechst-seit-2000
- Aussage: Der Rückstand Deutschlands auf Westeuropa hat sich seit 2000 fast verdoppelt, von 0,73 auf 1,43 Jahre bei Männern und von 0,74 auf 1,34 Jahre bei Frauen (2019).
- Einschränkung: Beschreibt eine Entwicklung, keine Ursache. Eigene Auswertung mit UN-Daten zeigt dieselbe Richtung mit etwas anderen Werten.
- Sicherheit: high
- Richtung: harm
- Art: association
- PMID: 38637470 (Bevölkerungsdaten, Human Mortality Database)
- Zitat 38637470: "In 2000, Germany was 0.73 years behind for men and 0.74 years behind for women. By 2019, these figures had risen to 1.43 and 1.34 years, respectively."
- Gelesen: Volltextteile

### rueckstand-entsteht-spaet
- Aussage: Deutschlands Rückstand auf die Spitzenländer entsteht bei Männern vor allem ab 50, bei Frauen ab 65, und wird rechnerisch vor allem Herz-Kreislauf-Todesfällen zugeordnet. Im Alter von 50 bis 64 war deren Rate etwa doppelt so hoch wie in den Spitzenländern.
- Einschränkung: Ursachendaten nur bis 2016. Eine Zerlegung nach Todesursachen zeigt, wo Jahre verloren gehen, nicht warum. Die Autoren betonen, ihre Daten erlauben keine Kausalaussagen.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 37185793 (Zerlegungsanalyse, 7 Länder)
- Zitat 37185793: "with German males and females experiencing mortality that was twice as high that of their counterparts in the leading group of countries, excluding the US and the UK"
- Gelesen: Volltextteile

### todesursachen-unscharf
- Aussage: Wie viel davon „echte" Herztote sind, ist umstritten. In sechs reichen Ländern, darunter Deutschland, waren im Schnitt 18 % der Todesursachen unbrauchbar kodiert; Kritiker fanden 2018 in Westeuropa kaum einen Zusammenhang zwischen Herz-Kreislauf-Sterberate und Lebenserwartung.
- Einschränkung: Kodierfehler können die Aufteilung nach Ursachen verschieben, nicht aber die Gesamtsterblichkeit. Der Rückstand selbst ist echt.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 31932856 (Datenqualitätsstudie) ; 38195956 (Leserbrief mit Regressionsrechnung)
- Zitat 31932856: "The average proportion of unusable COD was 18% across the six countries, ranging from 14% in Australia and Canada to 25% in Japan."
- Zitat 38195956: "For 2018, the adjusted R² was -0.04 for women and 0.23 for men (Fig. 1)."
- Gelesen: Zusammenfassung (31932856), Volltextteile (38195956)

### blutdruck-paradox
- Aussage: Bei Bluthochdruck gehörte Deutschland zu den vier besten von 12 reichen Ländern: In Deutschland und Kanada war er bei 50 bis 58 % der betroffenen Frauen und 48 bis 69 % der Männer gut eingestellt, in Spanien, Italien, Japan, Irland und Finnland nur bei 26 bis 31 % und 17 bis 26 %. Trotzdem leben Menschen in Spanien, Italien und Japan länger.
- Einschränkung: Erhebungen von 1976 bis 2017, neuere fehlen; das Jahr der jüngsten deutschen Erhebung wurde nicht geprüft. Heutige Tote können hohen Blutdruck früherer Jahrzehnte widerspiegeln. Sagt nichts gegen Blutdruckbehandlung, die in RCTs wirkt.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 31327564 (gepoolte Analyse von 123 Gesundheitssurveys)
- Zitat 31327564: "In their most recent surveys, Canada, Germany, South Korea, and the USA had the highest rates of awareness, treatment, and control, whereas Finland, Ireland, Japan, and Spain had the lowest."
- Gelesen: Volltextteile

### ost-west-und-rauchen
- Aussage: Der alte Ost-West-Gegensatz erklärt den heutigen Rückstand kaum noch: 2019 lagen ostdeutsche Männer 1,2 Jahre hinter westdeutschen, ostdeutsche Frauen 0,1 Jahre vorn. Rauchen erklärt rechnerisch etwa die Hälfte des Vorsprungs Süddeutschlands gegenüber den übrigen Regionen, im Osten bei Männern nur etwa ein Viertel. Der Anteil rauchbedingter Herz-Kreislauf-Todesfälle sank bei Männern von 29,3 % (1992) auf 18,8 % (2021), stieg bei Frauen aber von 8,6 auf 10,6 %.
- Einschränkung: Modellrechnungen, die teils aus Lungenkrebs auf andere Raucherschäden schließen. Ohne rauchbedingte Todesfälle stünden Frauen im Osten schlechter da als im Süden.
- Sicherheit: moderate
- Richtung: mixed
- Art: association
- PMID: 37185793 (Bevölkerungsdaten) ; 36180117 (Bevölkerungsdaten 1980-2019) ; 39761513 (Modellrechnung 1992-2021)
- Zitat 37185793: "the life expectancy disadvantage against the western part has been substantially reduced for males (1.2 years in 2019), whereas eastern German females even gained a slight advantage (0.1 years) against their western counterparts"
- Zitat 36180117: "Among women, eliminating smoking-attributable deaths would put the East in a more disadvantageous position compared with the South as well as the other macro-regions."
- Zitat 36180117: "The hypothetical removal of smoking-attributable deaths would eliminate roughly half of the contemporary advantage in life expectancy of the vanguard region South over the other macro-regions, apart from the East."
- Zitat 39761513: "a substantial decline in men (from 29.3% to 18.8%) and a slight increase in women (from 8.6% to 10.6%)"
- Gelesen: Volltextteile

### soziale-kluft-im-land
- Aussage: Die Kluft innerhalb Deutschlands ist bei Männern größer als der Abstand zu Spanien, bei Frauen je nach Messweise: 2020 bis 2022 lebten Männer in den am stärksten benachteiligten Gebieten 7,2 Jahre kürzer als in den am wenigsten benachteiligten, Frauen 4,3 Jahre. 2003 bis 2005 waren es 5,7 und 2,6 Jahre. Arbeitslosigkeit und Sozialleistungsbezug hingen enger damit zusammen als Durchschnittseinkommen oder Ärztedichte.
- Einschränkung: Kreisdaten, keine Personendaten: kein Beleg, dass ein Umzug das Leben verlängert. Geschätzte Extreme einer Regressionsgeraden über Kreise. Vergleicht man Fünftel, fällt die Kluft deutlich kleiner aus (2021: 3,5 und 2,2 Jahre). Pandemiejahre enthalten.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 40161013 (ökologisch) ; 38702094 (ökologisch, mit Erratum von 2025) ; 33087229 (402 Kreise, ökologisch)
- Zitat 40161013: "In the period 2020 - 2022, life expectancy in the most deprived areas was 4.3 years (females) and 7.2 years (males) lower than in the least deprived areas."
- Zitat 38702094: "the gap increased more rapidly to 2·2 years in females and 3·5 years in males in 2021"
- Zitat 33087229: "average income, population density, and number of physicians per 100 000 inhabitants are not strongly correlated with life expectancy at district level"
- Gelesen: Zusammenfassung

### usa-verletzungen-und-herz
- Aussage: 2018 lebten US-Männer 3,60 und US-Frauen 3,48 Jahre kürzer als der Schnitt anderer reicher Länder. Bei Männern entfielen im Schnitt 18 % des Rückstands auf Überdosen, 15 % auf Schusswaffen, 10 % auf Verkehrsunfälle und 32 % auf Kreislaufkrankheiten.
- Einschränkung: Ursachenanteile beruhen auf Daten von 2016, vor dem späteren Höchststand der Drogentoten. Bei Frauen sind Kreislauf (28 %) und Atemwege (12 %) wichtiger als Verletzungen.
- Sicherheit: high
- Richtung: harm
- Art: association
- PMID: 35188201 (Zerlegungsanalyse, 18 Länder)
- Zitat 35188201: "In 2018, life expectancy for American men and women was 5.18 and 5.82 years lower than the world leaders and 3.60 and 3.48 years lower than the average of the comparison countries."
- Zitat 35188201: "On average, they account for 18%, 15%, and 10% of American men’s life expectancy shortfall, respectively."
- Gelesen: Volltextteile

### usa-stillstand-durch-herz
- Aussage: Dass die US-Lebenserwartung nach 2010 stehen blieb, lag rechnerisch mehr am gebremsten Rückgang der Herz-Kreislauf-Todesfälle (1,14 Jahre) als an Drogentoten (0,1 Jahre bei Frauen, 0,4 bei Männern).
- Einschränkung: Gilt für 2010 bis 2017 und Lebenserwartung mit 25. Die Drogentoten stiegen danach weiter. Stillstand (Trend) und Rückstand (Niveau) sind zwei verschiedene Fragen.
- Sicherheit: moderate
- Richtung: harm
- Art: association
- PMID: 32179670 (demografische Szenarioanalyse) ; 39449565 (US-Bundesstaaten und Landkreise)
- Zitat 32179670: "The CVD stagnation held back the increase of US life expectancy at age 25 y by 1.14 y in women and men, between 2010 and 2017. Rising drug-related deaths had a much smaller effect: 0.1 y in women and 0.4 y in men."
- Zitat 39449565: "all income deciles, even in the wealthiest counties, experienced stagnating declines in CVD mortality"
- Gelesen: Zusammenfassung

### persoenlicher-hebel
- Aussage: Einzelne Veränderungen liegen in derselben Größenordnung wie der Abstand zwischen Ländern. Wer zwischen 55 und 60 mit dem Rauchen aufhörte, lebte nach einer Modellschätzung gut zwei Jahre länger als Menschen, die alle fünf klassischen Risiken behielten. Das ist ein Zusammenhang, kein Versprechen. (Null gegen alle fünf Risiken: 14,5 Jahre bei Frauen, 11,8 bei Männern. Das ist Extrem gegen Extrem und nicht mit einem Länderdurchschnitt vergleichbar.)
- Einschränkung: Beobachtung. Die Autoren warnen ausdrücklich vor kausaler Deutung. Der Vergleich „keiner gegen alle fünf" ist ein Extrem, das nur wenige betrifft.
- Sicherheit: moderate
- Richtung: benefit
- Art: association
- PMID: 40162648 (133 Kohorten, 2.078.948 Personen) ; 24708705 (deutsche Kohorte)
- Zitat 40162648: "the estimated number of additional life-years free of death was 14.5 (95% CI, 9.1 to 15.3) for women and 11.8 (95% CI, 10.1 to 13.6) for men"
- Zitat 40162648: "The estimated quantities should be interpreted as observational, without implying causality."
- Zitat 24708705: "9.4 [95% confidence interval: 8.3, 10.6] years for male and 7.3 [6.0, 8.9] years for female heavy smokers"
- Gelesen: Volltextteile (40162648), Zusammenfassung (24708705)

### politik-kann-wirken
- Aussage: Einige bevölkerungsweite Maßnahmen haben messbare Effekte. Der Mindestpreis für Alkohol in Schottland ging mit 13,4 % weniger rein alkoholbedingten Todesfällen einher (95-%-Intervall 8,3 bis 18,4 %), verglichen mit England. Nach Rauchverboten wurden weniger akute Herzfälle ins Krankenhaus eingeliefert.
- Einschränkung: Keine RCTs, sondern Vorher-nachher-Vergleiche, teils mit Kontrollregion. Betrifft nur rein alkoholbedingte Todesfälle. Dass Rauchverbote die Raucherquote senken, ist nicht einheitlich belegt.
- Sicherheit: moderate
- Richtung: benefit
- Art: causal
- PMID: 36963415 (kontrollierte unterbrochene Zeitreihe) ; 26842828 (Cochrane-Review, 77 Studien)
- Zitat 36963415: "MUP in Scotland was associated with a significant 13·4% reduction (95% CI -18·4 to -8·3; p=0·0004) in deaths wholly attributable to alcohol consumption."
- Zitat 26842828: "The clearest evidence is observed in reduced admissions for acute coronary syndrome."
- Gelesen: Zusammenfassung

## Widersprüche und Gegenbelege
- **„Schwache Vorbeugung" ist plausibel, aber nicht bewiesen.** Jasilionis und Kollegen vermuten Schwächen bei Früherkennung und Vorbeugung (PMID 37185793), nennen ihre Datenlage dazu selbst lückenhaft und schreiben: "we tentatively conclude that there is no reliable evidence that traditional CVD factors such as smoking or overweight make a major contribution to the excess CVD mortality in Germany". Die guten deutschen Blutdruckwerte (PMID 31327564) sprechen gegen eine einfache Version dieser These.
- **Mehr allgemeine Check-ups sind keine naheliegende Lösung.** In 11 RCTs mit 233.298 Menschen änderten sie die Gesamtsterblichkeit nicht (PMID 30699470: "Health checks have little or no effect on total mortality (risk ratio (RR) 1.00, 95% confidence interval (CI) 0.97 to 1.03; 11 trials; 233,298 participants and 21,535 deaths; high-certainty evidence, I2 = 0%)"). Das gilt für ungezielte Untersuchungen, nicht für die Behandlung erkannter Risiken oder gezielte Krebsfrüherkennung.
- **Blutdruck senken wirkt dagegen im RCT:** je 5 mmHg etwa 9 % weniger schwere Herz-Kreislauf-Ereignisse bei 55- bis 84-Jährigen (PMID 34461040: "0·91 (0·88-0·95) in those aged 55-64 years, 0·91 (0·88-0·95) in those aged 65-74 years, 0·91 (0·87-0·96) in those aged 75-84 years").
- **Todesursachen:** Stolpe und Kollegen (PMID 38195956) halten Herz-Kreislauf-Raten für kaum vergleichbar. Die Antwort (PMID 38345672) verweist darauf, dass auch Krankenhaus- und Eingriffszahlen in Deutschland hoch sind. Nach Umkodierung unklarer Angaben stieg die deutsche Rate für koronare Herzkrankheit im Mittel um 33 % (PMID 31720736: "the mean increase in the mortality rate for ischemic heart disease in all federal states was 33%"). Der Streit ist offen.
- **Sparpolitik als Ursache?** McCartney und Kollegen führen das Abflachen seit etwa 2012 vor allem auf Sparpolitik zurück, auch in Deutschland (PMID 40924127). Das ist eine Deutung, keine gesicherte Erkenntnis: Die GBD-Analyse für Europa stellt Herz-Kreislauf-Todesfälle und Risikofaktoren in den Mittelpunkt (PMID 39983748: "Deaths from cardiovascular diseases were the primary driver of reductions in life expectancy improvements during 2011-19"). Beides kann nebeneinander gelten, weil es verschiedene Ebenen beschreibt.
- **Ost-West als Teilgegenbeleg:** Für 1994 bis 2020 fand eine Regionalstudie, dass höhere Sozialleistungen im Osten mit steigender Lebenserwartung einhergingen, 1,05 Monate mehr bei Männern je 10 % (PMID 39442260). Beobachtung an 15 Regionen, nicht auf heute übertragbar.
- **Gesundheitssystem oder Lebensweise?** Im deutschsprachigen Raum lagen Schweizer Regionen auch gegenüber Süddeutschland vorn, trotz ähnlicher Sprache und Kultur (PMID 37356189: "the Swiss regions still show significantly lower mortality levels than the neighbouring regions in southern Germany"). Selbst Baden-Württemberg erreichte 2019 mit 82,13 Jahren nicht den Schweizer Wert von 83,79 (derselbe Volltext). Das ist kein echtes Experiment: Einkommen, Zuwanderung und Lebensweise unterscheiden sich ebenfalls.
- **USA gegen Deutschland:** Für 2016 ergab ein Vergleich mit 18 Ländern den kleinsten US-Überschuss an Todesfällen gegenüber Deutschland, 176.825, und den größten gegenüber Japan, 884.912 (PMID 36970708). Auch das zeigt, wie sehr Deutschland selbst zurückliegt.

## Was man daraus machen kann
**Sache des Einzelnen (statistisch, keine Garantie)**
1. Nicht rauchen, oder auch mit Ende 50 noch aufhören. Belegt (Beobachtung, großer Unterschied): 40162648, 24708705. In Deutschland versuchte es nur etwa jeder fünfte Raucher pro Jahr, und nur 13 % davon mit einer nachweislich wirksamen Hilfe (PMID 32008606). Wer aufhören will, sollte sich also Hilfe holen.
2. Den eigenen Blutdruck kennen und erhöhte Werte behandeln lassen. Belegt (RCT für Herzinfarkt, Schlaganfall und Herzschwäche): 34461040. Selbst in den besten Ländern waren unter 70 % gut eingestellt.
3. Alkohol eher weniger. Übertragen: Deutschland liegt beim Verbrauch an der Spitze der hier verglichenen Länder, der Nutzen für den Einzelnen ist aus Länderdaten nicht ableitbar.
4. Bei den Risiken nicht erst mit 70 ansetzen. Übertragen: Bei Männern beginnt der deutsche Rückstand schon ab 50.
5. Länder-Hitlisten gelassen lesen. Aus „Spanier leben länger" folgt nicht, dass ein spanischer Speiseplan oder ein Umzug dasselbe bewirkt.

**Sache der Politik (ohne Empfehlung, wer was tun soll)**
- Preise und Verfügbarkeit von Tabak und Alkohol, Rauchverbote, Kostenübernahme für Rauchstopp-Hilfen, Verkehrssicherheit, Drogen- und Waffenrecht (USA), soziale Lage in benachteiligten Regionen, bessere Todesursachenstatistik.
- Wie gut das jeweils belegt ist, unterscheidet sich stark. Am besten untersucht sind hier Mindestpreis und Rauchverbote. Welche Eingriffe in Freiheit und Kosten dafür vertretbar sind, ist eine Wertfrage, die Daten nicht beantworten.

## Warnhinweise
- Lebenserwartung ist keine Vorhersage für einzelne Menschen. Sie fasst die Sterblichkeit eines Jahres zusammen.
- Länderkorrelationen aus Teil A niemals als „X verlängert das Leben" darstellen.
- Herz-Kreislauf-Raten im Ländervergleich immer mit dem Hinweis auf unterschiedliche Totenscheine zeigen.
- 2020 bis 2022 sind durch die Pandemie verzerrt; für Strukturvergleiche 2019 verwenden.
- Der Befund zu allgemeinen Check-ups ist kein Grund, empfohlene Krebsfrüherkennung, Impfungen oder die Kontrolle bekannter Erkrankungen auszulassen.
- Blutdruckmedikamente nie eigenmächtig ändern.

## Thesen-Kandidat
**These:** „Deutschlands Rückstand bei der Lebenserwartung liegt nicht daran, dass Bluthochdruck hier schlechter erkannt und behandelt wird als in Spanien, Italien oder Japan."
- Zuversicht: 75 %
- Stärkstes Pro: Deutschland gehörte zu den vier besten von 12 Ländern, jene drei zu den schwächeren (PMID 31327564).
- Stärkstes Contra: Die Daten enden 2017 und sagen wenig über frühere Jahrzehnte, deren Schäden heute zu Todesfällen führen. Auch Blutfette, Diabetes und die Versorgung nach einem Infarkt sind damit nicht geprüft. Die Fachautoren vermuten insgesamt schwache Früherkennung.
- Was sie widerlegen würde: ein neuer Vergleich mit einheitlicher Messung, in dem Deutschland bei der Blutdruckeinstellung klar hinter Spanien, Italien und Japan liegt; oder ein Modell, in dem frühere Blutdruckunterschiede den größten Teil des Abstands erklären.

## Offene Fragen und laufende Studien
- Warum fällt in Deutschland die Herz-Kreislauf-Sterblichkeit so hoch aus, wenn Rauchen und Blutdruckbehandlung im Ländervergleich nicht auffallen? Kandidaten: Ernährung, Blutfette, Alkohol, frühere Lebensverhältnisse, spätes Erkennen, Kodierung. Keiner ist gesichert.
- Wie groß wäre der Rückstand mit einheitlich ausgefüllten Totenscheinen und Mehrfachursachen?
- Die NAKO-Gesundheitsstudie könnte laut Grigoriev und Kollegen (PMID 38637470) bessere deutsche Daten liefern. International vergleichbare Erhebungen fehlen.
- Trifft die erwartete Zunahme rauchbedingter Herz-Kreislauf-Todesfälle bei Frauen ein? Projektion: plus 37 % bis 2035 (PMID 39761513, Volltext).
- Bleibt der US-Rückstand, wenn die Drogentoten zurückgehen? Jahrgänge ab 1970 zeigen Verschlechterungen in allen drei untersuchten Ursachengruppen (PMID 41802051).

## Suchprotokoll
Datum: 2026-12-26. PubMed über lit.py, gut 50 kurze Suchen, unter anderem: Jasilionis life expectancy Germany; Grigoriev Germany mortality; Mühlichen regional mortality; van Raalte Germany; Rau Germany district; US life expectancy high-income comparison; pitfalls cardiovascular mortality life expectancy; NCD-RisC hypertension 12 high-income countries; Janssen smoking-attributable mortality Europe; garbage codes cause of death Germany; Wyper minimum unit pricing; smoking ban meta-analysis; general health checks Cochrane; life expectancy[ti] Germany[ti] 2024:2026; smoking-attributable mortality Germany[ti].
Volltextteile gelesen: 37185793, 38637470, 38195956, 38345672, 35188201, 31327564, 37356189, 36180117, 39761513, 40162648, 40924127, 41364281. Übrige nur als Zusammenfassung.
Rückzüge und Korrekturen: 38702094 hat ein Erratum (2025), Inhalt nicht geprüft; keine Rückzüge angezeigt.
Behördenquellen: Suche nach OECD „Health at a Glance 2025" und EU-Länderprofil Deutschland 2025; Originale aus dieser Umgebung nicht erreichbar, daher keine Zahl übernommen. Our World in Data: Datensätze mit Weitergabesperre (z. B. IHME-Raucherschäden) nicht verwendet.
