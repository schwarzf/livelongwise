// Zählt Seitenaufrufe bei GoatCounter, siehe Datenschutzerklärung.
// Bewusst statt count.js: sendet nur Pfad, Titel und Herkunfts-Domain, liest keine Bildschirmgröße und speichert nichts.
// Nur Seiten mit kanonischer Adresse zählen, also nicht Impressum, Datenschutz, Platzhalter und Fehlerseite.
const page = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
const nav = navigator as Navigator & { globalPrivacyControl?: boolean };

if (page && new URL(page.href).host === location.host && nav.doNotTrack !== '1' && !nav.globalPrivacyControl) {
  const query = new URLSearchParams({ p: new URL(page.href).pathname, t: document.title });
  if (document.referrer) {
    const from = new URL(document.referrer);
    if (from.host !== location.host) query.set('r', from.origin);
  }
  query.set('rnd', Math.random().toString(36).slice(2, 7)); // gegen Zwischenspeichern
  const pixel = new Image();
  pixel.referrerPolicy = 'no-referrer';
  pixel.src = `https://florianschwarz.goatcounter.com/count?${query}`;
}
