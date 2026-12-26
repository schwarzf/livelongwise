// Gemeinsame Hilfen der Browsertests.
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const origin = 'https://livelongwise.com';
export const dist = fileURLToPath(new URL('../site/dist/', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const local = '/opt/pw-browsers/chromium';
export const launch = () => chromium.launch(existsSync(local) ? { executablePath: local } : { channel: 'chrome' });

/** Neuer Besucher. Liefert die Website aus site/dist und lässt keine Anfrage ins Internet. */
export async function visitor(browser, options = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: 'de-DE', ...options });
  const external = [];
  const errors = [];
  const requests = [];
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    // Das Symbol der Registerkarte holt der Browser irgendwann selbst, auch lange nach dem Laden.
    if (url.pathname !== '/favicon.svg') requests.push(url.href);
    if (url.origin !== origin) { external.push(url); return route.fulfill({ status: 200, contentType: 'image/gif', body: '' }); }
    const file = join(dist, url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname);
    return existsSync(file) ? route.fulfill({ body: readFileSync(file), contentType: types[extname(file)] ?? 'text/plain' }) : route.fulfill({ status: 404, body: '' });
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return { context, page, external, errors, requests };
}
