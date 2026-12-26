# Quellen für aktuelle Gesundheitsnachrichten

Stand 26.12.2026. Getestet mit curl, 15 Sekunden Zeitlimit, normaler Aufruf. „Einträge“ = Anzahl im Feed beim Test.
„Nicht freigegeben“ heißt: Der Proxy dieser Umgebung lehnt den Host ab. Über die Seite selbst sagt das nichts.

## Das Wichtigste zuerst

1. **Der Filter in `research-radar.mjs` übersieht neue Studien.** PubMed vergibt Publikationstypen wie `randomized controlled trial[pt]` oft erst später. Test für NEJM, Nature Aging und Lancet Healthy Longevity, letzte 60 Tage: mit `[pt]` 4 Treffer, mit `randomi*[tiab]` 28 Treffer. Übersehen wurden so zum Beispiel die Statin-Studie STREAM (PMID 43001742) und die Pelacarsen-Studie (43001734). Vorschlag: `randomi*[tiab]`, `trial[ti]` und `meta-analysis[tiab]` mit OR ergänzen.
2. **Fachzeitschriften brauchen keinen neuen Host.** Alle 50 geprüften PubMed-Kürzel funktionieren (Abschnitt d).
3. **Preprints von medRxiv kommen über Europe PMC.** Eine Freigabe für bioRxiv/medRxiv ist nicht nötig.
4. **Spanisch ist die größte Lücke.** Sofort nutzbar sind nur die Meldungen der American Heart Association und die WHO. Alle geprüften Quellen aus Spanien sind nicht freigegeben.

## (a) Sofort nutzbar

„Neu“ = steht noch nicht als Feed im Skript.

### Schnittstellen (API)

| Quelle | Adresse | Sprache | Wert | Verlässlichkeit | Test |
|---|---|---|---|---|---|
| PubMed je Zeitschrift (neu als Abfrage) | `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&datetype=edat&reldate=14&term="Lancet Healthy Longev"[ta]` | EN | sehr hoch | hoch, Originalstudien | geht (über lit.py) |
| ClinicalTrials.gov v2 (neu) | siehe Abfragen unten | EN | hoch: laufende Studien, neue Ergebnisse | Einträge stammen von den Studienleitungen, keine Begutachtung | 200, JSON |
| Europe PMC (neu) | siehe Abfragen unten | EN | hoch: Preprints und Zeitschriften | Preprints sind nicht begutachtet | 200, JSON |
| Crossref (neu) | `https://api.crossref.org/journals/2662-8465/works?rows=5&sort=published&order=desc` (Nature Aging)<br>`https://api.crossref.org/works?filter=issn:2666-7568,from-pub-date:2026-11-01&rows=5&select=DOI,title,published&sort=published&order=desc` (Lancet Healthy Longevity) | EN | mittel: Ersatz, falls PubMed ausfällt | nur Verlagsangaben | 200, JSON |
| WHO-Nachrichten (neu) | `https://www.who.int/api/news/newsitems?%24top=10&%24orderby=PublicationDateAndTime%20desc&%24select=Title,PublicationDateAndTime,ItemDefaultUrl`<br>Spanisch: zusätzlich `sf_culture=es` | EN, ES | hoch | hoch, Behörde | 200, neuester Eintrag 24.12.2026 (EN), 21.12.2026 (ES) |

**ClinicalTrials.gov**, Grundadresse `https://clinicaltrials.gov/api/v2/studies?`. An jede Abfrage außer den beiden letzten anhängen:
`&filter.overallStatus=RECRUITING,NOT_YET_RECRUITING,ACTIVE_NOT_RECRUITING&sort=LastUpdatePostDate:desc&countTotal=true&pageSize=20&fields=NCTId,BriefTitle,OverallStatus,PrimaryCompletionDate,LastUpdatePostDate`

