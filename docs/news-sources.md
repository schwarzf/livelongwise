# Seiten für Neuigkeiten und Trends

`npm run radar -- 14` zeigt neue Studien aus großen Fachzeitschriften, der Alternsforschung, China und den USA, dazu laufende Studien, Preprints, Behörden und Trends der letzten 14 Tage. Das Skript liest nur.

PubMed trägt die Studienart (`[pt]`) oft erst Wochen später ein. Das Radar sucht deshalb zusätzlich nach Wörtern wie „randomised“. Im Test vom 2026-12-26 fand das bei drei Zeitschriften 28 statt 4 neue Arbeiten.

## Wofür welche Seite zählt

| Stufe | Seiten | Wofür |
|---|---|---|
| Belege | PubMed, PubMed Central, Europe PMC, Cochrane, AWMF-Leitlinien, NICE, IQWiG, gesundheitsinformation.de | Gesundheitsaussagen |
| Behörden | RKI, BfR, DGE, gesund.bund.de, Krebsinformationsdienst, WHO, ECDC, EFSA, EMA, CDC, FDA | Empfehlungen, Warnungen, Rückrufe. US-Empfehlungen können von deutschen abweichen, dann beide nennen |
| China | PubMed mit `China[ad]`, China CDC Weekly, Gesundheitskommission (en.nhc.gov.cn), Akademie der Wissenschaften (english.cas.cn), ChinaXiv, Studienregister ChiCTR | neue Forschung. ChinaXiv enthält Preprints |
| USA | PubMed mit `USA[ad]`, American Heart Association (newsroom.heart.org), Harvard Chan School (hsph.harvard.edu), ClinicalTrials.gov | neue Forschung, laufende Studien |
| Fachzeitschriften | PubMed mit Kürzel, zum Beispiel `"Nat Aging"[ta]`, `"Lancet Healthy Longev"[ta]`, `"N Engl J Med"[ta]`. Verlagsseiten sind nicht nötig | neue Originalstudien |
| Preprints | medRxiv, bioRxiv (über Europe PMC) | nur als „noch nicht begutachtet“ kennzeichnen, nie als einziger Beleg |
| Nachrichten | Ärzteblatt, Science Media Center (Deutschland, Großbritannien, Spanien), Karolinska-Institut, Medizin transparent, STAT, ScienceDaily, South China Morning Post, Sixth Tone, Google Trends | zeigen nur, was aktuell ist |
| Branche und Szene | Longevity.Technology, Lifespan.io | Trends. Oft mit Geschäftsinteresse, deshalb immer die Originalstudie lesen |
| Kontrolle | Retraction Watch | zurückgezogene Studien |

Welche Quellen am 2026-12-26 getestet wurden und was sie taugen, steht in `research/radar/2026-12-26-quellen-und-neuigkeiten.md`.

## Regeln

- Eine einzelne neue Studie nie ohne den bisherigen Forschungsstand darstellen.
- Bei Studien aus nur einem Land sagen, ob sich das Ergebnis übertragen lässt. Ernährung, Rauchen, Körpergewicht und Versorgung unterscheiden sich.
- Pressemitteilungen übertreiben oft. Zahlen nur aus der Studie übernehmen.
- Seiten, die automatische Abrufe ablehnen, nicht umgehen. Stand 2026-12-26 lehnen ab: nih.gov, nia.nih.gov, eurekalert.org, nature.com. Nicht erreichbar waren chinacdc.cn und supercentenarians.org.
