// Bedienung des IQ-Tests. Alles bleibt in Variablen dieser Seite: kein Speicher, keine Anfragen.
import type { iq } from '../i18n/iq';
import { cell, net, shape } from './draw.mjs';
import { areas, decode, encode, estimate, items, optionCount, profile, score } from './quiz.mjs';

type Texts = (typeof iq)['de'] & { sleepUrl: string; studyUrl: string; minutes: number };
type Details = { age: string; sleep?: string; focus?: string; native?: string };
const $ = <T extends HTMLElement = HTMLElement>(s: string, from: ParentNode = document) => from.querySelector<T>(s)!;
const t = JSON.parse($('#iq-texts').textContent!) as Texts;
const lang = document.documentElement.lang as 'de' | 'en' | 'es';
const root = $('#iq');
const [intro, quiz, result] = ['.intro', '.quiz', '.result'].map((s) => $(s, root));
const live = $('#iq-live');
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k) => String(values[k]));

let details: Details = { age: '' };
let answers: (number | null)[] = [];
let orders: number[][] = [];
let current = 0;
let deadline = 0;
let timer = 0;

function show(section: HTMLElement) {
  for (const s of [intro, quiz, result]) s.hidden = s !== section;
  root.hidden = false;
}
const shuffle = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function start() {
  const value = (id: string) => $<HTMLSelectElement>(`#iq-${id}`).value;
  if (!value('age')) {
    $('#iq-error').textContent = t.ageMissing;
    $('#iq-age').setAttribute('aria-invalid', 'true');
    return $('#iq-age').focus();
  }
  details = { age: value('age'), sleep: value('sleep'), focus: value('focus'), native: value('native') };
  answers = items.map(() => null);
  orders = items.map((q) => shuffle(optionCount(q.item)));
  current = 0;
  deadline = Date.now() + t.minutes * 60_000;
  quiz.innerHTML = `<div class="status"><h2 id="iq-count" tabindex="-1"></h2><p class="time">${t.timeLeft} <span role="timer"></span></p></div>
    <div class="task"></div>
    <div class="steps"><button type="button" class="quiet" data-go="back">${t.back}</button><button type="button" class="button" data-go="next"></button></div>
    <nav aria-label="${t.jump}">${items.map((_, i) => `<button type="button" data-jump="${i}">${i + 1}</button>`).join('')}</nav>`;
  show(quiz);
  draw();
  clearInterval(timer);
  timer = window.setInterval(tick, 250);
  tick();
}

function tick() {
  const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const clock = $('[role=timer]', quiz);
  const text = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (clock.textContent !== text) clock.textContent = text;
  if (left <= 60 && !clock.classList.contains('last')) { clock.classList.add('last'); live.textContent = t.lastMinute; }
  if (left === 0) finish(true);
}

