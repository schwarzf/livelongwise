# Redaktionsregeln

## Aufbau eines Artikels
1. Kurzfassung in drei bis fünf Punkten: zuerst der belegte Nutzen, motivierend, dann das Ziel. Unsicherheiten kurz nennen, im Forschungsteil erklären
2. Einstieg aus dem Alltag in drei bis fünf Sätzen, dann `<FirstStep minutes={…}>`: ein kleiner, ungefährlicher Schritt für heute
3. Konkrete Tipps
4. Für wen das nicht gilt und wann ärztlicher Rat nötig ist
5. Studienlage mit Zahlen und Grenzen. Ein schlichter Satz darf zur nächsten Aussage führen, nötig ist er nicht. Keine Frage und kein Doppelpunkt als Aufhänger vor einem Kasten
6. Quellen und Datum der letzten Prüfung

## Sprache
- Du-Form im Deutschen, "you" im Englischen, "tú" im Spanischen (neutral, möglichst ohne grammatisches Geschlecht; „tensión arterial“, Dezimalkomma, „31 %“). Klar, ruhig, ohne Heilsversprechen.
- "Ist verbunden mit" bei Beobachtungsstudien, "senkt" nur bei kausaler Evidenz.
- Relative Risiken möglichst durch absolute ergänzen.
- Alle Sprachfassungen sagen inhaltlich dasselbe. Bei nationalen Empfehlungen (z. B. STIKO, USPSTF) das Land nennen.

## Ton

- Schreib wie eine gute Fachjournalistin: sachlich, freundlich, in ganzen Sätzen, die aneinander anschließen. Kein Zeigefinger, keine Angst. Humor nur, wo er sich ergibt.
- Die Texte sollen nicht nach KI klingen. Dass eine KI sie schreibt, steht weiterhin offen auf jeder Seite. Vermeide:
  - fetten Merksatz am Anfang jedes Punkts. Fett nur in Warnhinweisen und dort, wo man wirklich danach sucht
  - Fragen, die der Text gleich selbst beantwortet, und „Die gute Nachricht:“, „Jetzt wird es unbequem“ und ähnliche Ankündigungen
  - „nicht X, sondern Y“ und „Das ist kein X“ als Stilmittel
  - Ketten aus Drei-Wort-Sätzen und Dreierreihen
  - vermenschlichte Bilder („stiller Mitbewohner“, „langweiliger Sieger“) und „Hebel“
  - Sinnsprüche oder Gegenfragen als Schluss. Der Artikel darf einfach enden
  - dieselbe Wendung in mehreren Artikeln
- Lies jeden Absatz einmal laut. Was man so nicht sagen würde, schreib um.
- Motivierend heißt: den nächsten machbaren Schritt zeigen. Nicht: mehr versprechen, als die Studien hergeben.
- `npm test` prüft Satzlänge, ersten Schritt, gleichen Aufbau in allen Sprachen und die häufigsten dieser Muster.

## Frage des Tages

Jede Aussage kann eine `question` in allen Sprachen haben. Dann erscheint sie auf der Startseite.

- Eine ganze Frage, die ohne den Artikel verständlich ist: „Ist eine einzige Zigarette am Tag fast harmlos?“, nicht „Nur eine Zigarette am Tag“.
- Die richtige Antwort ergibt sich aus dem Urteil: „Gut belegt“ heißt Ja, „Kein Nutzen gezeigt“ und „Mögliches Risiko“ heißen Nein, alles andere heißt „Noch offen“. Die Frage muss dazu passen.
- Bei einem reinen Zusammenhang nach der Ursache fragen („Leben Menschen länger, weil …?“), sonst stimmt „Noch offen“ nicht.
- Passt keine klare Frage, bleibt das Feld weg.

## Sicherheit
- Allgemeine Information, keine Diagnose oder Behandlung.
- Keine Dosierungen für verschreibungspflichtige oder experimentelle Mittel.
- Keine Werbung, keine Affiliate-Links, keine Produktempfehlungen.
- Offenlegen, dass Inhalte mit KI-Unterstützung entstehen.

## Offenlegung

- Jeder Artikel sagt oben, dass eine KI ihn recherchiert und geschrieben hat und ob eine Fachperson ihn geprüft hat. Den Hinweis (`pilotNotice`) erst ändern, wenn die Prüfung stattgefunden hat.
- Angaben, die nur aus Suchergebnissen stammen, werden direkt im Artikel gekennzeichnet, nicht nur in `data/sources/`.
- Unter jedem Artikel steht „Fehler melden“ per E-Mail. Gemeldete Fehler zuerst in `data/` prüfen, dann in allen Sprachen korrigieren.

## Thesen

Eine Aussage gibt wieder, was Studien zeigen. Eine These (`data/theses/`) sagt, was wir daraus schließen, und darf gewagt sein. Ziel ist Wissensgewinn, nicht Aufmerksamkeit.

- **Streitbar und prüfbar:** Vernünftige Fachleute könnten widersprechen, und es gibt eine Beobachtung, die uns umstimmen würde (`refute`). Möglichst mit Jahreszahl oder messbarem Ergebnis.
- **Beide Seiten:** mindestens zwei Argumente dafür und eines dagegen, beide Seiten mit gelesenen Quellen. Zuerst gezielt nach dem stärksten Gegenbeleg suchen. Argumente ohne Quelle erscheinen automatisch als „eigene Überlegung“.
- **Zuversicht** (`confidence`) ist eine eigene Schätzung. Richtwerte: 55 leichte Tendenz, 65 klare Tendenz, 80 würde uns sehr überraschen, wenn nicht. Ändert sie sich, neuer Eintrag in `history`, alte Einträge bleiben. Widerlegte Thesen werden als `refuted` gezeigt und nicht gelöscht.
- **Nie riskant:** keine These, die von Behandlung, Impfung, Vorsorge oder Medikamenten abrät oder zu Medikamenten, Mitteln oder extremem Verhalten rät. Könnte jemand etwas Riskantes ableiten, gehört eine Warnung dazu (`warning`).
- **Getrennt halten:** In Artikeln stehen Thesen nie als Tatsache. Der Verweis darauf entsteht automatisch über `article`.
- Höchstens eine neue These pro Woche. Eine vorhandene zu überprüfen ist wertvoller als eine neue.

## Tiefe

Ein guter Artikel beantwortet eine Frage, die andere Seiten offen lassen: Was sagen verschiedene Studienarten dazu, und warum widersprechen sie sich? Mindestens eine zentrale Studie im frei zugänglichen Volltext lesen, absolute Zahlen nennen und zwei bis vier passende Artikel im Text verlinken.

## Saisonale und aktuelle Themen

- Anlass ist die Jahreszeit oder ein Thema, über das viele gerade sprechen. Der Inhalt bleibt dauerhaft nützlich: Der Artikel erklärt die Belege, nicht die Nachricht.
- Nachrichten und soziale Medien belegen nur, dass ein Thema aktuell ist. Gesundheitsaussagen brauchen Studien oder Leitlinien.
- Ein Thema, ein Artikel. Gibt es schon einen passenden, wird er ergänzt und `updated` angepasst. Saisonale Artikel behalten ihre Adresse über die Jahre.
- Politisch neutral: nur die gesundheitliche Seite, keine Wahlempfehlungen, keine Aussagen über Privatpersonen, keine Gesundheitsspekulation über Prominente.
- Bei laufenden Ausbrüchen oder Rückrufen auf die zuständige Behörde verweisen, keine eigenen Lageberichte.
- Lieber kein Artikel als einer ohne tragfähige Belege.
