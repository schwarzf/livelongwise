# Regeln, vor der ersten Rechnung festgelegt (2026-12-27)

- Maß: fernere Lebenserwartung mit 65 (e65), Mittel aus Frauen und Männern (ungewichtet), damit sich der Frauenanteil nicht auswirkt. Gegenprobe mit 60 Jahren und getrennt nach Geschlecht.
- Quelle: OECD Health Statistics, Datensatz DSD_HEALTH_STAT@DF_LE 1.1 (amtliche Sterbetafeln, auf 0,1 Jahre gerundet). Gegenprobe: Eurostat demo_mlexpec und Our World in Data (UN WPP 2024).
- Glättung: Mittel aus drei Jahren am Anfang und am Ende (mittleres Jahr plus/minus 1). Fehlt eines der drei Jahre, zählt das Fenster nicht.
- Fenster: 10, 15 und 20 Jahre. Frühester Anfang 1970 (Mitte 1971), spätestes Ende 2019 (Mitte 2018), damit die Pandemie nicht hineinspielt. Pandemiejahre getrennt.
- Länder: mehr als 1 Million Einwohner. Hauptliste ohne Länder, deren Tafeln vor allem Modellwerte sind (IND, CHN, IDN, ZAF, PER, THA, BRA, RUS, UKR, ARG, COL, MEX, TUR); diese nur nachrichtlich.
- Erholung: Liegt der Anfangswert unter dem höchsten Dreijahresmittel davor (seit 1960), ist die Differenz "Aufholen des Verlorenen". Netto = Zuwachs minus diese Differenz. Kennzeichen ab 0,3 Jahren.
- Trendvergleich: Zuwachs minus Median aller Länder der Hauptliste im selben Fenster. Das trennt "besonders gut" von "alle wurden besser".
- Stillstand: kleinste Zuwächse mit denselben Regeln.

## Nachträgliche Schritte (Z, nach Sicht der Hauptergebnisse)
Z1 bis Z7 in zusatz.py, Z8 in ursachen.py (Todesursachen, alle Länder), Z9 in ursachen_detail.py (alle Hauptgruppen, 10 Länder). Abruf der Daten 2026-12-27.

Die Rohdaten (`oecd_le.csv`, `oecd_ursachen.csv`, `oecd_ursachen_detail.csv`, `owid_le_ages.csv`, `eurostat_demo_mlexpec_65.json`) liegen wegen ihrer Größe nicht im Repo. Zum Nachrechnen neu abrufen und neben die Skripte legen.