function draw(focus = true) {
  const { area, item } = items[current];
  let prompt: string;
  let picture = '';
  let option: (i: number) => string;
  if (item.kind === 'patterns') {
    prompt = t.prompts.patterns;
    picture = `<div class="matrix">${item.cells.map((c) => `<span>${cell(c)}</span>`).join('')}<span class="gap">?</span></div>`;
    option = (i) => cell(item.options[i]);
  } else if (item.kind === 'numbers') {
    prompt = t.prompts.numbers;
    picture = `<p class="series">${item.series.join(', ')}, ?</p>`;
    option = (i) => String(item.options[i]);
  } else if (item.kind === 'logic') {
    prompt = item.text[lang];
    option = (i) => item.options[lang][i];
  } else if (item.kind === 'shape') {
    prompt = t.prompts.shape;
    picture = `<div class="figure">${shape(item.base)}</div>`;
    option = (i) => shape(item.options[i]);
  } else {
    prompt = fill(t.prompts.net, { x: item.ask });
    picture = `<div class="figure wide">${net(item.net)}</div>`;
    option = (i) => item.options[i];
  }
  const visual = item.kind === 'patterns' || item.kind === 'shape';
  $('#iq-count').textContent = fill(t.question, { n: current + 1 });
  $('.task', quiz).innerHTML = `<p class="area">${t.areas[area]}</p><p class="prompt" id="iq-prompt">${prompt}</p>${picture}
    <div class="options ${item.kind === 'logic' ? 'text' : ''}" role="group" aria-labelledby="iq-prompt">${orders[current].map((i, k) => `<button type="button" data-option="${i}" aria-pressed="${answers[current] === i}"${visual ? ` aria-label="${t.answer} ${'ABCDE'[k]}"` : ''}>${option(i)}</button>`).join('')}</div>`;
  $<HTMLButtonElement>('[data-go=back]', quiz).disabled = current === 0;
  update();
  if (focus) $('#iq-count').focus({ preventScroll: true });
  if (focus) quiz.scrollIntoView({ block: 'start' });
}
function update() {
  $('[data-go=next]', quiz).textContent = current === items.length - 1 ? t.finish : answers[current] === null ? t.skip : t.next;
  quiz.querySelectorAll<HTMLElement>('[data-jump]').forEach((b, i) => {
    b.classList.toggle('done', answers[i] !== null);
    b.setAttribute('aria-label', fill(t.question, { n: i + 1 }) + (answers[i] === null ? '' : `, ${t.answered}`));
    if (i === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
}

function finish(timeUp = false) {
  clearInterval(timer);
  render(details, score(answers), { own: true, timeUp, few: answers.filter((a) => a !== null).length < items.length / 2 });
}

function render(d: Details, scores: number[], { own = false, timeUp = false, few = false } = {}) {
  const value = estimate(scores);
  const { strengths, weaknesses } = profile(scores);
  const link = `${location.origin}${location.pathname}${encode(d.age, scores)}`;
  const list = (title: string, keys: readonly (typeof areas)[number][], texts: Record<string, string>) => `<div><h3>${title}</h3><ul>${keys.map((k) => `<li><strong>${t.areas[k]}</strong><br>${texts[k]}</li>`).join('')}</ul></div>`;
  const ageHint = `${t.ageHint} <a href="${t.studyUrl}">${t.ageHintLink}</a>`;
  const hints = [
    ageHint,
    d.sleep === 'low' && `${t.sleepHint} <a href="${t.sleepUrl}">${t.sleepLink}</a>`,
    d.focus === 'noisy' && t.focusHint,
    d.native === 'no' && t.nativeHint,
  ].filter(Boolean);
  result.innerHTML = `<h2 id="iq-result" tabindex="-1">${own ? t.result : t.shared}</h2>${timeUp ? `<p>${t.timeUp}</p>` : ''}
    <div class="iq-score"><p><span>${t.iq}</span><strong>${value}</strong></p>
      <p>${fill(t.points, { n: scores.reduce((a, b) => a + b, 0) })}. ${t.ageGroup}: ${t.ages[d.age as keyof Texts['ages']]}.</p>
      <p class="small">${t.inaccurate}</p></div>
    ${few ? `<p class="warn">${t.few}</p>` : ''}
    <figure class="bars"><figcaption>${t.areaTitle}</figcaption><dl>${areas.map((a, i) => `<div><dt>${t.areas[a]}</dt><dd><span class="bar strong" style="--p:${scores[i] / 6}"></span><span class="val">${fill(t.ofSix, { n: scores[i] })}</span></dd></div>`).join('')}</dl></figure>
    ${weaknesses.length ? `<div class="profile">${strengths.length ? list(t.strengths, strengths, t.strong) : ''}${list(t.weaknesses, weaknesses, t.weak)}</div>` : `<p>${own ? t.balanced : t.sharedBalanced}</p>`}
    ${own ? `<h3>${t.hints}</h3><ul>${hints.map((h) => `<li>${h}</li>`).join('')}</ul>
      <div class="share"><h3>${t.share}</h3><p>${t.linkText}</p><p class="link" aria-label="${t.linkLabel}">${link}</p>
        <button type="button" class="button" data-do="copy">${t.copy}</button> <button type="button" class="quiet" data-do="text">${t.copyText}</button>${'share' in navigator ? ` <button type="button" class="quiet" data-do="share">${t.share}</button>` : ''}<p class="done" role="status"></p></div>` : `<p>${ageHint}</p>`}
    <button type="button" class="${own ? 'quiet' : 'button'}" data-do="again">${own ? t.again : t.own}</button>`;
  /** Dasselbe Ergebnis als Text für Nachrichten. */
  const summary = () => [`${t.iq}: ${value}`, `${fill(t.points, { n: scores.reduce((a, b) => a + b, 0) })}. ${t.ageGroup}: ${t.ages[d.age as keyof Texts['ages']]}.`,
    '', `${t.areaTitle}:`, ...areas.map((a, i) => `- ${t.areas[a]}: ${fill(t.ofSix, { n: scores[i] })}`),
    ...(strengths.length ? ['', `${t.strengths}: ${strengths.map((k) => t.areas[k]).join(', ')}`] : []),
    ...(weaknesses.length ? [`${t.weaknesses}: ${weaknesses.map((k) => t.areas[k]).join(', ')}`] : []),
    '', t.inaccurate, '', t.shareText].join('\n');
  show(result);
  if (own) { $('#iq-result').focus({ preventScroll: true }); result.scrollIntoView({ block: 'start' }); }
  result.onclick = async (e) => {
    const action = (e.target as HTMLElement).closest<HTMLElement>('[data-do]')?.dataset.do;
    const status = result.querySelector<HTMLElement>('.done');
    const copy = (text: string, done: string) => navigator.clipboard.writeText(text).then(() => { status!.textContent = done; }, () => { status!.textContent = t.copyFailed; });
    if (action === 'copy') await copy(link, t.copied);
    if (action === 'text') await copy(`${summary()}\n\n${link}`, t.copiedText);
    if (action === 'share') await navigator.share({ text: summary(), url: link }).catch(() => {});
    if (action === 'again') reset();
  };
}

function reset() {
  if (location.hash) history.replaceState(null, '', location.pathname);
  result.innerHTML = '';
  live.textContent = '';
  show(intro);
  intro.scrollIntoView({ block: 'start' });
  $('#iq-age').focus({ preventScroll: true });
}

function open() {
  const shared = decode(location.hash);
  if (!shared) return show(intro);
  clearInterval(timer);
  render({ age: shared.age }, shared.scores);
}

$('#iq-start').addEventListener('click', start);
$('#iq-age').addEventListener('change', () => { $('#iq-error').textContent = ''; $('#iq-age').removeAttribute('aria-invalid'); });
quiz.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  if (b.dataset.option) {
    answers[current] = Number(b.dataset.option);
    quiz.querySelectorAll('[data-option]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    update();
  } else if (b.dataset.jump) { current = Number(b.dataset.jump); draw(); }
  else if (b.dataset.go === 'back') { current--; draw(); }
  else if (current === items.length - 1) finish();
  else { current++; draw(); }
});
window.addEventListener('hashchange', open);
open();