| Thema | Abfrage | Treffer | Beispiel |
|---|---|---|---|
| Healthspan | `query.term=healthspan` | 36 | NCT07451496 PROMETHEUS |
| Rapamycin | `query.intr=rapamycin+OR+sirolimus&query.term=aging+OR+healthspan+OR+longevity` | 15 | NCT05949658, NCT04742777 |
| Metformin | `query.intr=metformin&query.term=aging+OR+healthspan+OR+frailty` | 16 | NCT04098666, Metformin zur Alzheimer-Vorbeugung |
| TAME | `query.term=TAME+AND+metformin+AND+aging` | 1 | kein TAME: Treffer ist die CALERIE-Nachbeobachtung NCT05651620 |
| Senolytika | `query.term=senolytic+OR+(dasatinib+AND+quercetin)+OR+fisetin` | 31 | NCT06399809 Fisetin bei Gefäßkrankheit |
| Mehrere Lebensstil-Bausteine | `query.term=multidomain+AND+(dementia+OR+cognitive+decline)` | 45 | NCT06248723, Italien |
| Neu registriert | `query.term=healthspan+AND+AREA%5BStudyFirstPostDate%5DRANGE%5B2026-10-27,MAX%5D` | 3 | NCT07923630 |
| Neue Ergebnisse | `query.titles=aging+OR+healthspan+OR+longevity&query.term=AREA%5BResultsFirstPostDate%5DRANGE%5B2026-10-27,MAX%5D` | 4 | NCT05836025, Rapamycin und Eierstockalterung |

Nach Land: `query.locn=Germany` (11 laufende zu healthy aging) oder `query.locn=Spain` (26).
Die Suche ist unscharf und liefert Fehltreffer, zum Beispiel Kosmetikstudien. Dass TAME unter den aktiven Studien nicht auftaucht, beweist nicht, dass es die Studie nicht gibt. Ein Eintrag im Register ist kein Wirksamkeitsbeleg.

**Europe PMC**, Grundadresse `https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=20&sort=P_PDATE_D%20desc&query=`. Die Suche URL-kodiert anhängen:

| Thema | Suche | Treffer |
|---|---|---|
| Preprints Langlebigkeit | `(SRC:PPR) AND (TITLE:healthspan OR TITLE:longevity OR TITLE:"biological age" OR TITLE:"healthy aging") AND (FIRST_PDATE:[2026-10-27 TO 2026-12-26])` | 64 |
| nur medRxiv | `(SRC:PPR) AND (PUBLISHER:"medRxiv") AND (TITLE:aging OR TITLE:ageing OR TITLE:"older adults") AND (FIRST_PDATE:[2026-10-27 TO 2026-12-26])` | 84 |
| Zeitschrift über ISSN | `ISSN:2662-8465 AND FIRST_PDATE:[2026-10-27 TO 2026-12-26]` | 61 |

Die erste Suche enthält auch Research Square und Preprints.org. Achtung: Europe PMC nennt teils falsche Datumsangaben, zum Beispiel 2027-11-24 für PMID 43223218.

### Feeds

