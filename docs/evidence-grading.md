# Evidenzbewertung

Jede Aussage hat drei getrennte Angaben:

- **Sicherheit** (`certainty`), angelehnt an GRADE: `high`, `moderate`, `low`, `very-low`. Es ist eine eigene Einschätzung und kein formales GRADE-Verfahren.
- **Richtung** (`direction`): `benefit`, `none`, `harm`, `mixed`
- **Grundlage** (`basis`): `causal` nur bei randomisierten Studien oder anderer belastbarer kausaler Evidenz, sonst `association`

Die Ampel wird daraus berechnet:

| Ampel | Bedeutung | Regel |
|---|---|---|
| Grün | Nutzen gut belegt | Nutzen, hohe oder moderate Sicherheit **und** kausale Grundlage |
| Gelb | Hinweise, aber unsicher | Nutzen mit niedriger Sicherheit, gemischte Ergebnisse oder nur Beobachtungsdaten |
| Rot | Kein Nutzen oder Risiko | Schaden ab niedriger Sicherheit; kein Nutzen ab moderater Sicherheit |
| Grau | Zu wenig Daten | Sehr niedrige Sicherheit; kein Nutzen bei niedriger Sicherheit |

Auf der Website steht statt der Farbe ein Urteil in Worten mit eigenem Symbol: Gut belegt (grün), Zusammenhang, Ursache offen (gelb), Noch unsicher (gelbgrün), Mögliches Risiko (rot), Kein Nutzen gezeigt (blau, weil es kein Schaden ist), Zu wenig Daten (grau). Es wird in `verdict()` berechnet. Die Tabelle oben beschreibt nur die interne Einstufung, sichtbar sind die Farben hier. Symbole: `site/src/i18n/evidence.ts`, Farben: `global.css`.

Warum Beobachtungsdaten nie grün werden: Beim Pilotthema Bewegung zeigen Kohorten einen großen Zusammenhang mit der Sterblichkeit, den randomisierte Studien nicht bestätigen.

Jede Aussage braucht außerdem eine Einschränkung (`caveat`), die auf der Website direkt daneben steht.

Farbe steht auf der Website nie allein, sondern immer mit Text.

## Automatisch geprüft
- Hohe oder moderate Sicherheit braucht mindestens eine Leitlinie, systematische Übersicht, Meta-Analyse oder RCT.
- Reine Tier- und Laborstudien ergeben immer `very-low`.
- `reviewed` ist erst möglich, wenn alle Quellen mindestens als Abstract gelesen wurden.
