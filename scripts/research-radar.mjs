// Neue Forschung und Trends aus China, den USA und weltweit.
// npm run radar -- 14          Zeitraum in Tagen, liest nur
// npm run radar -- 14 --save   merkt sich die gezeigten Studien, damit am nächsten Tag nur neue erscheinen
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const subject = '(longevity[ti] OR lifespan[ti] OR healthspan[ti] OR aging[ti] OR ageing[ti] OR "older adults"[ti] OR mortality[ti] OR dementia[ti] OR "physical activity"[ti] OR exercise[ti] OR diet*[ti] OR sleep[ti] OR "blood pressure"[ti])';
// PubMed vergibt die Studienart [pt] oft erst Wochen später. Deshalb zusätzlich Wörter aus Titel und Zusammenfassung.
const strong = '(meta-analysis[pt] OR systematic review[pt] OR randomized controlled trial[pt] OR cohort[ti] OR randomi*[tiab] OR trial[ti] OR meta-analysis[tiab])';
const journals = (names) => `(${names.map((name) => `"${name}"[ta]`).join(' OR ')})`;
// Für die Themen unserer Artikel zählen nur starke Studienarten, ohne Kinder, Tiere und bloße Studienpläne.
const firm = '(meta-analysis[pt] OR meta-analysis[ti] OR systematic review[ti] OR randomized[ti] OR randomised[ti] OR guideline[pt]) NOT (child*[ti] OR adolescen*[ti] OR rats[ti] OR mice[ti] OR protocol[ti])';
const own = (words) => `(${words.map((word) => `"${word}"[ti]`).join(' OR ')}) AND ${firm}`;
export const searches = [
  { name: 'Unsere Themen: Bewegung und Kraft', term: own(['physical activity', 'exercise', 'resistance training', 'strength training', 'walking', 'sedentary', 'falls', 'sarcopenia']) },
  { name: 'Unsere Themen: Ernährung und Gewicht', term: own(['diet', 'dietary', 'vegan', 'vegetarian', 'plant-based', 'ultra-processed', 'fasting', 'protein intake', 'waist circumference', 'weight loss']) },
  { name: 'Unsere Themen: Schlaf, Alkohol, Rauchen', term: own(['sleep', 'insomnia', 'alcohol', 'smoking', 'nicotine', 'vaping']) },
  { name: 'Unsere Themen: Herz und Stoffwechsel', term: own(['blood pressure', 'hypertension', 'cholesterol', 'cardiovascular prevention', 'prediabetes', 'salt', 'sodium', 'potassium']) },
  { name: 'Unsere Themen: Gehirn und Seele', term: own(['dementia', 'cognitive decline', 'loneliness', 'social isolation', 'stress', 'mindfulness', 'hearing aids', 'depressive symptoms']) },
  { name: 'Große Fachzeitschriften', term: `${journals(['N Engl J Med', 'Lancet', 'JAMA', 'BMJ', 'Nat Med', 'Ann Intern Med', 'JAMA Intern Med', 'Circulation', 'Eur Heart J', 'PLoS Med', 'JAMA Neurol', 'Lancet Neurol', 'Lancet Public Health', 'Br J Sports Med'])} AND (${subject} OR vaccin*[ti] OR cholesterol[ti] OR statin*[ti] OR obesity[ti] OR screening[ti]) AND (${strong} OR guideline[pt])` },
  { name: 'Alternsforschung, Fachzeitschriften', term: `${journals(['Nat Aging', 'Lancet Healthy Longev', 'Geroscience', 'Aging Cell', 'Age Ageing'])} AND ${strong}` },
  { name: 'Cochrane', term: `"Cochrane Database Syst Rev"[ta] AND (older[tiab] OR ageing[tiab] OR exercise[tiab] OR prevention[ti] OR mortality[tiab])` },
  { name: 'China', term: `${subject} AND ${strong} AND China[ad]` },
  { name: 'USA', term: `${subject} AND ${strong} AND (USA[ad] OR "United States"[ad])` },
  { name: 'Weltweit, Alternsforschung', term: `(longevity[ti] OR healthspan[ti] OR "biological age"[ti] OR centenarian*[ti]) AND humans[mh:noexp]` },
];
export const feeds = [
  { name: 'Google Trends Deutschland', url: 'https://trends.google.com/trending/rss?geo=DE' },
  { name: 'Google Trends USA', url: 'https://trends.google.com/trending/rss?geo=US' },
  { name: 'Science Media Center Deutschland', url: 'https://www.sciencemediacenter.de/feed.rss' },
  { name: 'Science Media Centre Großbritannien', url: 'https://www.sciencemediacentre.org/feed/' },
  { name: 'Science Media Centre Spanien', url: 'https://sciencemediacentre.es/en/rss.xml' },
  { name: 'Karolinska-Institut', url: 'https://news.ki.se/rss/ki-front-page-news' },
  { name: 'Medizin transparent', url: 'https://medizin-transparent.at/feed/' },
  { name: 'Deutsches Ärzteblatt', url: 'https://www.aerzteblatt.de/rss/news.asp' },
  { name: 'RKI, Epidemiologisches Bulletin', url: 'https://www.rki.de/SiteGlobals/Functions/RSS/RSS-EpidBull.xml' },
  { name: 'RKI, Journal of Health Monitoring', url: 'https://www.rki.de/SiteGlobals/Functions/RSS/RSS-JoHM.xml' },
  { name: 'Europäische Arzneimittel-Agentur', url: 'https://www.ema.europa.eu/en/news.xml' },
  { name: 'American Heart Association', url: 'https://newsroom.heart.org/cats/heart_news.xml' },
  { name: 'American Heart Association, Leitlinien', url: 'https://newsroom.heart.org/cats/scientific_statements_guidelines.xml' },
  { name: 'American Heart Association, Spanisch', url: 'https://newsroom.heart.org/cats/foreign_language_news_releases.xml' },
  { name: 'ScienceDaily, Healthy Aging', url: 'https://www.sciencedaily.com/rss/health_medicine/healthy_aging.xml' },
  { name: 'STAT News', url: 'https://www.statnews.com/feed/' },
  { name: 'Longevity.Technology (Branche)', url: 'https://longevity.technology/feed/' },
  { name: 'Lifespan.io (Szene)', url: 'https://lifespan.io/feed/' },
  { name: 'South China Morning Post, China', url: 'https://www.scmp.com/rss/4/feed' },
  { name: 'Retraction Watch', url: 'https://retractionwatch.com/feed/' },
];