| Quelle | Adresse | Sprache | Wert | Verlässlichkeit | Test |
|---|---|---|---|---|---|
| American Heart Association, Herz (neu) | `https://newsroom.heart.org/cats/heart_news.xml` | EN + ES | hoch, führte zu 3 der 12 Neuigkeiten unten | gut, aber Pressetexte: Zahlen aus der Studie nehmen | 200, 20 Einträge, bis 17.12. |
| AHA, Leitlinien (neu) | `https://newsroom.heart.org/cats/scientific_statements_guidelines.xml` | EN + ES | hoch | hoch, US-Empfehlungen | 200, 20 |
| AHA, fremdsprachig (neu) | `https://newsroom.heart.org/cats/foreign_language_news_releases.xml` | v. a. ES | hoch für den spanischen Teil | wie oben | 200, bis 17.12. |
| Science Media Center Deutschland (neu) | `https://www.sciencemediacenter.de/feed.rss` | DE | hoch: Einordnung durch Fachleute | hoch | 200, 10. Nur mit `www.`; ohne ist der Host nicht freigegeben. Alle Themen, also filtern |
| Medizin transparent (neu) | `https://medizin-transparent.at/feed/` | DE | hoch: prüft Werbeaussagen | hoch, unabhängig | 200, 10, bis 4.12. |
| Deutsches Ärzteblatt (neu) | `https://www.aerzteblatt.de/rss/news.asp` | DE | mittel: Tagesnachrichten | gut | 200, 10, bis 23.12. |
| RKI Epidemiologisches Bulletin (neu) | `https://www.rki.de/SiteGlobals/Functions/RSS/RSS-EpidBull.xml` | DE | hoch: Impfempfehlungen | hoch, Behörde | 200, 14 |
| RKI Journal of Health Monitoring (neu) | `https://www.rki.de/SiteGlobals/Functions/RSS/RSS-JoHM.xml` | DE | hoch: Gesundheitsdaten Deutschland | hoch | 200, 18, bis 16.12. |
| RKI neue Dokumente (neu) | `https://www.rki.de/SiteGlobals/Functions/RSS/RSS-neue-Dokumente.xml` | DE | niedrig, viel Beiwerk | hoch | 200, 137, bis 23.12. |
| EMA Nachrichten (neu) | `https://www.ema.europa.eu/en/news.xml` | EN | hoch | hoch, Behörde | 200, 16, bis 21.12. |
| EMA neue Arzneimittel (neu) | `https://www.ema.europa.eu/en/new-human-medicine-new.xml` | EN | mittel | hoch | 200, 9, bis 11.12. |
| ECDC (neu) | `https://www.ecdc.europa.eu/en/taxonomy/term/1307/feed` | EN | mittel: Grippe, RSV, Covid | hoch | 200, 10, bis 16.12. |
| FDA Pressemeldungen (neu) | `https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml` | EN | mittel | hoch, gilt nur für die USA | 200, 20, bis 18.12. |
| FDA MedWatch (neu) | `https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/medwatch/rss.xml` | EN | mittel: Warnungen | hoch, USA | 200, 20, bis 22.12. |
| FDA Rückrufe (neu) | `https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/recalls/rss.xml` | EN | niedrig bis mittel | hoch, USA, viele Lebensmittel | 200, 20, bis 24.12. |
| Harvard Chan School (neu) | `https://hsph.harvard.edu/feed/` | EN | niedrig, viel Internes | Pressestelle | 200, 10, bis 22.12. |
| EFSA (neu) | `https://www.efsa.europa.eu/en/all/rss` | EN | niedrig, vor allem Futtermittelzusätze | hoch | 200, 30, bis 23.12. |
| Retraction Watch | `https://retractionwatch.com/feed/` | EN | hoch: Kontrolle | gut | 200, 10, bis 23.12. |
| STAT | `https://www.statnews.com/feed/` | EN | mittel, teils Bezahlinhalt | gut, Journalismus | 200, 20, bis 24.12. |
| ScienceDaily Healthy Aging | `https://www.sciencedaily.com/rss/health_medicine/healthy_aging.xml` | EN | nur Hinweis auf Themen | niedrig: Pressetexte mit reißerischen Titeln | 200, 60, bis 25.12. |

**Empfehlung für den Anfang:** PubMed je Zeitschrift, AHA (3 Feeds), Science Media Center, Medizin transparent, RKI (EpidBull und JoHM), EMA-Nachrichten, WHO-API, ClinicalTrials.gov.

**Ohne Feed, aber als Seite erreichbar:** `https://www.cochrane.org/about-us/news`, `https://www.nice.org.uk/guidance/published?sp=on`, `https://www.iqwig.de/`, `https://english.cas.cn/`, `https://www.dge.de/`, `https://www.krebsinformationsdienst.de/`. gesundheitsinformation.de verweist nur auf eine Seitenübersicht (`/tech/atom-feed-sitemap.xml`), das ist kein Nachrichten-Feed. Cochrane-Reviews besser über PubMed: `"Cochrane Database Syst Rev"[ta]`.

## (b) Lohnt eine Freigabe

Nach Nutzen sortiert. Alle Hosts sind hier nicht freigegeben. Die Adressen stammen aus der Websuche, abgerufen habe ich keinen dieser Feeds.

