// Zeichnet die Aufgaben als SVG. Farben kommen aus global.css.
/** @param {string} body @param {string} [box] */
const svg = (body, box = '0 0 60 60') => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const fill = { none: 'none', mid: 'var(--pattern)', full: 'var(--ink)' };

/** @param {import('./quiz.mjs').Cell} cell */
export function cell({ s, n = 1, small, f = 'full', arrow, dots, seg }) {
  if (arrow !== undefined) return svg(`<g transform="rotate(${arrow} 30 30)" stroke="var(--ink)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M30 49V12M17 25 30 12l13 13"/></g>`);
  if (dots !== undefined) return svg(Array.from({ length: dots }, (_, i) => `<circle cx="${14 + (i % 3) * 16}" cy="${14 + Math.floor(i / 3) * 16}" r="5.5" fill="var(--ink)"/>`).join(''));
  if (seg !== undefined) return svg(`<g stroke="var(--ink)" stroke-width="4" stroke-linecap="round">${['M30 9V51', 'M9 30H51', 'M13 13 47 47', 'M47 13 13 47'].map((d, i) => (seg & (1 << i) ? `<path d="${d}"/>` : '')).join('')}</g>`);
  const r = n === 1 && !small ? 17 : 6.5;
  return svg(Array.from({ length: n }, (_, i) => {
    const x = 30 + (i - (n - 1) / 2) * 19;
    const d = s === 'circle' ? `<circle cx="${x}" cy="30" r="${r}"/>` : s === 'square' ? `<rect x="${x - r}" y="${30 - r}" width="${2 * r}" height="${2 * r}"/>` : `<path d="M${x} ${30 - r}L${x + r} ${30 + r}H${x - r}Z"/>`;
    return `<g fill="${fill[f]}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round">${d}</g>`;
  }).join(''));
}

/** @param {import('./quiz.mjs').Shape} p */
export function shape(p) {
  const w = Math.max(...p.map((c) => c[0])) + 1;
  const h = Math.max(...p.map((c) => c[1])) + 1;
  const m = 5; // gleicher Maßstab für alle Figuren
  return svg(p.map(([x, y]) => `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="var(--bar)" stroke="var(--bg)" stroke-width="1"/>`).join(''), `${(w - m) * 5} ${(h - m) * 5} ${m * 10} ${m * 10}`);
}

/** @param {Record<string, [number, number]>} faces */
export function net(faces) {
  const list = Object.entries(faces);
  return svg(list.map(([k, [x, y]]) => `<rect x="${x * 20 + 1}" y="${y * 20 + 1}" width="20" height="20" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/><text x="${x * 20 + 11}" y="${y * 20 + 15.5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${k}</text>`).join(''), '0 0 82 62');
}