/** Schnittstellen mit JSON-Antwort. `list` macht daraus Zeilen. */
export const apis = [
  {
    name: 'Weltgesundheitsorganisation',
    url: () => 'https://www.who.int/api/news/newsitems?%24top=10&%24orderby=PublicationDateAndTime%20desc&%24select=Title,PublicationDateAndTime',
    list: (data) => data.value.map((item) => `${item.PublicationDateAndTime.slice(0, 10)} ${item.Title}`),
  },
  {
    name: 'ClinicalTrials.gov: laufende Studien zu Langlebigkeit, zuletzt geändert',
    url: () => 'https://clinicaltrials.gov/api/v2/studies?query.titles=healthspan+OR+longevity+OR+aging+OR+ageing&filter.overallStatus=RECRUITING,NOT_YET_RECRUITING,ACTIVE_NOT_RECRUITING&sort=LastUpdatePostDate:desc&pageSize=10&fields=NCTId,BriefTitle,OverallStatus',
    list: (data) => data.studies.map(({ protocolSection: p }) => `${p.identificationModule.nctId} ${p.identificationModule.briefTitle} (${p.statusModule.overallStatus})`),
  },
  {
    name: 'Preprints über Europe PMC (NICHT begutachtet)',
    url: (days) => {
      const day = (ago) => new Date(Date.now() - ago * 864e5).toISOString().slice(0, 10);
      const query = `(SRC:PPR) AND (TITLE:healthspan OR TITLE:longevity OR TITLE:"biological age" OR TITLE:"healthy aging") AND (FIRST_PDATE:[${day(days)} TO ${day(0)}])`;
      return `https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=10&sort=P_PDATE_D%20desc&query=${encodeURIComponent(query)}`;
    },
    list: (data) => data.resultList.result.map((item) => `${item.doi ?? item.id} ${item.title}`),
  },
];

/** Merkliste: je Zeile PMID und Tag. Nach 60 Tagen fällt ein Eintrag heraus, dann liegt er außerhalb jedes Zeitraums. */
export const remember = (list, ids, today) => {
  const oldest = new Date(Date.parse(today) - 60 * 864e5).toISOString().slice(0, 10);
  const kept = new Map(list.split('\n').filter(Boolean).map((line) => line.split(' ')));
  for (const id of ids) if (!kept.has(id)) kept.set(id, today);
  return [...kept].filter(([, day]) => day >= oldest).map((entry) => `${entry.join(' ')}\n`).join('');
};

const plain = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** Titel eines RSS-Feeds, ohne den Titel des Feeds selbst. */
export const titles = (xml, max = 8) =>
  [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)].slice(0, max).map(([item]) => plain(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '')).filter(Boolean);

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Antwort ${res.status}`);
  return res;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const days = Number(process.argv[2] ?? 14);
  if (!Number.isInteger(days) || days < 1) throw new Error('Zeitraum in Tagen angeben, zum Beispiel 14');
  const file = new URL('../research/radar/seen.txt', import.meta.url);
  const list = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const seen = new Set(list.split('\n').map((line) => line.split(' ')[0]));
  const shown = [];
  for (const { name, term } of searches) {
    console.log(`\n## PubMed: ${name}, letzte ${days} Tage`);
    try {
      const query = new URLSearchParams({ db: 'pubmed', retmode: 'json', retmax: '200', sort: 'relevance', datetype: 'edat', reldate: String(days), term });
      const found = (await (await get(`${base}/esearch.fcgi?${query}`)).json()).esearchresult;
      await wait(400);
      const fresh = found.idlist.filter((id) => !seen.has(id));
      const next = fresh.slice(0, 10);
      console.log(`${found.count} Treffer, ${fresh.length} noch nicht gezeigt`);
      if (next.length) {
        const { result } = await (await get(`${base}/esummary.fcgi?db=pubmed&retmode=json&id=${next.join(',')}`)).json();
        for (const id of result.uids) {
          console.log(`- ${id} ${result[id].source}: ${plain(result[id].title)}`);
          seen.add(id);
          shown.push(id);
        }
        await wait(400);
      }
    } catch (error) { console.log(`Nicht erreichbar: ${error.message}`); }
  }
  if (process.argv.includes('--save')) writeFileSync(file, remember(list, shown, new Date().toISOString().slice(0, 10)));
  const attempt = async (name, load) => {
    try { return { name, list: await load() }; } catch (error) { return { name, error: error.message }; }
  };
  const news = await Promise.all([
    ...apis.map(({ name, url, list }) => attempt(name, async () => list(await (await get(url(days))).json()).map(plain))),
    ...feeds.map(({ name, url }) => attempt(name, async () => titles(await (await get(url)).text()))),
  ]);
  for (const { name, list, error } of news) {
    console.log(`\n## ${name}`);
    console.log(error ? `Nicht erreichbar: ${error}` : list.map((t) => `- ${t}`).join('\n') || 'Keine Einträge');
  }
}
