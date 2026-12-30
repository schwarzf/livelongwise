// Bedienung des IQ-Tests. Alles bleibt in Variablen dieser Seite: kein Speicher, keine Anfragen.
import type { iq } from '../i18n/iq';
import { $, clearError, clearHash, fill, focusOn, keepsView, markSteps, required, resultActions, sections, shareBox, stepButtons } from '../quiz/test-ui';
import { cell, net, shape } from './draw.mjs';
import { areas, decode, decodeChallenge, encode, encodeChallenge, estimate, items, optionCount, profile, score, youth } from './quiz.mjs';

type Texts = (typeof iq)['de'] & { why: Record<(typeof areas)[number], string[]>; sleepUrl: string; studyUrl: string; minutes: number; practice: Record<string, { url: string; name: string } | undefined> };
type Details = { age: string; sleep?: string; focus?: string; native?: string };
const t = JSON.parse($('#iq-texts').textContent!) as Texts;
const lang = document.documentElement.lang as 'de' | 'en' | 'es';
const root = $('#iq');
const { intro, quiz, result, show } = sections(root);
const ageSelect = $<HTMLSelectElement>('#iq-age');
const live = $('#iq-live');

let details: Details = { age: '' };
let answers: (number | null)[] = [];
let orders: number[][] = [];
let current = 0;
let deadline = 0;
let timer = 0;
let rival: number[] | null = null; // Punkte aus einem Link, gegen die gespielt wird.
const sum = (scores: number[]) => scores.reduce((a, b) => a + b, 0);