| Nr. | Hostname | Grund | Stand der Adresse |
|---|---|---|---|
| 1 | `sciencemediacentre.es` | Einordnung neuer Studien auf Spanisch und Englisch, getragen von der Stiftung FECYT. Schließt die größte Lücke | Seite bietet je Thema „Suscribirse a RSS“ an. Genaue Feed-Adresse nicht belegt |
| 2 | `www.sciencemediacentre.org` | schnelle Expertenreaktionen aus Großbritannien | Seite belegt. Feed-Adresse nicht belegt, `/feed/` ist nur eine Vermutung |
| 3 | `idw-online.de` | Meldungen deutscher Forschungseinrichtungen, nach Fach oder Einrichtung wählbar. Kostenlos | belegt: `https://idw-online.de/de/rsssubscription` erzeugt den Feed. Es sind Pressetexte |
| 4 | `news.ki.se` | Karolinska-Institut, Schweden, starke Alterns- und Registerforschung | belegt: `https://news.ki.se/rss/ki-front-page-news` |
| 5 | `www.agenciasinc.es` | spanische Wissenschaftsagentur | belegt: Feeds unter `https://www.agenciasinc.es/en/feed/…` (Society, Innovation, Report). Gesundheits-Feed nicht gefunden |
| 6 | `www.gov.uk` | britische Gesundheitsbehörde UKHSA: Impfungen, Hitze, Infektionen | `https://www.gov.uk/government/organisations/uk-health-security-agency.atom`, nur über ein Feed-Verzeichnis belegt |
| 7 | `www.bundesgesundheitsministerium.de` | Gesetze und Vorsorge in Deutschland | RSS-Seite belegt: `https://www.bundesgesundheitsministerium.de/service/rss-newsfeed`. Politische Mitteilungen |
| 8 | `api.biorxiv.org` | Preprints nach Fachgebiet | belegt: `https://api.biorxiv.org/details/medrxiv/2026-12-01/2026-12-26?category=…`. Nur nötig, wenn Europe PMC nicht reicht |

Nummer 1 bis 4 bringen den größten Zugewinn. Die übrigen sind verzichtbar.

## (c) Nicht empfohlen

| Quelle | Grund |
|---|---|
| nature.com (`nataging.rss`, `nm.rss`) | **Seite lehnt automatische Abrufe ab** (503). Ersatz: PubMed |
| nia.nih.gov | **Seite lehnt automatische Abrufe ab** (405, „Human Verification“) |
| BfR `https://www.bfr.bund.de/rss/presseinformationen.xml` | zweimal 503, Grund unklar. Startseite geht. Die Feed-Adresse war geraten und ist nicht belegt |
| WHO, alter Feed `https://www.who.int/rss-feeds/news-english.xml` | antwortet, liefert aber alte Covid-Meldungen. Stattdessen die WHO-API nutzen |
| AEMPS, Spanien (`www.aemps.gob.es`) | nicht freigegeben. Laut Suchergebnis veröffentlicht die Seite seit 9.6.2026 wegen Wartung nichts Neues. Vor einer Freigabe prüfen |
| AESAN, ISCIII | nicht freigegeben, kein Feed gefunden. ISCIII-Studien über PubMed suchen |
| NEJM, Lancet, JAMA, BMJ, Springer, Wiley, Oxford, PLOS, eLife | nicht freigegeben, aber über PubMed vollständig ersetzt |
| tools.cdc.gov (MMWR-Feed) | nicht freigegeben. Ersatz: `"MMWR Morb Mortal Wkly Rep"[ta]` |
| OpenAlex | nicht freigegeben. Hat inzwischen ein Tagesbudget und einen Schlüssel, bringt hier wenig |
| MedlinePlus | nicht freigegeben. Feeds sind laut Anbieter nur für den persönlichen Gebrauch |
| Medical Xpress | überwiegend Pressetexte, kein Mehrwert zu ScienceDaily |
| Newsletter und Blogs: Peter Attia, Eric Topol, Examine, Fight Aging, LEV Foundation | nicht freigegeben. Einzelmeinungen, teils mit eigenen Angeboten. Höchstens zum Themenfinden |
| Buck Institute, AFAR, DZNE, Max-Planck-Institute, NIHR Evidence, KFF, The Conversation, NHS England, FHI (Norwegen), SSI (Dänemark), RIKEN, JST, NCGG (Japan), Maldita | nicht freigegeben, und eine Feed-Adresse konnte ich nicht belegen. Studien daraus erscheinen in PubMed. NIHR Evidence wäre inhaltlich interessant |
| EU-Studienregister CTIS, WHO-Register ICTRP, Epistemonikos, Semantic Scholar | nicht freigegeben. Für den Alltag reicht ClinicalTrials.gov |

**China, Japan, Skandinavien** laufen am besten über PubMed: `"China CDC Wkly"[ta]`, `"Natl Sci Rev"[ta]`, `"Life Metab"[ta]`, `"Geriatr Gerontol Int"[ta]` (Japan) oder `Japan[ad]`, `Sweden[ad]`, `Norway[ad]`, `Denmark[ad]`, `Finland[ad]`. Die Länderfilter habe ich nicht einzeln getestet. Drei der Neuigkeiten unten stammen aus China, Schweden und Norwegen.

