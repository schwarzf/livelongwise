# Redaktionsregeln

## Aufbau eines Artikels
Der Artikel ist in zwei bis drei Minuten gelesen, wer mehr will, klappt den Forschungsteil auf (gilt ab 2026-12-28, Wunsch des Betreibers).

1. **Kurzfassung:** ein Kernsatz (`<p class="core">…</p>`), den man weitererzählen kann, dann genau drei kurze Punkte. Ist der Kern unsicher, sagt es der Kernsatz selbst oder der erste Punkt
2. **Einstieg:** Szene oder überraschende Zahl in höchstens vier Sätzen, dann `<FirstStep minutes={…}>`: ein kleiner, ungefährlicher Schritt für heute
3. **Tipps:** drei konkrete, höchstens fünf. Dazu, wo es passt, etwas zum Mitmachen
4. **Für wen das nicht gilt und wann ärztlicher Rat nötig ist:** kurz, immer sichtbar, nie im aufklappbaren Teil
5. **Forschung:** sichtbar nur die Überschrift und zwei bis drei Sätze, was gesichert und was offen ist. Alles andere steht in `<Research>…</Research>`: `<Overview />`, Aussagen, Diagramme, Gegenargumente und was wir nicht wissen
6. Quellen und Datum stehen automatisch darunter

Lange Pläne und Tabellen kommen in `<Fold title="…">…</Fold>` vor dem ärztlichen Rat. Auch dort stehen nie Warnhinweise. Was für die Sicherheit zählt (zum Beispiel B12 bei veganer Kost), steht zusätzlich sichtbar im Text.

Außerhalb von `<Research>` und `<Fold>` höchstens 750 Wörter. Eine Frage pro Artikel: Große Themen werden aufgeteilt („Anfangen mit 50“, „20 Minuten ohne Geräte“) und verlinken auf das Nachschlagewerk. Nachschlagewerke wie „Die beste Ernährung“ haben denselben kurzen Aufbau, ihre Pläne stehen in `<Fold>`. Gründlich recherchiert wird weiterhin genauso, nur kürzer erzählt.

## Sprache
- Du-Form im Deutschen, "you" im Englischen, "tú" im Spanischen (neutral, möglichst ohne grammatisches Geschlecht; „tensión arterial“, Dezimalkomma, „31 %“). Klar, ruhig, ohne Heilsversprechen.
- "Ist verbunden mit" bei Beobachtungsstudien, "senkt" nur bei kausaler Evidenz.
- Relative Risiken möglichst durch absolute ergänzen.
- Alle Sprachfassungen sagen inhaltlich dasselbe. Bei nationalen Empfehlungen (z. B. STIKO, USPSTF) das Land nennen.

## Ton

- Schreib wie eine gute Magazinjournalistin: lebendig, freundlich, mit klarer Meinung, wo die Belege sie tragen, in ganzen Sätzen, die aneinander anschließen. Kein Zeigefinger, keine Angst. Humor nur, wo er sich ergibt.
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

## Reichweite

Der Betreiber möchte viele Menschen erreichen (2026-12-27). Die Artikel dürfen packender und deutlicher sein als bisher, mit Haltung und Schwung. Die Belege bleiben die Grenze.

- **Titel:** Kurz, laut, sofort klar, wie ein Zuruf unter Freunden. Reißerisch ist erwünscht, solange es stimmt und Mut macht. Drei bis sieben Wörter, höchstens rund 40 Zeichen, ein einziger Gedanke. Keine Erklärung, kein Nebensatz, kein Doppelsinn, keine Wörter wie „Gehirn“, „Studie“, „Bauchumfang“ oder „Risiko“. Wer kurz nachdenken muss, scrollt weiter.
  - So: „Kein Bock auf Sport? Geh trotzdem!“, „Waage weg, Maßband her!“, „Vergiss Detox-Tee!“, „Mit 60 anfangen? Unbedingt!“
  - Nicht so (vom Betreiber als verkopft abgelehnt): „Kein Bock auf Sport? Dein Gehirn lügt dich an“
  - Probe: laut über den Tisch rufen. Klingt es komisch, neu schreiben.
- **Neugier einlösen:** Der Kernsatz beantwortet den Titel sofort. Wer nur den Titel und den Kernsatz liest, geht mit etwas Richtigem nach Hause.
- **Der Titel gibt Energie:** Er macht Lust auf den nächsten Schritt. Nie Angst, Scham oder Druck, kein „Schock“, kein „Ärzte verschweigen“, keine Wunder. Bei Krankheit, Medikamenten und Vorsorge ruhiger formulieren, und nie so, dass jemand eine Behandlung oder Untersuchung auslässt.
- **Nur Belegtes:** Zeigen Studien einen Zusammenhang, behauptet auch der Titel keine Wirkung. Kein Titel aus einem Prozentwert ohne absolute Zahl.
- **`seoTitle` bleibt sachlich** und enthält die Wörter, die Menschen eintippen. Er steht bei Google, der packende Titel auf der Website und beim Teilen.
- **Jede Sprache bekommt ihren eigenen Titel** mit derselben Aussage. Ein wörtlich übersetzter Witz ist keiner.
- **Einstieg:** eine Szene, eine Person aus einer Studie oder eine Zahl, bei der man stutzt. In den ersten drei Sätzen muss klar sein, was der Leser davon hat.
- **Einer pro Artikel:** ein Satz oder eine Zahl, die man beim Abendessen weitererzählt. Sie steht weit oben.
- **Mitmachen:** wo es passt, ein kleines Quiz, ein Selbstversuch für heute oder eine Liste zum Nachkochen.
- **Umfang:** siehe „Aufbau eines Artikels“. Zahlen im sichtbaren Teil sparsam: eine, die hängen bleibt, statt fünf.

### Pflanzlich essen
Wir empfehlen pflanzliche Ernährung offen und mit Begründung, bis hin zu gut geplanter veganer Kost.
- **Dafür spricht:** niedrigeres LDL im Losversuch, Zusammenhänge mit weniger Todesfällen bei Pflanzeneiweiß statt Wurst, viel Ballaststoff, deutlich weniger Treibhausgase.
- **Immer dazu sagen:** Ohne B12-Präparat geht es nicht. Jod, Kalzium, Eisen und Eiweiß brauchen einen Plan. Ab 65, in Schwangerschaft und Stillzeit, bei Kindern, Essstörungen und chronischer Krankheit vorher beraten lassen.
- **Nie behaupten:** dass vegan nachweislich das Leben verlängert, Krankheiten heilt oder jeder anderen guten Ernährung überlegen ist. Mittelmeerkost ist weiterhin am besten geprüft.
- Einladen statt bekehren: Jede pflanzliche Mahlzeit zählt, niemand wird beschämt.

### Lust auf Bewegung
- Jeder Bewegungsartikel endet mit etwas, das man heute in höchstens zehn Minuten tun kann, ohne Geräte und Umziehen.
- Den schnellen Lohn zuerst nennen (Laune, Schlaf, Treppe ohne Schnaufen), die Lebensjahre danach.
- Rückschläge als normal zeigen und den Wiedereinstieg erklären. Warnzeichen gehören trotzdem hinein.

### Mischung
Pro Woche möglichst zwei Artikel zu Bewegung und einer oder zwei zu pflanzlichem Essen, der Rest aus Alltag, Vorsorge und Kopf. `research/plan.yaml` ist so sortiert.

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
