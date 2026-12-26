// Neue Forschung und Trends aus China, den USA und weltweit. Liest nur, ändert nichts.
// npm run radar -- 14   (Zeitraum in Tagen)
import { pathToFileURL } from 'node:url';

const base = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const subject = '(longevity[ti] OR lifespan[ti] OR healthspan[ti] OR aging[ti] OR ageing[ti] OR "older adults"[ti] OR mortality[ti] OR dementia[ti] OR "physical activity"[ti] OR exercise[ti] OR diet*[ti] OR sleep[ti] OR "blood pressure"[ti])';
const strong = '(meta-analysis[pt] OR systematic review[pt] OR randomized controlled trial[pt] OR cohort[ti])';
export const searches = [
  { name: 'China', term: `${subject} AND ${strong} AND China[ad]` },
  { name: 'USA', term: `${subject} AND ${strong} AND (USA[ad] OR "United States"[ad])` },
  { name: 'Weltweit, Alternsforschung', term: `(longevity[ti] OR healthspan[ti] OR "biological age"[ti] OR centenarian*[ti]) AND humans[mh:noexp]` },
];
export const feeds = [
  { name: 'Google Trends Deutschland', url: 'https://trends.google.com/trending/rss?geo=DE' },
  { name: 'Google Trends USA', url: 'https://trends.google.com/trending/rss?geo=US' },
  { name: 'ScienceDaily, Healthy Aging', url: 'https://www.sciencedaily.com/rss/health_medicine/healthy_aging.xml' },
  { name: 'STAT News', url: 'https://www.statnews.com/feed/' },
  { name: 'Longevity.Technology (Branche)', url: 'https://longevity.technology/feed/' },
  { name: 'Lifespan.io (Szene)', url: 'https://lifespan.io/feed/' },
  { name: 'South China Morning Post, China', url: 'https://www.scmp.com/rss/4/feed' },
  { name: 'Retraction Watch', url: 'https://retractionwatch.com/feed/' },
];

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
  for (const { name, term } of searches) {
    console.log(`\n## PubMed: ${name}, letzte ${days} Tage`);
    try {
      const query = new URLSearchParams({ db: 'pubmed', retmode: 'json', retmax: '12', sort: 'relevance', datetype: 'edat', reldate: String(days), term });
      const found = (await (await get(`${base}/esearch.fcgi?${query}`)).json()).esearchresult;
      await wait(400);
      console.log(`${found.count} Treffer`);
      if (found.idlist.length) {
        const { result } = await (await get(`${base}/esummary.fcgi?db=pubmed&retmode=json&id=${found.idlist.join(',')}`)).json();
        for (const id of result.uids) console.log(`- ${id} ${result[id].source}: ${plain(result[id].title)}`);
        await wait(400);
      }
    } catch (error) { console.log(`Nicht erreichbar: ${error.message}`); }
  }
  const news = await Promise.all(feeds.map(async (feed) => {
    try { return { ...feed, list: titles(await (await get(feed.url)).text()) }; } catch (error) { return { ...feed, error: error.message }; }
  }));
  for (const { name, list, error } of news) {
    console.log(`\n## ${name}`);
    console.log(error ? `Nicht erreichbar: ${error}` : list.map((t) => `- ${t}`).join('\n') || 'Keine Einträge');
  }
}
