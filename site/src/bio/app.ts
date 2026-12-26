// Bedienung des Tests „Biologisches Alter“. Alles bleibt in Variablen dieser Seite: kein Speicher, keine Anfragen.
import type { bio } from '../i18n/bio';
import { $, clearError, clearHash, fill, focusOn, keepsView, markSteps, required, resultActions, sections, shareBox, stepButtons } from '../quiz/test-ui';
import { decode, difference, encode, encodeShort, enough, parts, questions } from './model.mjs';

type Texts = (typeof bio)['de'];
const t = JSON.parse($('#bio-texts').textContent!) as Texts;
const lang = document.documentElement.lang;
const root = $('#bio');
const { intro, quiz, result, show } = sections(root);
const ageSelect = $<HTMLSelectElement>('#bio-age');
const live = $('#bio-live');
const span = (n: number) => (n === 1 ? t.oneYear : fill(t.manyYears, { n }));
const decimal = (n: number) => n.toLocaleString(lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 });

let age = 0;
let answers: (number | null)[] = [];
/** Fragen, bei denen ausdrücklich „Keine Angabe“ gewählt wurde. Zählen wie übersprungen. */
let declined = new Set<number>();
let current = 0;
let clock = 0;

function start() {
  age = Number(required(ageSelect, $('#bio-error'), t.ageMissing));
  if (!age) return;
  answers = questions.map(() => null);
  declined = new Set();
  current = 0;
  quiz.innerHTML = `<div class="status"><h2 id="bio-count" tabindex="-1"></h2></div><div class="task"></div>
    <div class="steps"><button type="button" class="quiet" data-go="back">${t.back}</button><button type="button" class="button" data-go="next"></button></div>
    ${stepButtons(questions.length, t.jump)}`;
  show(quiz);
  draw();
}

function draw() {
  clearInterval(clock);
  const q = questions[current];
  const text = t.questions[q.id];
  $('#bio-count').textContent = fill(t.question, { n: current + 1, total: questions.length });
  $('.task', quiz).innerHTML = `<p class="area">${text.name}</p><p class="prompt" id="bio-prompt">${text.ask}</p>${text.help ? `<p>${text.help}</p>` : ''}
    ${q.tool ? `<p class="tool"><button type="button" class="quiet" data-tool="${q.tool}">${fill(t.tool, { n: q.tool })}</button> <span role="timer"></span></p>` : ''}
    <div class="options text" role="group" aria-labelledby="bio-prompt">${text.options.map((o, i) => `<button type="button" data-option="${i}" aria-pressed="${answers[current] === i}">${o}</button>`).join('')}${text.none ? `<button type="button" data-option="none" aria-pressed="${declined.has(current)}">${text.none}</button>` : ''}</div>`;
  $<HTMLButtonElement>('[data-go=back]', quiz).disabled = current === 0;
  update();
  focusOn(quiz, $('#bio-count'));
}
function update() {
  $('[data-go=next]', quiz).textContent = current === questions.length - 1 ? t.finish : answers[current] === null && !declined.has(current) ? t.skip : t.next;
  markSteps(quiz, current, (i) => answers[i] !== null || declined.has(i), (i, done) => fill(t.question, { n: i + 1, total: questions.length }) + (done ? `, ${t.answered}` : ''));
}
/** Stoppuhr für Puls und Gleichgewicht. */
function run(seconds: number) {
  clearInterval(clock);
  const end = Date.now() + seconds * 1000;
  const out = $('[role=timer]', quiz);
  live.textContent = '';
  const tick = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    out.textContent = left ? fill(t.running, { n: left }) : t.over;
    if (!left) { clearInterval(clock); live.textContent = t.over; }
  };
  clock = window.setInterval(tick, 200);
  tick();
}

/** Balken nach beiden Seiten: links jünger, rechts älter. */
const amount = (years: number) => fill(years < 0 ? t.minus : t.plus, { n: decimal(Math.abs(years)) });
function chart(list: ReturnType<typeof parts>, own: boolean) {
  const shown = list.filter((p) => Math.abs(p.years) >= 0.05);
  if (!shown.length) return '';
  const max = Math.max(...shown.map((p) => Math.abs(p.years)));
  return `<figure class="shifts"><figcaption>${own ? t.chart : t.sharedChart}</figcaption><dl>${shown.map((p) => `<div><dt>${t.questions[p.id].name}</dt><dd><span class="track" aria-hidden="true"><span class="${p.years < 0 ? 'minus' : 'plus'}" style="--p:${Math.abs(p.years) / max}"></span></span><span class="val">${amount(p.years)}</span></dd></div>`).join('')}</dl><p class="small">${t.chartNote}</p></figure>`;
}

