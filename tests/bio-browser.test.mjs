// Spielt den Test „Biologisches Alter“ durch und prüft, dass Gesundheitsangaben das Gerät nie verlassen.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const url = { de: `${origin}/de/biologisches-alter-test/`, en: `${origin}/en/biological-age-test/` };

async function solve(page, age, picks) {
  await page.selectOption('#bio-age', String(age));
  await page.click('#bio-start');
  for (const pick of picks) {
    if (pick !== null) await page.click(`[data-option="${pick}"]`);
    await page.click('[data-go=next]');
  }
}

for (const lang of ['de', 'en']) test(`Biologisches Alter (${lang}): Durchlauf, Hinweise, nichts gespeichert oder gesendet`, async () => {
  const { context, page, external, errors, requests } = await visitor(browser);
  await page.goto(url[lang]);
  await page.waitForLoadState('networkidle');
  const before = requests.length;
  assert.match(await page.innerText('.private'), lang === 'de' ? /Nichts wird gespeichert/ : /Nothing is stored/);
  await page.click('#bio-start');
  assert.notEqual(await page.innerText('#bio-error'), '');
  // Raucht, hoher Blutdruck, sonst neutral: 9,9 + 3,3 / 2 = 12
  await solve(page, 50, [2, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0, 1]);
  assert.equal(await page.innerText('.iq-score strong'), '62');
  const text = await page.innerText('.result');
  assert.match(text, lang === 'de' ? /12 Jahre älter[\s\S]*keine Diagnose/ : /12 years older[\s\S]*not a diagnosis/);
  assert.match(await page.innerText('.result .warn'), lang === 'de' ? /Blutdruck[\s\S]*ärztlich/ : /Blood pressure[\s\S]*doctor/);
  assert.match(await page.innerText('.levers'), lang === 'de' ? /Rauchen/ : /Smoking/);
  assert.equal(await page.innerText('.share .link'), `${url[lang]}#d=12`);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390);

  assert.equal(requests.length, before, 'Test sendet Anfragen');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(await page.evaluate(() => indexedDB.databases()), []);
  assert.deepEqual(await context.cookies(), []);
  assert.ok(external.every((u) => u.host === 'hit.trackboxx.info' && !u.href.includes('d%3D')));
  assert.deepEqual(errors, []);
  await page.reload();
  assert.equal(await page.isVisible('.result'), false);
  await context.close();
});

test('Biologisches Alter: Geteilter Link verrät weder Alter noch Antworten, falsche Links zeigen den Start', async () => {
  const { context, page, requests, errors } = await visitor(browser);
  await page.goto(`${url.de}#d=-4`);
  assert.match(await page.innerText('.result'), /Geteiltes Ergebnis[\s\S]*4 Jahre jünger/);
  assert.equal(await page.locator('.shifts, .share, .levers').count(), 0);
  assert.ok(requests.every((r) => !decodeURIComponent(r).includes('d=-4')));
  await page.click('[data-do=again]');
  assert.ok(await page.isVisible('#bio-start'));
  await page.goto(`${url.de}#d=99<img src=x onerror=alert(1)>`);
  assert.ok(await page.isVisible('#bio-start'));
  assert.deepEqual(errors, []);
  await context.close();
});

test('Biologisches Alter: Wer aufgehört hat zu rauchen, bekommt keinen Rat zum Aufhören', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  await solve(page, 60, [1, 1, 1, 0, 0, 2, 1, 0, 1, 0, 0, 1]);
  const text = await page.innerText('.levers');
  assert.match(text, /Obst und Gemüse/);
  assert.doesNotMatch(text, /Rauchen/);
  await context.close();
});

test('Biologisches Alter: Stoppuhr läuft ab, wenige Antworten werden gekennzeichnet', async () => {
  const { context, page } = await visitor(browser);
  await page.clock.install();
  await page.goto(url.de);
  await page.selectOption('#bio-age', '25');
  await page.click('#bio-start');
  await page.click('[data-jump="8"]');
  await page.click('[data-tool="30"]');
  assert.match(await page.innerText('[role=timer]'), /Noch 30/);
  await page.clock.runFor(31_000);
  assert.match(await page.innerText('[role=timer]'), /Zeit ist um/);
  await page.click('[data-jump="11"]');
  await page.click('[data-go=next]');
  assert.match(await page.innerText('.result'), /Genau so alt[\s\S]*Unter 30[\s\S]*weniger als 8 Fragen/);
  await context.close();
});