const shuffle = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function start() {
  const value = (id: string) => $<HTMLSelectElement>(`#iq-${id}`).value;
  const age = required(ageSelect, $('#iq-error'), t.ageMissing);
  if (!age) return;
  details = { age, sleep: value('sleep'), focus: value('focus'), native: value('native') };
  answers = items.map(() => null);
  orders = items.map((q) => shuffle(optionCount(q.item)));
  current = 0;
  deadline = Date.now() + t.minutes * 60_000;
  quiz.innerHTML = `<div class="status"><h2 id="iq-count" tabindex="-1"></h2><p class="time">${t.timeLeft} <span role="timer"></span></p></div>
    <div class="task"></div><p class="open-tasks" hidden><span></span> <button type="button" class="quiet" data-go="open">${t.toOpen}</button></p>
    <div class="steps"><button type="button" class="quiet" data-go="back">${t.back}</button><button type="button" class="button" data-go="next"></button></div>
    ${stepButtons(items.length, t.jump)}`;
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

/** Frage, Bild und Antworten einer Aufgabe. `gap` füllt das leere Feld eines Musters. */
function view(item: (typeof items)[number]['item'], gap = '<span class="gap">?</span>') {
  if (item.kind === 'patterns') return { visual: true, prompt: t.prompts.patterns, picture: `<div class="matrix" role="img" aria-label="${t.pictures.patterns}">${item.cells.map((c) => `<span>${cell(c)}</span>`).join('')}${gap}</div>`, option: (i: number) => cell(item.options[i]) };
  if (item.kind === 'numbers') return { visual: false, prompt: t.prompts.numbers, picture: `<p class="series">${item.series.join(', ')}, ?</p>`, option: (i: number) => String(item.options[i]) };
  if (item.kind === 'logic') return { visual: false, prompt: item.text[lang], picture: '', option: (i: number) => item.options[lang][i] };
  if (item.kind === 'shape') return { visual: true, prompt: t.prompts.shape, picture: `<div class="figure" role="img" aria-label="${t.pictures.shape}">${shape(item.base)}</div>`, option: (i: number) => shape(item.options[i]) };
  return { visual: false, prompt: fill(t.prompts.net, { x: item.ask }), picture: `<div class="figure wide" role="img" aria-label="${t.pictures.net}">${net(item.net)}</div>`, option: (i: number) => item.options[i] };
}

function draw() {
  const { area, item } = items[current];
  const { visual, prompt, picture, option } = view(item);
  $('#iq-count').textContent = fill(t.question, { n: current + 1 });
  $('.task', quiz).innerHTML = `<p class="area">${t.areas[area]}</p><p class="prompt" id="iq-prompt">${prompt}</p>${picture}
    <div class="options ${item.kind === 'logic' ? 'text' : ''}" role="group" aria-labelledby="iq-prompt">${orders[current].map((i, k) => `<button type="button" data-option="${i}" aria-pressed="${answers[current] === i}"${visual ? ` aria-label="${t.answer} ${'ABCDE'[k]}"` : ''}>${option(i)}</button>`).join('')}</div>`;
  $<HTMLButtonElement>('[data-go=back]', quiz).disabled = current === 0;
  update();
  focusOn(quiz, $('#iq-count'));
}
/** Erste offene Aufgabe außer der aktuellen, sonst -1. */
const firstOpen = () => answers.findIndex((a, i) => a === null && i !== current);
function update() {
  const last = current === items.length - 1;
  $('.open-tasks', quiz).hidden = !last || firstOpen() < 0;
  $('.open-tasks span', quiz).textContent = fill(t.openTasks, { n: answers.filter((a) => a === null).length });
  $('[data-go=next]', quiz).textContent = last ? t.finish : answers[current] === null ? t.skip : t.next;
  markSteps(quiz, current, (i) => answers[i] !== null, (i, done) => fill(t.question, { n: i + 1 }) + (done ? `, ${t.answered}` : ''));
}

function finish(timeUp = false) {
  clearInterval(timer);
  render(details, score(answers), { own: true, timeUp, few: answers.filter((a) => a !== null).length < items.length / 2 });
}

/** Falsche und offene Aufgaben mit eigener Antwort, Lösung und Erklärung. Steht nur im eigenen Ergebnis, nie im geteilten. */
function solutions() {
  const missed = items.map((q, i) => ({ ...q, i })).filter(({ i }) => answers[i] !== 0);
  if (!missed.length) return `<section class="solutions"><h2 tabindex="-1">${t.solutions}</h2><p>${t.allRight}</p></section>`;
  const list = missed.map(({ area, item, i }) => {
    const { visual, prompt, picture, option } = view(item, item.kind === 'patterns' ? `<span class="found">${cell(item.options[0])}</span>` : undefined);
    const show = (k: number) => (visual ? `<span class="pick" role="img" aria-label="${t.answer} ${'ABCDE'[orders[i].indexOf(k)]}">${option(k)}</span>` : option(k));
    const given = answers[i];
    return `<li><h3>${fill(t.question, { n: i + 1 })}</h3><p class="area">${t.areas[area]}</p><p class="prompt">${prompt}</p>${picture}
      <dl class="${visual ? 'visual' : ''}"><div><dt>${t.yours}</dt><dd>${given === null ? t.open : show(given)}</dd></div><div class="right"><dt>${t.right}</dt><dd>${show(0)}</dd></div></dl>
      <p>${t.why[area][Math.floor(i / areas.length)]}</p></li>`;
  });
  return `<section class="solutions"><h2 tabindex="-1">${t.solutions}</h2><p>${fill(t.solutionsText, { n: missed.length })}</p><ol>${list.join('')}</ol></section>`;
}

/** Beide Ergebnisse nebeneinander. */
function versus(mine: number[], theirs: number[]) {
  const lead = sum(mine) - sum(theirs);
  const row = (name: string, a: number, b: number) => `<tr><th scope="row">${name}</th><td>${a}</td><td>${b}</td></tr>`;
  return `<section class="versus"><h3>${t.versus}</h3><p><strong>${fill(lead > 0 ? t.won : lead < 0 ? t.lost : t.tie, { n: Math.abs(lead) })}</strong></p>
    <table class="data"><thead><tr><th scope="col">${t.area}</th><th scope="col">${t.you}</th><th scope="col">${t.them}</th></tr></thead>
      <tbody>${areas.map((a, i) => row(t.areas[a], mine[i], theirs[i])).join('')}${row(t.total, sum(mine), sum(theirs))}</tbody></table>
    <p class="small">${t.versusNote}</p></section>`;
}
const dareBox = (link: string, text: string) => `<div class="share dare"><h3>${t.challenge}</h3><p>${t.challengeText}</p><p class="link" role="group" aria-label="${t.challengeLabel}">${text}<br>${link}</p>
  <button type="button" class="button" data-do="dare">${t.challengeCopy}</button>${'share' in navigator ? ` <button type="button" class="quiet" data-do="send">${t.challengeSend}</button>` : ''}<p class="done" role="status"></p></div>`;

function render(d: Details, scores: number[], { own = false, timeUp = false, few = false } = {}) {
  const value = estimate(scores);
  const { strengths, weaknesses } = profile(scores);
  const link = `${location.origin}${location.pathname}${encode(d.age, scores)}`;
  const challenge = { link: `${location.origin}${location.pathname}${encodeChallenge(scores)}`, text: fill(t.challengeMessage, { n: sum(scores) }), copied: t.challengeCopied };
  const list = (title: string, keys: readonly (typeof areas)[number][], texts: Record<string, string>) => `<div><h3>${title}</h3><ul>${keys.map((k) => `<li><strong>${t.areas[k]}</strong><br>${texts[k]}${own && texts === t.weak && t.practice[k] ? ` <a href="${t.practice[k].url}">${t.practice[k].name}</a>` : ''}</li>`).join('')}</ul></div>`;
  const ageHint = `${t.ageHint} <a href="${t.studyUrl}" target="_blank" rel="noopener">${t.ageHintLink}</a>`;
  // Unter 18 passt weder die Umrechnung noch der Hinweis zum Altern.
  const young = youth.includes(d.age);
  const youngText = young ? (own ? t.youthHint : t.sharedYouth) : '';
  const hints = [
    !young && ageHint,
    d.sleep === 'low' && `${t.sleepHint} <a href="${t.sleepUrl}">${t.sleepLink}</a>`,
    d.focus === 'noisy' && t.focusHint,
    d.native === 'no' && t.nativeHint,
  ].filter(Boolean);
  result.innerHTML = `<h2 id="iq-result" tabindex="-1">${own ? t.result : t.shared}</h2>${timeUp ? `<p>${t.timeUp}</p>` : ''}
    <div class="iq-score"><p><span>${t.iq}</span><strong>${value}</strong></p>
      <p>${fill(t.points, { n: sum(scores) })}. ${t.ageGroup}: ${t.ages[d.age as keyof Texts['ages']]}.</p>
      <p class="small">${t.inaccurate}</p></div>
    ${own && rival ? versus(scores, rival) : ''}
    ${own ? `<button type="button" class="quiet" data-do="solutions">${t.solutionsJump}</button>` : ''}
    ${young ? `<p class="warn">${youngText}</p>` : ''}
    ${few ? `<p class="warn">${t.few}</p>` : ''}
    <figure class="bars"><figcaption>${t.areaTitle}</figcaption><dl>${areas.map((a, i) => `<div><dt>${t.areas[a]}</dt><dd><span class="bar strong" style="--p:${scores[i] / 6}"></span><span class="val">${fill(t.ofSix, { n: scores[i] })}</span></dd></div>`).join('')}</dl></figure>
    ${weaknesses.length ? `<div class="profile">${strengths.length ? list(t.strengths, strengths, t.strong) : ''}${list(t.weaknesses, weaknesses, t.weak)}</div>` : `<p>${own ? t.balanced : t.sharedBalanced}</p>`}
    ${own ? `${hints.length ? `<h3>${t.hints}</h3><ul>${hints.map((h) => `<li>${h}</li>`).join('')}</ul>` : ''}
      ${dareBox(challenge.link, challenge.text)}
      ${shareBox(t, link)}` : young ? '' : `<p>${ageHint}</p>`}
    ${own ? solutions() : ''}<button type="button" class="${own ? 'quiet' : 'button'}" data-do="again">${own ? t.again : t.own}</button>`;
  /** Dasselbe Ergebnis als Text für Nachrichten. */
  const summary = () => [`${t.iq}: ${value}`, `${fill(t.points, { n: sum(scores) })}. ${t.ageGroup}: ${t.ages[d.age as keyof Texts['ages']]}.`,
    '', `${t.areaTitle}:`, ...areas.map((a, i) => `- ${t.areas[a]}: ${fill(t.ofSix, { n: scores[i] })}`),
    ...(strengths.length ? ['', `${t.strengths}: ${strengths.map((k) => t.areas[k]).join(', ')}`] : []),
    ...(weaknesses.length ? [`${t.weaknesses}: ${weaknesses.map((k) => t.areas[k]).join(', ')}`] : []),
    '', t.inaccurate, ...(young ? [t.sharedYouth] : []), '', t.shareText].join('\n');
  show(result);
  if (own) focusOn(result, $('#iq-result'));
  resultActions(result, t, { link, summary, challenge, own, again: () => reset(own ? rival : scores) });
  const jump = result.querySelector<HTMLElement>('[data-do=solutions]');
  jump?.addEventListener('click', () => focusOn($('.solutions', result), $('.solutions h2', result)));
}

/** Gegner merken und auf der Startansicht zeigen. */
function setRival(scores: number[] | null) {
  rival = scores;
  $('#iq-rival').hidden = !scores;
  $('#iq-rival p').textContent = scores ? fill(t.rivalText, { n: sum(scores) }) : '';
}

/** Zurück zum Start. Wer ein geteiltes Ergebnis gesehen hat, spielt gegen dieses. */
function reset(against: number[] | null) {
  setRival(against);
  fromLink = false;
  clearHash();
  result.innerHTML = '';
  live.textContent = '';
  show(intro);
  focusOn(intro, ageSelect);
}

let fromLink = false; // Ein geteiltes Ergebnis ist zu sehen.
function open() {
  const shared = decode(location.hash);
  const dare = decodeChallenge(location.hash);
  if (shared) {
    clearInterval(timer);
    fromLink = true;
    render({ age: shared.age }, shared.scores);
  } else if (dare) {
    clearInterval(timer);
    fromLink = false;
    setRival(dare);
    show(intro);
  } else if (keepsView(root, fromLink)) return;
  else { fromLink = false; show(intro); }
}

$('#iq-start').addEventListener('click', start);
clearError(ageSelect, $('#iq-error'));
quiz.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  if (b.dataset.option) {
    answers[current] = Number(b.dataset.option);
    quiz.querySelectorAll('[data-option]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    update();
  } else if (b.dataset.jump) { current = Number(b.dataset.jump); draw(); }
  else if (b.dataset.go === 'back') { current--; draw(); }
  else if (b.dataset.go === 'open') { current = firstOpen(); draw(); }
  else if (current === items.length - 1) finish();
  else { current++; draw(); }
});
window.addEventListener('hashchange', open);
open();
