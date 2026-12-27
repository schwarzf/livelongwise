# Synthese: die beste Ernährung auf Dauer

Stand 2026-12-27. Zusammengeführt aus fünf Dossiers (`dossier-*.md`), danach in `review.md` gegengeprüft und korrigiert. „Beste“ heißt hier in dieser Reihenfolge: langes Leben und gesunde Jahre, verhinderte Krankheiten, Kraft und Funktion, Laborwerte. Ein Plan, den kaum jemand durchhält, ist nicht der beste.

## Antwort
- Eine einzelne beste Kost ist nicht nachgewiesen. Der gemeinsame Kern guter Muster: Vollkorn, Hülsenfrüchte, Nüsse, Gemüse, Obst, ungesättigte Öle, wenig verarbeitetes Fleisch, kaum gezuckerte Getränke.
- Mit harten Endpunkten in Versuchen geprüft sind fast nur Mittelmeerkost und fettarme Kost, vor allem bei erhöhtem Risiko (36990505, 29897866, 35525255). Todesfälle insgesamt sanken in PREDIMED nicht nachweisbar. Absolut etwa 6 bis 10 Ereignisse weniger je 1.000 in rund fünf Jahren.
- Fett- und Kohlenhydratanteil sind für das Gewicht zweitrangig (29466592), im Bereich von etwa 40 bis 65 % Kohlenhydraten. Die Art des Fetts zählt fürs LDL.
- Der Kern bleibt ein Leben lang gleich. Ab etwa 70 geht Bedarf und Gewichtserhalt vor (37036703, Beobachtung).

## Mengen
Tabelle im Artikel. Zielwerte sind aus Dosis-Kurven und Leitlinien zusammengesetzt, nie als Paket geprüft. Eigene Annahmen: 400 g gekochte Hülsenfrüchte pro Woche, Spannen für Fleisch und Eier (Eier eher weniger bei hohem LDL oder Diabetes). Mehr als zwei Gläser Milch bringen keinen erkennbaren Zusatznutzen. Milch und Kalzium gingen mit weniger Darmkrebs einher (39779669).

## Wochenplan
Eigene Rechnung mit dem Bundeslebensmittelschlüssel 4.0 (Max Rubner-Institut, CC BY 4.0, doi 10.25826/Data20251217-134202-0). Skript und Ergebnis in `analysis/`. Die Datenbank liegt nicht im Repo, Download: https://blsdb.de/download.
- Aufruf: `python3 -I wochenplan.py bls.csv` (Datenbank vorher als CSV speichern).
- Grenzen: Rohgewichte, keine Koch- oder Abfallverluste, keine Korrektur für Phytat, Brot ohne Jodsalz gerechnet, fehlende Werte zählen als 0.
- Mit wenig Fleisch: rund 2.000 kcal, 82 g Eiweiß, 49 g Ballaststoffe. Knapp: Kalzium (950 von 1.000 mg), Zink für Männer, Eisen bei Menstruation. Vitamin D deckt keine Kost.
- Pflanzlich: ohne B12, Jod 73 von 150 µg, Riboflavin für Männer knapp, Kalzium nur mit angereichertem Drink. Kein EPA und DHA.

## Geklärt
- Ungesättigte Öle statt Butter senken LDL. Weniger Salz senkt den Blutdruck.
- Keine Kostform ist nach einem Jahr fürs Gewicht klar überlegen.
- Rein pflanzliche Kost braucht dauerhaft B12.

## Wahrscheinlich
- Mittelmeerkost verhindert bei hohem Risiko einen Teil der Infarkte und Schlaganfälle.
- Verarbeitetes Fleisch gegen Hülsenfrüchte, Nüsse oder Vollkorn zu tauschen ist günstig (37968628).
- Intervallfasten hilft beim Abnehmen etwa so gut wie andere Wege (41692034, niedrige Sicherheit). Gegenbeispiel mit 2,9 kg Vorteil: 40163873.
- Eiweiß ab 65 rund 1,0 g/kg Normalgewicht (Schätzwert der DGE), mit Krafttraining etwa 1,2. Bis 1,6 höchstens kleiner Zusatznutzen. Ohne Training brachte mehr Eiweiß gesunden Älteren nichts (29532075).
- Salz mit Kalium schützt, gezeigt vor allem in China. Warnung bei Nierenkrankheit und bestimmten Medikamenten.

## Offen
- Lebensjahre für Gesunde. Eigene Rechnung mit der deutschen Sterbetafel: 9 bis 16 % weniger Todesfälle (28700845) wären bei Umstellung mit 40 einige Monate bis etwa zwei Jahre, falls ursächlich.
- Ob Gemüse selbst schützt. Knick bei 100 g nur für einzelne Lebensmittel, nicht für die Kost insgesamt (31111871).
- Vollkorn hat keinen Versuch mit Krankheitsendpunkten (28836672).
- Butter gegen Öl bringt bei niedrigem Risiko in fünf Jahren kaum etwas Messbares (41397264).
- Vegan, nordisch, sehr kohlenhydratarm: keine Versuche mit harten Endpunkten gefunden.

## Nicht behaupten
- Eine Rangfolge der fünf Tauschaktionen mit Zahlen.
- „Gewicht halten schlägt Abnehmen“ als allgemeine Regel ab 75. Die Studie trennt gewollten und ungewollten Verlust nicht.
- „Zehn zusätzliche Lebensjahre“ aus dem Modell von 2022.
- WHI-Ergebnisse für alle: geprüft wurden nur Frauen nach den Wechseljahren.
