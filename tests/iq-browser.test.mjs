// Spielt den IQ-Test in der gebauten Website durch und prüft, dass nichts gespeichert oder gesendet wird.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { origin, launch, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const url = { de: `${origin}/de/iq-test/`, en: `${origin}/en/iq-test/`, es: `${origin}/es/test-de-ci/` };

async function begin(page, age = '40') {
  await page.selectOption('#iq-age', age);
  await page.click('#iq-start');
}
/** Beantwortet alle Aufgaben; `pick` liefert die Option (0 ist richtig) oder null zum Überspringen. */
async function solve(page, pick) {
  for (let i = 0; i < 24; i++) {
    const option = pick(i);
    if (option !== null) await page.click(`[data-option="${option}"]`);
    await page.click('[data-go=next]');
  }
}
const iq = (page) => page.innerText('.iq-score strong');

test('IQ-Test ist überall in der Kopfzeile und auf Startseite und Artikeln groß verlinkt', async () => {
  const { context, page } = await visitor(browser);
  for (const [path, target] of [['/de/', url.de], ['/en/', url.en], ['/es/', url.es], ['/de/schlaf/', url.de], ['/de/impressum/', url.de]]) {
    await page.goto(origin + path);
    assert.equal(await page.locator('header .test-link:visible').count(), 2, path);
    // Beide Tests sehen im Kopf gleich aus.
    const looks = await page.locator('header .test-link').evaluateAll((links) => links.map((a) => { const c = getComputedStyle(a); return [c.backgroundColor, c.color, c.fontSize, c.fontWeight, c.padding, a.offsetHeight].join(); }));
    assert.equal(new Set(looks).size, 1, path);
    if (!path.includes('impressum')) assert.ok(await page.isVisible(`.promo .button[href="${new URL(target).pathname}"]`), path);
    await page.click('header .test-link >> nth=1');
    assert.equal(page.url(), target);
  }
  await context.close();
});

test('Altersgruppe ist Pflicht, der Rest freiwillig, der Speicherhinweis ist sichtbar', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  assert.match(await page.innerText('.private'), /Nichts wird gespeichert/);
  await page.click('#iq-start');
  assert.match(await page.innerText('#iq-error'), /Altersgruppe/);
  assert.equal(await page.isVisible('.quiz'), false);
  await begin(page);
  assert.ok(await page.isVisible('.quiz'));
  await context.close();
});

for (const lang of ['de', 'en', 'es']) test(`Ganzer Durchlauf (${lang}): Ergebnis, Link, nichts gespeichert oder gesendet`, async () => {
  const { context, page, external, errors, requests } = await visitor(browser);
  await page.goto(url[lang]);
  await page.waitForLoadState('networkidle');
  const before = requests.length;
  await begin(page);
  // Je Bereich (Muster, Zahlen, Logik, Raum): Muster alle richtig, Raum alle falsch, Rest zur Hälfte.
  await solve(page, (i) => [0, i < 12 ? 0 : 1, i < 12 ? 0 : 1, 1][i % 4]);
  assert.equal(await iq(page), '97');
  const text = await page.innerText('.result');
  assert.match(text, { de: /12 von 24 richtig/, en: /12 of 24 correct/, es: /12 de 24 correctas/ }[lang]);
  assert.match(text, { de: /nicht an einer Vergleichsgruppe geeicht/, en: /not been calibrated/, es: /no está calibrado/ }[lang]);
  assert.match(text, { de: /40 bis 49/, en: /40 to 49/, es: /De 40 a 49/ }[lang]);
  const [strong, weak] = await page.locator('.profile > div').allInnerTexts();
  assert.match(strong, { de: /Muster/, en: /Patterns/, es: /Patrones/ }[lang]);
  assert.match(weak, { de: /Räumliches Denken/, en: /Spatial thinking/, es: /Pensamiento espacial/ }[lang]);
  assert.equal(await page.innerText('.share:not(.dare) .link'), `${url[lang]}#e=40-6.3.3.0`);
  assert.deepEqual(await page.locator('.result a[href^="https://doi.org"]').evaluateAll((all) => all.map((a) => a.target)), ['_blank']);
  // Auflösung: genau die 12 falschen Aufgaben, jede mit eigener Antwort, Lösung und Erklärung.
  await page.click('[data-do=solutions]');
  assert.equal(await page.locator('.solutions li').count(), 12);
  assert.equal(await page.locator('.solutions .right dd').count(), 12);
  const task = await page.locator('.solutions li').filter({ hasText: '14' }).filter({ hasText: '4, 9, 6, 11, 8' }).innerText();
  assert.match(task, { de: /Deine Antwort\s+5\s+Richtig\s+13\s+[\s\S]*8 \+ 5 = 13/, en: /Your answer\s+5\s+Correct\s+13\s+[\s\S]*8 \+ 5 = 13/, es: /Tu respuesta\s+5\s+Correcto\s+13\s+[\s\S]*8 \+ 5 = 13/ }[lang]);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390);

  assert.equal(requests.length, before, 'Test sendet Anfragen');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(await page.evaluate(() => indexedDB.databases()), []);
  assert.deepEqual(await context.cookies(), []);
  assert.ok(external.every((u) => u.host === 'livelongwise-zaehler.florian-schwarz2.workers.dev' && !u.href.includes('e%3D')));
  assert.deepEqual(errors, []);
  await page.reload();
  assert.equal(await page.isVisible('.result'), false);
  assert.equal(await page.inputValue('#iq-age'), '');
  await context.close();
});