/** Eigenes oder geteiltes Ergebnis. Kurze Links enthalten nur den Unterschied, dann fehlen Alter und Einzelheiten. */
function render({ d, age, answers = [] }: NonNullable<ReturnType<typeof decode>>, own: boolean) {
  const n = span(Math.abs(d));
  const sentence = (younger: string, older: string, same: string) => (d ? fill(d < 0 ? younger : older, { n }) : same);
  const full = age !== undefined;
  const page = `${location.origin}${location.pathname}`;
  const link = full ? `${page}${encode(age, answers)}` : '';
  const list = parts(answers);
  // Wer mit dem Rauchen aufgehört hat, kann daran nichts mehr ändern.
  const levers = list.filter((p) => p.change && p.years > 0.05 && !(p.id === 'smoking' && answers[0] === 1)).slice(0, 3);
  // Antworten, bei denen ein Hinweis zur Abklärung auch dann erscheinen muss, wenn sie nicht zu den größten Hebeln gehören.
  const at = (id: string) => answers[questions.findIndex((q) => q.id === id)];
  const alerts = [['pressure', 2], ['pulse', 2], ['alcohol', 2], ['alcohol', 3], ['balance', 1], ['feeling', 3]].filter(([id, i]) => at(id as string) === i).map(([id]) => id as string);
  const item = (id: string) => { const q = t.questions[id]; return `<li><strong>${q.name}</strong><br>${q.tip}${q.path ? ` <a href="${q.path}">${q.more}</a>` : ''}</li>`; };
  result.innerHTML = `<h2 id="bio-result" tabindex="-1">${own ? t.result : t.shared}</h2>
    <div class="iq-score">${full ? `<p><span>${t.bio}</span><strong>${Math.max(1, age + d)}</strong></p><p>${sentence(t.younger, t.older, t.same)} (${age}).</p>` : `<p class="shared">${sentence(t.sharedYounger, t.sharedOlder, t.sharedSame)}</p>`}
      <p class="small">${t.inaccurate}${full && age < 30 ? ` ${t.young}` : ''}</p></div>
    ${full && list.length < enough ? `<p class="warn">${fill(t.few, { n: enough })}</p>` : ''}
    ${alerts.length ? `<div class="warn"><h3>${t.alerts}</h3><ul>${alerts.map(item).join('')}</ul></div>` : ''}
    ${chart(list, own)}
    ${levers.some((p) => !alerts.includes(p.id)) ? `<h3>${own ? t.levers : t.sharedLevers}</h3><p>${own ? t.leversText : t.sharedLeversText}</p><ol class="levers">${levers.filter((p) => !alerts.includes(p.id)).map((p) => item(p.id)).join('')}</ol>` : ''}
    ${own && !levers.length && !alerts.length && list.length >= enough ? `<p>${t.good}</p>` : ''}
    ${own ? shareBox(t, link, `<p>${t.shortText}<br><button type="button" class="quiet" data-do="short">${t.copyShort}</button></p>`) : ''}
    <button type="button" class="${own ? 'quiet' : 'button'}" data-do="again">${own ? t.again : t.own}</button>`;
  /** Dasselbe Ergebnis als Text für Nachrichten. */
  const summary = () => {
    const line = (p: { id: string; years: number }) => `- ${t.questions[p.id].name}: ${amount(p.years)}`;
    const shown = list.filter((p) => Math.abs(p.years) >= 0.05);
    const tips = [...new Set([...alerts, ...levers.map((p) => p.id)])];
    return [`${t.bio}: ${Math.max(1, age! + d)}`, `${sentence(t.younger, t.older, t.same)} (${age}).`,
      ...(shown.length ? ['', `${t.sharedChart}:`, ...shown.map(line)] : []),
      ...(tips.length ? ['', `${t.sharedLevers}:`, ...tips.map((id, i) => `${i + 1}. ${t.questions[id].name}`)] : []),
      '', t.inaccurate, '', t.shareText].join('\n');
  };
  show(result);
  if (own) focusOn(result, $('#bio-result'));
  resultActions(result, t, { link, summary, short: `${page}${encodeShort(d)}`, own, again: reset });
}

function reset() {
  fromLink = false;
  clearHash();
  answers = [];
  result.innerHTML = '';
  live.textContent = '';
  show(intro);
  focusOn(intro, ageSelect);
}
let fromLink = false; // Ein geteiltes Ergebnis ist zu sehen.
function open() {
  const shared = decode(location.hash);
  if (shared) {
    clearInterval(clock);
    fromLink = true;
    render(shared, false);
  } else if (keepsView(root, fromLink)) return;
  else { fromLink = false; show(intro); }
}

$('#bio-start').addEventListener('click', start);
clearError(ageSelect, $('#bio-error'));
quiz.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  if (b.dataset.tool) run(Number(b.dataset.tool));
  else if (b.dataset.option) {
    // Noch einmal tippen nimmt die Antwort zurück.
    const chosen = b.getAttribute('aria-pressed') !== 'true';
    const none = b.dataset.option === 'none';
    answers[current] = chosen && !none ? Number(b.dataset.option) : null;
    if (chosen && none) declined.add(current); else declined.delete(current);
    quiz.querySelectorAll('[data-option]').forEach((o) => o.setAttribute('aria-pressed', String(o === b && chosen)));
    update();
  } else if (b.dataset.jump) { current = Number(b.dataset.jump); draw(); }
  else if (b.dataset.go === 'back') { current--; draw(); }
  else if (current === questions.length - 1) { clearInterval(clock); render({ d: difference(answers), age, answers }, true); }
  else { current++; draw(); }
});
window.addEventListener('hashchange', open);
open();
