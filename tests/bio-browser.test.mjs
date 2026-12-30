// Spielt den Test „Biologisches Alter“ durch und prüft, dass Gesundheitsangaben das Gerät nie verlassen.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const url = { de: `${origin}/de/biologisches-alter-test/`, en: `${origin}/en/biological-age-test/`, es: `${origin}/es/test-edad-biologica/` };

async function solve(page, age, picks) {
  await page.selectOption('#bio-age', String(age));
  await page.click('#bio-start');
  for (const pick of picks) {
    if (pick !== null) await page.click(`[data-option="${pick}"]`);
    await page.click('[data-go=next]');
  }
}

for (const lang of ['de', 'en', 'es']) test(`Biologisches Alter (${lang}): Durchlauf, Hinweise, nichts gespeichert oder gesendet`, async () => {
  const { context, page, external, errors, requests } = await visitor(browser);
  await page.goto(url[lang]);
  await page.waitForLoadState('networkidle');
  const before = requests.length;
  assert.match(await page.innerText('.private'), { de: /Nichts wird gespeichert/, en: /Nothing is stored/, es: /No se guarda nada/ }[lang]);
  await page.click('#bio-start');
  assert.notEqual(await page.innerText('#bio-error'), '');
  // Raucht, hoher Blutdruck, sonst neutral: 9,9 + 3,3 / 2 = 12
  await solve(page, 50, [2, 1, 1, 0, 0, 1, 1, 2, 1, 0, 0, 1]);
  assert.equal(await page.innerText('.iq-score strong'), '62');
  const text = await page.innerText('.result');
  assert.match(text, { de: /12 Jahre älter[\s\S]*keine Diagnose/, en: /12 years older[\s\S]*not a diagnosis/, es: /12 años más[\s\S]*ni un diagnóstico/ }[lang]);
  assert.match(await page.innerText('.result .warn'), { de: /Blutdruck[\s\S]*ärztlich/, en: /Blood pressure[\s\S]*doctor/, es: /Tensión arterial[\s\S]*médico/ }[lang]);
  assert.match(await page.innerText('.levers'), { de: /Rauchen/, en: /Smoking/, es: /Tabaco/ }[lang]);
  assert.equal(await page.innerText('.share .link'), `${url[lang]}#a=50-211001121001`);
  assert.match(await page.innerText('.share'), { de: /Angaben zu deiner Gesundheit/, en: /details about your health/, es: /datos sobre tu salud/ }[lang]);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390);

  assert.equal(requests.length, before, 'Test sendet Anfragen');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(await page.evaluate(() => indexedDB.databases()), []);
  assert.deepEqual(await context.cookies(), []);
  assert.ok(external.every((u) => u.host === 'livelongwise-zaehler.florian-schwarz2.workers.dev' && !u.href.includes('d%3D')));
  assert.deepEqual(errors, []);
  await page.reload();
  assert.equal(await page.isVisible('.result'), false);
  await context.close();
});

test('Biologisches Alter: Geteilter Link zeigt das ganze Ergebnis und erreicht keinen Server', async () => {
  const { context, page, requests, errors } = await visitor(browser);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(url.de);
  await solve(page, 42, [0, 1, 0, 3, 0, 1, 0, 1, 0, 0, 2, 1]);
  const own = { score: await page.innerText('.iq-score'), chart: await page.locator('.shifts dl').innerText(), levers: await page.innerText('ol.levers') };
  const clipboard = async (what) => { await page.click(`[data-do=${what}]`); await page.waitForFunction(() => document.querySelector('.done').textContent); return page.evaluate(() => navigator.clipboard.readText()); };
  const link = await clipboard('copy');
  const text = await clipboard('text');
  assert.match(text, /Geschätztes biologisches Alter: 44\n2 Jahre älter als im Ausweis \(42\)[\s\S]*- Kontakte: 3,0 Jahre älter[\s\S]*1\. Kontakte[\s\S]*keine Diagnose/);
  assert.ok(text.endsWith(link));
  assert.equal(await clipboard('short'), `${url.de}#d=2`);
  await page.goto('about:blank');
  await page.goto(link);
  assert.match(await page.innerText('.result'), /Geteiltes Ergebnis/);
  assert.deepEqual({ score: await page.innerText('.iq-score'), chart: await page.locator('.shifts dl').innerText(), levers: await page.innerText('ol.levers') }, own);
  assert.equal(await page.locator('.share').count(), 0);
  assert.ok(requests.every((r) => !decodeURIComponent(r).includes('a=42')));
  assert.deepEqual(errors, []);
  await context.close();
});

test('Biologisches Alter: Beim Blutdruck geht „Keine Angabe“', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(url.de);
  await page.selectOption('#bio-age', '50');
  await page.click('#bio-start');
  await page.click('[data-jump="7"]');
  await page.click('[data-option="2"]');
  await page.click('[data-option="none"]');
  assert.equal(await page.locator('[data-option][aria-pressed=true]').innerText(), 'Keine Angabe oder weiß ich nicht');
  assert.equal(await page.innerText('[data-go=next]'), 'Weiter');
  await page.click('[data-jump="11"]');
  await page.click('[data-go=next]');
  assert.doesNotMatch(await page.innerText('.result'), /Blutdruck/);
  await context.close();
});

test('Biologisches Alter: Kurzer Link verrät weder Alter noch Antworten, falsche Links zeigen den Start', async () => {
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