test('Geteilter Link zeigt das Ergebnis, verrät es aber keinem Server', async () => {
  const { context, page, requests } = await visitor(browser);
  await page.goto(`${url.en}#e=60-6.6.6.6`);
  assert.equal(await iq(page), '135');
  assert.match(await page.innerText('.result'), /Shared result[\s\S]*60 to 69[\s\S]*not been calibrated[\s\S]*Correct answers per area[\s\S]*same in all four areas/);
  await page.goto('about:blank');
  await page.goto(`${url.de}#e=40-6.3.3.0`);
  assert.match(await page.innerText('.result'), /Stärken[\s\S]*Du erkennst Regeln[\s\S]*Schwächen[\s\S]*Merk dir/);
  assert.equal(await page.locator('.solutions').count(), 0, 'Geteiltes Ergebnis verrät Lösungen');
  await page.goto('about:blank');
  await page.goto(`${url.en}#e=60-6.6.6.6`);
  assert.ok(requests.every((r) => !decodeURIComponent(r).includes('6.6.6.6')), 'Ergebnis steckt in einer Anfrage');
  await page.click('[data-do=again]');
  assert.equal(page.url(), url.en);
  assert.ok(await page.isVisible('#iq-start'));
  await context.close();
});

test('Ungültiger Link zeigt den Start und führt keinen Code aus', async () => {
  const { context, page, errors } = await visitor(browser);
  await page.goto(`${url.de}#e=40-9.9.9.9<img src=x onerror=alert(1)>`);
  assert.ok(await page.isVisible('#iq-start'));
  assert.equal(await page.locator('main img[src=x]').count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Nach 10 Minuten wird automatisch ausgewertet', async () => {
  const { context, page } = await visitor(browser);
  await page.clock.install();
  await page.goto(url.de);
  await begin(page);
  await page.click('[data-option="0"]');
  await page.clock.runFor(9 * 60_000 + 58_000);
  assert.ok(await page.isVisible('.quiz'));
  assert.match(await page.innerText('[role=timer]'), /^0:0/);
  await page.clock.runFor(3_000);
  assert.match(await page.innerText('.result'), /Die Zeit ist um[\s\S]*1 von 24 richtig[\s\S]*weniger als die Hälfte[\s\S]*Auflösung[\s\S]*23 von 24[\s\S]*nicht beantwortet/);
  await context.close();
});

test('Antworten bleiben beim Zurückgehen erhalten, Tastatur reicht zur Bedienung', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  await page.selectOption('#iq-age', '70');
  await page.focus('#iq-start');
  await page.keyboard.press('Enter');
  await page.focus('[data-option="2"]');
  await page.keyboard.press('Space');
  await page.click('[data-go=next]');
  await page.click('[data-go=back]');
  assert.equal(await page.getAttribute('[data-option="2"]', 'aria-pressed'), 'true');
  await page.click('[data-jump="23"]');
  assert.equal(await page.innerText('[data-go=next]'), 'Auswerten');
  await context.close();
});

