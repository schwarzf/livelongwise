// Bedienung von Mythos-Quiz und Selbsttest. Nichts wird gespeichert oder gesendet.
import type { quizTexts } from '../i18n/quiz';
import { winners } from './winners.mjs';

for (const box of document.querySelectorAll<HTMLElement>('[data-myths]')) {
  const t = JSON.parse(box.dataset.texts!) as (typeof quizTexts)['de'];
  const asks = [...box.querySelectorAll<HTMLElement>('.ask')];
  const total = box.querySelector<HTMLElement>('.total')!;
  const again = box.querySelector<HTMLButtonElement>('[data-again]')!;
  const whys = asks.map((a) => a.querySelector('.why')!.innerHTML);
  const picks = new Map<number, boolean>();

  const reset = () => {
    picks.clear();
    total.textContent = '';
    again.hidden = true;
    for (const a of asks) {
      a.querySelector<HTMLElement>('.picks')!.hidden = false;
      a.querySelector('.why')!.innerHTML = '';
      a.querySelectorAll('button').forEach((b) => { b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); b.className = ''; });
    }
  };
  asks.forEach((a, i) => a.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b || picks.has(i)) return;
    const right = b.dataset.pick === a.dataset.fact;
    picks.set(i, right);
    // aria-disabled statt disabled: Der Tastaturfokus bleibt auf der Antwort.
    a.querySelectorAll('button').forEach((x) => { x.setAttribute('aria-disabled', 'true'); x.setAttribute('aria-pressed', String(x === b)); if (x.dataset.pick === a.dataset.fact) x.className = 'hit'; });
    if (!right) b.className = 'miss';
    a.querySelector('.why')!.innerHTML = `<strong>${right ? t.right : t.wrong}</strong> ${whys[i]}`;
    if (picks.size < asks.length) return;
    const n = [...picks.values()].filter(Boolean).length;
    const share = n / asks.length;
    total.textContent = `${t.score.replace('{n}', String(n)).replace('{all}', String(asks.length))} ${share === 1 ? t.best : share >= 0.5 ? t.good : t.low}`;
    again.hidden = false;
  }));
  again.addEventListener('click', () => { reset(); asks[0].querySelector('button')!.focus(); });
  reset();
}

for (const box of document.querySelectorAll<HTMLElement>('[data-types]')) {
  const asks = [...box.querySelectorAll<HTMLElement>('.ask')];
  const open = box.querySelector<HTMLElement>('.open')!;
  const again = box.querySelector<HTMLButtonElement>('[data-again]')!;
  const results = [...box.querySelectorAll<HTMLElement>('[data-result]')];
  const update = () => {
    const chosen = asks.map((a) => a.querySelector<HTMLElement>('[aria-pressed=true]')?.dataset.type);
    const done = chosen.every((c) => c !== undefined);
    const top = done ? winners(chosen) : [];
    for (const r of results) r.hidden = !top.includes(r.dataset.result!);
    open.hidden = done || asks.length === 1;
    again.hidden = !done;
  };
  for (const a of asks) {
    a.querySelector<HTMLElement>('.picks')!.hidden = false;
    a.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      a.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      update();
    });
  }
  again.addEventListener('click', () => {
    box.querySelectorAll('.ask button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    update();
    asks[0].querySelector('button')!.focus();
  });
  update();
}