## (d) Funktionierende PubMed-Kürzel

Schreibweise: `"Kürzel"[ta]`. Zahl = neue Einträge vom 27.10. bis 26.12.2026, einschließlich Kommentaren und Leserbriefen.

- **Alternsforschung:** Nat Aging 55 · Lancet Healthy Longev 46 · Geroscience 98 · Aging Cell 109 · Age Ageing 53 · J Gerontol A Biol Sci Med Sci 37 · J Am Geriatr Soc 88 · Ageing Res Rev 56 · NPJ Aging 66 · Aging (Albany NY) 21 · Exp Gerontol 63 · Maturitas 44 · J Nutr Health Aging 53 · Rejuvenation Res 1
- **Große Medizin:** N Engl J Med 203 · Lancet 218 · JAMA 314 · BMJ 410 · Nat Med 91 · Ann Intern Med 86 · JAMA Intern Med 66 · JAMA Netw Open 414 · PLoS Med 51 · BMJ Med 20 · NEJM Evid 34 · Lancet Public Health 28
- **Herz, Hirn, Bewegung, Ernährung, Schlaf:** Circulation 129 · Eur Heart J 193 · JAMA Neurol 35 · Lancet Neurol 54 · Neurology 218 · Alzheimers Dement 133 · Br J Sports Med 31 · Am J Clin Nutr 94 · Sleep 46 · Cell Metab 49 · Nat Hum Behav 37
- **Übersichten, Behörden, Bevölkerung:** Cochrane Database Syst Rev 63 · Eur J Epidemiol 17 · Euro Surveill 38 · MMWR Morb Mortal Wkly Rep 21 · Dtsch Arztebl Int 25
- **Regionen:** China CDC Wkly 42 · Natl Sci Rev 123 · Life Metab 3 · Geriatr Gerontol Int 67 · Rev Esp Cardiol (Engl Ed) 17
- **Nur mit Themenfilter, sonst zu viel:** Nat Commun 1496 · Nature 824 · Science 368

Getestete Suche, die gute Treffer brachte (letzte 60 Tage: 20):
`("N Engl J Med"[ta] OR "Lancet"[ta] OR "JAMA"[ta] OR "BMJ"[ta] OR "Nat Med"[ta] OR "Ann Intern Med"[ta] OR "JAMA Intern Med"[ta] OR "Circulation"[ta] OR "Eur Heart J"[ta] OR "PLoS Med"[ta] OR "JAMA Neurol"[ta] OR "Lancet Neurol"[ta] OR "Lancet Public Health"[ta] OR "Br J Sports Med"[ta]) AND (mortality[ti] OR dementia[ti] OR exercise[ti] OR "physical activity"[ti] OR diet*[ti] OR sleep[ti] OR vaccin*[ti] OR semaglutide[ti] OR "blood pressure"[ti]) AND (randomized controlled trial[pt] OR meta-analysis[pt] OR cohort[tiab] OR guideline[pt])`

## (e) Zwölf Neuigkeiten der letzten 60 Tage

Gelesen habe ich die Zusammenfassungen in PubMed, bei 2, 3 und 4 zusätzlich die Mitteilung der American Heart Association. **Volltexte habe ich nicht gelesen.** Vor einem Artikel über eine dieser Studien müssen Volltext, Finanzierung und bisheriger Forschungsstand geprüft werden. In den PubMed-Einträgen stand kein Hinweis auf Korrektur oder Rückzug.

1. **Blutdrucksenkung nützt auch bei niedrigem Risiko.** PMID 43084787, N Engl J Med, 51 Studien mit 357.440 Menschen.
   - Inhalt: Je 5 mmHg weniger oberer Blutdruck gab es etwa 10 % weniger schwere Herz-Kreislauf-Ereignisse, in allen Risikogruppen.
   - Vorsicht: Bei niedrigem Risiko ist der Nutzen klein (255 Menschen fünf Jahre behandeln, um ein Ereignis zu verhindern, bei hohem Risiko 38), und Kreislauf-Nebenwirkungen traten häufiger auf (12,0 gegenüber 6,5 je 1.000 Personenjahre).

