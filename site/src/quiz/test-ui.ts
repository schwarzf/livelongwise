// Gemeinsame Bausteine von IQ-Test und Alterstest. Nichts wird gespeichert oder gesendet.

/** Erstes passendes Element. Fehlt es, ist die Seite falsch gebaut, und die Browsertests schlagen an. */
export const $ = <T extends HTMLElement = HTMLElement>(selector: string, from: ParentNode = document) => from.querySelector<T>(selector)!;

/** Setzt Werte in Platzhalter wie {n} ein. */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]));

/** Die drei Abschnitte eines Tests und eine Funktion, die genau einen davon zeigt. */
export function sections(root: HTMLElement) {
  const [intro, quiz, result] = ['.intro', '.quiz', '.result'].map((s) => $(s, root));
  const show = (section: HTMLElement) => {
    for (const s of [intro, quiz, result]) s.hidden = s !== section;
    root.hidden = false;
    // Mitten im Test fragt der Browser nach, bevor Zurück oder Neuladen alle Antworten verwirft.
    window.onbeforeunload = section === quiz ? (e) => e.preventDefault() : null;
  };
  return { intro, quiz, result, show };
}

/** Pflichtangabe prüfen: zeigt die Meldung am Feld oder liefert den Wert. */
export function required(select: HTMLSelectElement, error: HTMLElement, message: string) {
  if (select.value) return select.value;
  error.textContent = message;
  select.setAttribute('aria-invalid', 'true');
  select.focus();
  return '';
}
export const clearError = (select: HTMLSelectElement, error: HTMLElement) => select.addEventListener('change', () => {
  error.textContent = '';
  select.removeAttribute('aria-invalid');
});

/** Überschrift ansteuern und den Abschnitt an den Anfang holen. */
export function focusOn(section: HTMLElement, target: HTMLElement) {
  target.focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start' });
}

/** Leiste mit den Nummern der Fragen: beantwortete und aktuelle markieren. */
export function markSteps(quiz: HTMLElement, current: number, done: (i: number) => boolean, label: (i: number, done: boolean) => string) {
  quiz.querySelectorAll<HTMLElement>('[data-jump]').forEach((button, i) => {
    button.classList.toggle('done', done(i));
    button.setAttribute('aria-label', label(i, done(i)));
    if (i === current) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
  });
}
export const stepButtons = (count: number, label: string) =>
  `<nav aria-label="${label}">${Array.from({ length: count }, (_, i) => `<button type="button" data-jump="${i}">${i + 1}</button>`).join('')}</nav>`;

/** Sprungmarken wie „Zum Inhalt springen“ lassen einen laufenden Test und jedes Ergebnis stehen. */
export const keepsView = (root: HTMLElement, fromLink: boolean) => !root.hidden && (!fromLink || !!document.getElementById(location.hash.slice(1)));

type ShareTexts = { share: string; linkText: string; linkLabel: string; copy: string; copyText: string; copied: string; copiedText: string; copyFailed: string; againSure: string };
/** Kasten zum Teilen. Der Teilen-Knopf erscheint nur, wenn das Gerät ihn unterstützt. */
export const shareBox = (t: ShareTexts, link: string, extra = '') => `<div class="share"><h3>${t.share}</h3><p>${t.linkText}</p><p class="link" role="group" aria-label="${t.linkLabel}">${link}</p>
  <button type="button" class="button" data-do="copy">${t.copy}</button> <button type="button" class="quiet" data-do="text">${t.copyText}</button>${'share' in navigator ? ` <button type="button" class="quiet" data-do="share">${t.share}</button>` : ''}<p class="done" role="status"></p>${extra}</div>`;

/** Kasten zum Herausfordern: Nachricht und Link in einem. */
export type Challenge = { link: string; text: string; copied: string };

/** Knöpfe unter dem Ergebnis. `short` ist der kurze Link, falls es einen gibt. */
export function resultActions(result: HTMLElement, t: ShareTexts, { link, summary, short, challenge, own, again }: { link: string; summary: () => string; short?: string; challenge?: Challenge; own: boolean; again: () => void }) {
  let box: ParentNode = result; // Kasten des gedrückten Knopfs, dort erscheint die Meldung.
  const copy = async (text: string, done: string) => {
    const status = $('.done', box);
    // Manche eingebetteten Browser haben keine Zwischenablage. Auch dann soll eine Meldung erscheinen.
    const message = await Promise.resolve().then(() => navigator.clipboard.writeText(text)).then(() => done, () => t.copyFailed);
    status.textContent = message;
  };
  result.onclick = async (event) => {
    const button = (event.target as HTMLElement).closest<HTMLElement>('[data-do]');
    box = button?.closest('.share') ?? result;
    switch (button?.dataset.do) {
      case 'copy': return copy(link, t.copied);
      case 'text': return copy(`${summary()}\n\n${link}`, t.copiedText);
      case 'short': return copy(short!, t.copied);
      // Abbrechen im Teilen-Menü ist kein Fehler.
      case 'share': return navigator.share({ text: summary(), url: link }).catch(() => {});
      case 'dare': return copy(`${challenge!.text}\n${challenge!.link}`, challenge!.copied);
      case 'send': return navigator.share({ text: challenge!.text, url: challenge!.link }).catch(() => {});
      case 'again': if (!own || confirm(t.againSure)) again();
    }
  };
}

/** Geteiltes Ergebnis aus der Adresse entfernen. */
export const clearHash = () => { if (location.hash) history.replaceState(null, '', location.pathname); };
