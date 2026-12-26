// Fragen und Rechnung des Tests „Biologisches Alter“. Läuft nur im Browser, speichert und sendet nichts.
// Umrechnung nach Spiegelhalter 2016: Das Sterberisiko steigt je Lebensjahr um rund 10 %, also Jahre ≈ 10 · ln(Risikoverhältnis).

export const minAge = 18;
export const maxAge = 95;
export const limits = /** @type {const} */ ([-10, 20]);

/** @param {number} rr */
const years = (rr) => 10 * Math.log(rr);
/** Hälfte des Abstands, für Fragen mit einer mittleren Antwort als Nullpunkt. @param {number} rr */
const half = (rr) => years(rr) / 2;

/**
 * Jede Option: Jahre gegenüber der Antwort mit 0. Die Risikoverhältnisse stehen in der Zusammenfassung der genannten Quelle.
 * `change`: lässt sich im Alltag beeinflussen. `tool`: Sekunden der eingebauten Stoppuhr.
 * @typedef {{ id: string, source: string, change?: boolean, tool?: number, years: number[] }} Question
 * @type {Question[]}
 */
export const questions = [
  // Nie geraucht; aufgehört 1,3; raucht 2,7
  { id: 'smoking', source: 'cho-2024', change: true, years: [0, years(1.3), years(2.7)] },
  // Empfohlene Menge gegenüber keiner: 0,69. Dazwischen halbiert (eigene Annahme).
  { id: 'activity', source: 'garcia-2023', change: true, years: [half(0.69), 0, -half(0.69)] },
  // Zügig gegenüber langsam: 0,74 bei Krebs, dem kleinsten der gefundenen Unterschiede. Dazwischen halbiert.
  { id: 'pace', source: 'goldney-2023', change: true, years: [half(0.74), 0, -half(0.74)] },
  // Unter 7 Stunden 1,06 je Stunde, darüber 1,13 je Stunde.
  { id: 'sleep', source: 'yin-2017', change: true, years: [0, years(1.06), 2 * years(1.06), 2 * years(1.13)] },
  // Reiner Alkohol am Tag: bis 24 g kein klarer Unterschied; 25 bis 44 g 1,05; 45 bis 64 g 1,19; ab 65 g 1,35
  { id: 'alcohol', source: 'zhao-2023', change: true, years: [0, years(1.05), years(1.19), years(1.35)] },
  // 5 gegenüber 2 Portionen: 0,87. Dazwischen halbiert.
  { id: 'plants', source: 'wang-2021', change: true, years: [half(0.87), 0, -half(0.87)] },
  // Verhältnis Taille zu Größe: 1,24 je 0,1. Schritte: 0,05 darunter, 0, 0,1 darüber (eigene Annahme).
  { id: 'waist', source: 'jayedi-2020', change: true, years: [-half(1.24), 0, years(1.24)] },
  // 130 bis 139 oder 80 bis 89: 1,07; ab 140 oder 90: 1,39
  { id: 'pressure', source: 'wang-2022b', change: true, years: [0, years(1.07), years(1.39)] },
  // Gegenüber dem niedrigsten Bereich: 60 bis 80 Schläge 1,12; über 80 Schläge 1,45
  { id: 'pulse', source: 'zhang-2016', tool: 30, years: [-years(1.12), 0, years(1.45 / 1.12)] },
  // 10 Sekunden auf einem Bein nicht geschafft: 1,84
  { id: 'balance', source: 'araujo-2022', tool: 10, years: [0, years(1.84)] },
  // Soziale Isolation: 1,35. Dazwischen halbiert.
  { id: 'people', source: 'nakou-2025', change: true, years: [0, half(1.35), years(1.35)] },
  // Schlecht gegenüber ausgezeichnet: rund 2. In drei gleiche Schritte geteilt (eigene Annahme).
  { id: 'feeling', source: 'desalvo-2006', years: [-years(2) / 3, 0, years(2) / 3, (2 * years(2)) / 3] },
];
/** Darunter ist die Zahl kaum aussagekräftig. */
export const enough = 8;

/** @param {number[]} list */
const combine = (list) => {
  const sum = list.reduce((a, b) => a + b, 0);
  return (sum + Math.max(0, ...list)) / 2;
};
/**
 * Unterschied in ganzen Jahren. Die Faktoren überschneiden sich, deshalb zählt je Richtung der stärkste ganz und jeder weitere halb.
 * Das ist eine eigene Annahme gegen doppeltes Zählen. Offene Fragen (null) zählen 0.
 * @param {(number | null)[]} answers
 */
export const difference = (answers) => {
  const values = parts(answers).map((p) => p.years);
  const raw = combine(values.filter((v) => v > 0)) - combine(values.filter((v) => v < 0).map((v) => -v));
  return Math.min(limits[1], Math.max(limits[0], Math.round(raw))) || 0;
};
/** Beantwortete Fragen mit ihrem Einzelwert, stärkste zuerst. @param {(number | null)[]} answers */
export const parts = (answers) => questions
  .flatMap((q, i) => (answers[i] === null || answers[i] === undefined ? [] : [{ id: q.id, change: !!q.change, years: q.years[/** @type {number} */ (answers[i])] }]))
  .sort((a, b) => Math.abs(b.years) - Math.abs(a.years));

/**
 * Links zum Teilen, alles hinter dem #. Diesen Teil schickt ein Browser nie an einen Server.
 * Ganzes Ergebnis: Alter und Antworten, x für keine Angabe. Kurz: nur der Unterschied in Jahren.
 * @param {number} age @param {(number | null)[]} answers
 */
export const encode = (age, answers) => `#a=${age}-${answers.map((a) => a ?? 'x').join('')}`;
/** @param {number} d */
export const encodeShort = (d) => `#d=${d}`;
/** @param {string} hash @returns {{ d: number, age?: number, answers?: (number | null)[] } | null} */
export const decode = (hash) => {
  const short = hash.match(/^#d=(-?\d{1,2})$/);
  if (short) {
    const d = Number(short[1]) || 0;
    return d >= limits[0] && d <= limits[1] ? { d } : null;
  }
  const full = hash.match(/^#a=(\d\d)-([0-3x]+)$/);
  if (!full || full[2].length !== questions.length) return null;
  const age = Number(full[1]);
  const answers = [...full[2]].map((c) => (c === 'x' ? null : Number(c)));
  if (age < minAge || age > maxAge || answers.some((a, i) => a !== null && a >= questions[i].years.length)) return null;
  return { d: difference(answers), age, answers };
};