2. **Statine absetzen im Alter (STREAM).** PMID 43001742, N Engl J Med, 1.880 Menschen ab 70 ohne Herz-Kreislauf-Krankheit. https://newsroom.heart.org/news/discontinuing-statins-generally-safe-for-older-adults-without-heart-disease
   - Inhalt: Absetzen war nach zwei Jahren nach der vorher festgelegten Grenze „nicht unterlegen“.
   - Vorsicht: Mit Absetzen hatten mehr Menschen einen Herzinfarkt, Schlaganfall oder Todesfall (12,7 % gegenüber 9,2 %), deshalb ist „unbedenklich“ zu stark. Niemand sollte Statine ohne ärztliches Gespräch absetzen.

3. **Neue US-Leitlinie zur Vorbeugung von Herzkrankheiten.** PMID 43165698, Circulation, 10.12.2026. https://newsroom.heart.org/news/updated-accaha-guideline-emphasizes-primary-prevention-of-heart-disease-stroke-across-the-life-course
   - Inhalt: Sie ersetzt die Fassung von 2019, beginnt schon im Kindesalter, rät zu Krafttraining an mindestens zwei Tagen pro Woche und bewertet Alkohol nicht als herzgesund.
   - Vorsicht: Sie gilt für die USA. Deutsche und europäische Empfehlungen können abweichen.

4. **Lipoprotein(a) gesenkt, aber kein Nutzen.** PMID 43001734, N Engl J Med, 8.350 Menschen mit Herz-Kreislauf-Krankheit. https://newsroom.heart.org/news/lp-a-horizon-trial-lp-a-fell-by-78-but-cardiovascular-outcomes-unexpectedly-neutral
   - Inhalt: Pelacarsen senkte Lipoprotein(a) stark, verhinderte aber keine Herzinfarkte, Schlaganfälle oder Herztode (12,3 % gegenüber 12,1 %).
   - Vorsicht: Das gilt für diesen Wirkstoff bei bereits Erkrankten. Andere Wirkstoffe werden noch geprüft. Die Studie zeigt gut, dass ein besserer Laborwert noch kein Nutzen ist.

5. **Strengere Blutdruckziele und Gedächtnis (BPROAD, China).** PMID 43020520, BMJ, 12.434 Menschen ab 50 mit Typ-2-Diabetes.
   - Inhalt: Ein Ziel unter 120 statt unter 140 mmHg senkte die Zahl von Demenz und leichter kognitiver Störung in knapp vier Jahren nicht eindeutig (HR 0,96, 0,86 bis 1,06).
   - Vorsicht: Es war eine Nebenauswertung mit recht kurzer Beobachtung. Ein späterer Nutzen ist nicht ausgeschlossen.

6. **Alkohol und Sterblichkeit (Schweden).** PMID 43112585, Ann Intern Med, 81.598 Menschen, 28 Jahre.
   - Inhalt: Menschen mit 25 bis unter 200 g Alkohol pro Woche starben seltener als Menschen mit sehr wenig Alkohol, aber auch wer nie trank, hatte eine niedrigere Sterblichkeit als diese Gruppe.
   - Vorsicht: Beobachtungsstudie mit Selbstauskunft. Vergleichsgruppe waren Wenigtrinkende, nicht Nichttrinkende, und Kranke trinken oft weniger. Kein Grund, mit Alkohol anzufangen.

7. **Krafttraining und Knochenbrüche (Südkorea).** PMID 43085802, Br J Sports Med, 2,08 Millionen Menschen ab 50.
   - Inhalt: Wer Kraft und Ausdauer trainierte, hatte seltener Hüftbrüche als Inaktive (HR 0,59), und Krafttraining hing stärker mit weniger Brüchen zusammen als Ausdauer allein.
   - Vorsicht: Beobachtungsstudie mit Selbstauskunft und 3,4 Jahren Dauer. Gesündere Menschen trainieren eher.

8. **Bewegungscoaching am Telefon (ComeBACK, Australien).** PMID 43052007, BMJ, 512 Menschen mit Gehproblemen, im Mittel 69 Jahre.
   - Inhalt: Sechs Monate Telefoncoaching brachten 931 Schritte mehr am Tag als die Warteliste, Textnachrichten allein keinen eindeutigen Vorteil.
   - Vorsicht: Gemessen wurden Schritte. Ob weniger Stürze oder Krankheiten folgen, zeigt dieses Ergebnis nicht. Die Teilnehmenden wussten, in welcher Gruppe sie waren.

