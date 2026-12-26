// Mythos-Quiz und Selbsttests in Artikeln.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { winners } from '../site/src/quiz/winners.mjs';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const paths = ['/de/zu-viel-gegessen/', '/en/ate-too-much/', '/es/comer-demasiado/'];

test('Häufigste Antwort gewinnt, bei Gleichstand mehrere', () => {
  assert.deepEqual(winners(['a', 'b', 'a']), ['a']);
  assert.deepEqual(winners(['b', 'a', 'a', 'b']), ['b', 'a']);
  assert.deepEqual(winners([undefined]), []);
});

for (const path of paths) test(`Quiz und Selbsttests funktionieren, ohne etwas zu speichern oder zu senden (${path})`, async () => {
  const { context, page, errors, requests } = await visitor(browser);
  await page.goto(origin + path, { waitUntil: 'networkidle' });
  const sent = requests.length;

  const [belly, type] = [page.locator('[data-types]').nth(0), page.locator('[data-types]').nth(1)];
  assert.equal(await belly.locator('[data-result]:visible').count(), 0);
  await belly.locator('[data-type=pain]').click();
  assert.match(await belly.locator('[data-result]:visible').innerText(), /112/);
  await belly.locator('[data-type=fine]').click();
  assert.equal(await belly.locator('[data-result]:visible').getAttribute('data-result'), 'fine');

  for (const [i, t] of ['turbo', 'owl', 'turbo', 'polite'].entries()) {
    assert.equal(await type.locator('[data-result]:visible').count(), 0);
    await type.locator('.ask').nth(i).locator(`[data-type=${t}]`).click();
  }
  assert.equal(await type.locator('[data-result]:visible').getAttribute('data-result'), 'turbo');
  await type.locator('[data-again]').click();
  assert.equal(await type.locator('[data-result]:visible').count(), 0);

  const myths = page.locator('[data-myths]');
  const asks = await myths.locator('.ask').all();
  for (const [i, a] of asks.entries()) {
    assert.equal(await a.locator('.why').innerText(), '');
    const fact = await a.getAttribute('data-fact');
    await a.locator(`[data-pick="${i === 0 ? fact !== 'true' : fact}"]`).click();
    assert.ok((await a.locator('.why').innerText()).length > 30);
  }
  // Der Tastaturfokus bleibt auf der gewählten Antwort, ein zweiter Druck ändert nichts mehr.
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-pressed')), 'true');
  await page.keyboard.press('Enter');
  assert.match(await myths.locator('.total').innerText(), /^4 (von|of|de) 5/);
  await myths.locator('[data-again]').click();
  assert.equal(await myths.locator('.total').innerText(), '');

  assert.equal(requests.length, sent);
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(await context.cookies(), []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Ohne JavaScript stehen alle Auflösungen offen da', async () => {
  const { context, page } = await visitor(browser, { javaScriptEnabled: false });
  await page.goto(origin + paths[0]);
  assert.equal(await page.locator('[data-myths] .why:visible').count(), 5);
  assert.equal(await page.locator('[data-result]:visible').count(), 8);
  assert.equal(await page.locator('.play button:visible').count(), 0);
  await context.close();
});

for (const path of ['/de/wie-alt-kann-ein-mensch-werden/', '/en/how-old-can-humans-get/', '/es/cuanto-puede-vivir-una-persona/']) test(`Münzwurf ab 110 (${path})`, async () => {
  const { context, page, errors, requests } = await visitor(browser);
  await page.goto(origin + path, { waitUntil: 'networkidle' });
  const sent = requests.length;
  const box = page.locator('[data-coin]');
  const age = async () => Number(await box.locator('[data-age]').innerText());
  await page.evaluate(() => { Math.random = () => 0.1; });
  for (let i = 0; i < 12; i++) await box.locator('[data-flip]').click();
  assert.equal(await age(), 122);
  await page.evaluate(() => { Math.random = () => 0.9; });
  await box.locator('[data-flip]').click();
  assert.match(await box.locator('[data-best]').innerText(), /122/);
  await box.locator('[data-flip]').click();
  assert.equal(await age(), 110);
  assert.equal(requests.length, sent);
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(errors, []);
  await context.close();
});