for (const [age, name] of [['00', 'Unter 14'], ['14', '14 bis 17']]) test(`${name}: Das Ergebnis warnt, dass die Zahl für Erwachsene gerechnet ist`, async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  assert.equal(await page.innerText(`#iq-age option[value="${age}"]`), name);
  await begin(page, age);
  await solve(page, () => 0);
  const own = await page.innerText('.result');
  assert.match(own, /alle 24 Aufgaben richtig/);
  assert.match(own, /Du bist unter 18[\s\S]*Frag deine Eltern/);
  assert.doesNotMatch(own, /Erwachsenenalter/);
  assert.equal(await page.innerText('.share:not(.dare) .link'), `${url.de}#e=${age}-6.6.6.6`);
  await page.goto('about:blank');
  await page.goto(`${url.de}#e=${age}-3.3.3.3`);
  assert.match(await page.innerText('.result'), new RegExp(`Altersgruppe: ${name}[\\s\\S]*Diese Person ist unter 18`));
  await context.close();
});

test('Offene Aufgaben: Hinweis vor dem Auswerten, Rückfrage vor dem Verwerfen', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  await begin(page);
  assert.equal(await page.locator('.open-tasks').isVisible(), false);
  await page.click('[data-option="0"]');
  await page.click('[data-jump="23"]');
  await page.click('[data-option="0"]');
  assert.match(await page.innerText('.open-tasks'), /Offene Aufgaben: 22/);
  await page.click('[data-go=open]');
  assert.match(await page.innerText('#iq-count'), /2/);
  await page.click('[data-jump="23"]');
  await page.click('[data-go=next]');
  const asked = [];
  const answer = (accept) => page.once('dialog', (d) => { asked.push(d.message()); return accept ? d.accept() : d.dismiss(); });
  answer(false);
  await page.click('[data-do=again]');
  assert.ok(await page.isVisible('.solutions'));
  answer(true);
  await page.click('[data-do=again]');
  assert.ok(await page.isVisible('#iq-start'));
  assert.equal(asked.length, 2);
  assert.match(asked[0], /verloren/);
  await context.close();
});

test('Mitten im Test fragt der Browser vor dem Verlassen nach, danach nicht mehr', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.en);
  const guarded = () => page.evaluate(() => !dispatchEvent(new Event('beforeunload', { cancelable: true })));
  assert.equal(await guarded(), false);
  await begin(page);
  assert.equal(await guarded(), true);
  await page.click('[data-jump="23"]');
  await page.click('[data-go=next]');
  assert.equal(await guarded(), false);
  await context.close();
});

