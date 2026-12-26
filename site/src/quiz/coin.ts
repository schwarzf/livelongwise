// Münzwurf ab 110. Der Spielstand lebt nur in dieser Seite, nichts wird gespeichert oder gesendet.
import type { coinTexts } from '../i18n/quiz';

for (const box of document.querySelectorAll<HTMLElement>('[data-coin]')) {
  const t = JSON.parse(box.dataset.texts!) as (typeof coinTexts)['de'];
  const find = (name: string) => box.querySelector<HTMLElement>(`[data-${name}]`)!;
  const [game, shown, status, bestText, button] = ['game', 'age', 'status', 'best', 'flip'].map(find);
  const say = (text: string, age: number) => text.replace('{age}', String(age));
  let age = 110;
  let best = 110;
  let over = false;

  button.addEventListener('click', () => {
    if (over) {
      age = 110;
      over = false;
      status.textContent = '';
    } else if (Math.random() < 0.5) {
      age += 1;
      status.textContent = say(age >= 122 ? t.record : t.alive, age);
    } else {
      over = true;
      best = Math.max(best, age);
      status.textContent = say(t.over, age);
      bestText.textContent = say(t.best, best);
    }
    shown.textContent = String(age);
    button.textContent = over ? t.again : t.flip;
  });
  game.hidden = false;
}