9. **Training bei Vorhofflimmern (NEXAF, Norwegen).** PMID 43126528, BMJ, 295 Menschen.
   - Inhalt: Ein Jahr Training senkte die Zeit mit Vorhofflimmern im Mittel auf 3,9 % gegenüber 7,1 %.
   - Vorsicht: Die Lebensqualität besserte sich nicht stärker als ohne Training. Betroffene sollten ein Programm ärztlich absprechen.

10. **Pflanzliche Ernährung und stark verarbeitete Lebensmittel (USA).** PMID 43181251, Eur Heart J, 203.275 Menschen.
    - Inhalt: Gesunde pflanzliche Ernährung hing mit weniger Herzkrankheiten zusammen, ungesunde mit mehr, jeweils unabhängig vom Anteil stark verarbeiteter Lebensmittel.
    - Vorsicht: Beobachtungsstudie an Gesundheitsberufen. Die Verarbeitung wurde laut Autoren nur ungenau erfasst, das ist kein Freibrief für Fertigprodukte.

11. **Muskelschutz bei der Abnehmspritze (COURAGE).** PMID 43014326, Lancet, Phase 2, 975 Menschen mit Adipositas.
    - Inhalt: Mit Semaglutid allein sank die fettfreie Masse in 26 Wochen um 6,6 %, mit dem Antikörper Trevogrumab um etwa 3 Prozentpunkte weniger.
    - Vorsicht: Ob Menschen dadurch kräftiger oder beweglicher bleiben, ist offen. Das Kombinationsmittel mit Garetosmab war schlechter verträglich. Durchschnittsalter 49 Jahre.

12. **Rapamycin und verwandte Mittel: Übersicht.** PMID 43123800, J Drugs Dermatol, 5 Studien mit 2.294 Menschen ab 40.
    - Inhalt: Impfantwort und Atemwegsinfekte besserten sich, Nebenwirkungen waren insgesamt nicht häufiger.
    - Vorsicht: Wenige, sehr verschiedene Studien, Literatursuche nur bis März 2025. Ein längeres oder gesünderes Leben wurde nicht gezeigt. „Sicher“ im Fazit geht über die Daten hinaus.

### Reserve, ebenfalls gelesen

- 43192594, Lancet Public Health: Ungünstige Ernährung trug 2023 rechnerisch zu 13,8 % der Todesfälle ab 25 bei. Modellrechnung mit großer Spanne (5,8 bis 20,2 %).
- 43223218, Lancet Healthy Longev: RSV-Impfung in US-Pflegeheimen, 69 % weniger nachgewiesene Infektionen. Beobachtungsstudie bei Veteranen.
- 43139054, Lancet Healthy Longev (PURE, 25 Länder): Höheres Wohlbefinden hing mit niedrigerer Sterblichkeit zusammen. Ursache und Wirkung offen.
- 42971235, Lancet Healthy Longev: Nach Absetzen von Statinen mehr Krankenhausaufenthalte, bei schwerer Gebrechlichkeit nicht. Beobachtungsstudie, passt als Gegenstück zu Nummer 2. Heftdatum Oktober 2026.
- 43138491, Age Ageing (HYPE, Schweiz): Begleitetes Ausschleichen von Schlafmitteln gelang bei 60,5 % gegenüber 23,5 %. Kleine Studie, 130 Menschen, ungleiche Gruppen.
- 43108156, Nat Commun (China): Frei verkäufliche Hörgeräte halfen mit fachlicher Unterstützung besser als allein eingestellt.
- 43077409, PLoS Med (Schweden): Niedrige Vitamin-D-Werte könnten vor allem im Sommer aussagekräftig sein. Beobachtungsstudie.
- 43171364, PLoS Pathog: Übersicht zu Gürtelrose-Impfung und Demenz. Zusammenhang ja, Beweis nein. Zwei randomisierte Studien laufen.
- 43230324, Cureus: Übersicht zur Lücke zwischen Werbung und Belegen bei Senolytika, NAD+ und Alterstests. Thematisch sehr passend, aber eine erzählende Übersicht.