test('„Zum Inhalt springen“ verwirft weder einen laufenden Test noch ein Ergebnis', async () => {
  const { context, page } = await visitor(browser);
  const skip = async () => { await page.focus('.skip'); await page.keyboard.press('Enter'); await page.waitForURL(/#main$/); };
  await page.goto(url.de);
  await begin(page);
  await skip();
  assert.ok(await page.isVisible('[data-option="0"]'));
  await solve(page, () => 0);
  await skip();
  assert.ok(await page.isVisible('.iq-score'));
  await page.goto(`${origin}/de/biologisches-alter-test/`);
  await page.selectOption('#bio-age', '50');
  await page.click('#bio-start');
  await skip();
  assert.ok(await page.isVisible('[data-option="0"]'));
  await context.close();
});

test('Beispiele und Fragen stören den laufenden Test nicht, Schwächen führen zur passenden Übung', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  assert.ok(await page.isVisible('.faq') && await page.isVisible('.examples'));
  await page.selectOption('#iq-age', '30');
  await page.click('#iq-start');
  assert.equal(await page.locator('.faq:visible, .examples:visible, .refs:visible').count(), 0);
  // Nur Logik richtig: Zahlen und Muster sind Schwächen.
  for (let i = 0; i < 24; i++) {
    if (i % 4 === 2) await page.click('[data-option="0"]');
    await page.click('[data-go=next]');
  }
  assert.ok(await page.isVisible('.faq'));
  assert.deepEqual(await page.locator('.profile a').evaluateAll((l) => l.map((a) => a.getAttribute('href'))), ['/de/iq-muster-ueben/', '/de/zahlenreihen-ueben/']);
  await context.close();
});

for (const [lang, texts] of Object.entries({
  de: { rival: /Schaffst du mehr[\s\S]*10 von 24/, message: 'Ich habe 12 von 24 Aufgaben im IQ-Test geschafft. Schaffst du mehr?', won: /Gewonnen! Dein Vorsprung: 2\./ },
  en: { rival: /Can you beat that[\s\S]*10 of 24/, message: 'I solved 12 of 24 tasks in the IQ test. Can you beat that?', won: /You win! Your lead: 2\./ },
  es: { rival: /Puedes superarlo[\s\S]*10 de 24/, message: 'He resuelto 12 de 24 ejercicios en el test de CI. ¿Puedes superarlo?', won: /¡Has ganado! Tu ventaja: 2\./ },
})) test(`Herausforderung (${lang}): Gegner beim Start, Vergleich danach, nichts gespeichert oder gesendet`, async () => {
  const { context, page, external, requests, errors } = await visitor(browser);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(`${url[lang]}#v=1.4.3.2`);
  assert.match(await page.innerText('#iq-rival'), texts.rival);
  await page.waitForLoadState('networkidle');
  const before = requests.length;
  await begin(page);
  await solve(page, (i) => [0, i < 12 ? 0 : 1, i < 12 ? 0 : 1, 1][i % 4]);
  assert.match(await page.innerText('.versus'), texts.won);
  assert.deepEqual(await page.locator('.versus tbody tr').evaluateAll((rows) => rows.map((r) => [...r.querySelectorAll('td')].map((c) => c.textContent).join(':'))), ['6:1', '3:4', '3:3', '0:2', '12:10']);
  await page.click('[data-do=dare]');
  await page.locator('.share .done').filter({ hasText: /\S/ }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), `${texts.message}\n${url[lang]}#v=6.3.3.0`);
  assert.equal(await page.locator('.share .done').filter({ hasText: /\S/ }).count(), 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390);
  assert.equal(requests.length, before, 'Test sendet Anfragen');
  assert.ok([...requests, ...external.map((u) => u.href)].every((r) => !decodeURIComponent(r).includes('1.4.3.2')), 'Punkte stecken in einer Anfrage');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Herausforderung: Gleichstand, Rückstand und Start aus einem geteilten Ergebnis', async () => {
  const { context, page } = await visitor(browser);
  for (const [hash, text] of [['#v=6.6.6.6', /Gleichstand/], ['#v=6.6.6.5', /Vorsprung: 1/]]) {
    await page.goto('about:blank');
    await page.goto(url.de + hash);
    await begin(page);
    await solve(page, () => 0);
    assert.match(await page.innerText('.versus'), text);
  }
  await page.goto('about:blank');
  await page.goto(`${url.de}#e=40-6.6.6.6`);
  assert.equal(await page.locator('.versus, [data-do=dare]').count(), 0);
  await page.click('[data-do=again]');
  assert.match(await page.innerText('#iq-rival'), /24 von 24/);
  await begin(page);
  await solve(page, () => 1);
  assert.match(await page.innerText('.versus'), /Gegenüber liegt vorn. Abstand: 24/);
  await context.close();
});

test('Ohne oder mit ungültiger Herausforderung gibt es keinen Gegner', async () => {
  const { context, page, errors } = await visitor(browser);
  for (const hash of ['', '#v=9.9.9.9', '#v=1.1.1.1<img src=x onerror=alert(1)>']) {
    await page.goto('about:blank');
    await page.goto(url.de + hash);
    assert.ok(await page.isVisible('#iq-start'), hash);
    assert.equal(await page.isVisible('#iq-rival'), false, hash);
  }
  await begin(page);
  await solve(page, () => 0);
  assert.equal(await page.locator('.versus').count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Beispiel einer Auswertung steht vor dem Start da und verschwindet neben dem echten Ergebnis', async () => {
  const { context, page } = await visitor(browser);
  for (const [lang, text] of Object.entries({ de: /erfundenes Beispiel mit 17[\s\S]*113[\s\S]*nicht geeicht/, en: /made-up example with 17[\s\S]*113[\s\S]*not calibrated/, es: /ejemplo inventado con 17[\s\S]*113[\s\S]*no está calibrado/ })) {
    await page.goto(url[lang]);
    assert.match(await page.innerText('.report'), text);
    assert.deepEqual(await page.locator('.report .data tbody tr').evaluateAll((rows) => rows.map((r) => r.innerText.match(/\d+/g).slice(0, 3).join())), ['9,87,19', '13,100,50', '16,110,75', '20,123,94']);
  }
  await begin(page);
  assert.equal(await page.isVisible('.report'), false);
  await solve(page, () => 0);
  assert.equal(await page.isVisible('.report'), false);
  await context.close();
});
