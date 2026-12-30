// Übungsaufgaben für die Übungsseiten und die Beispiele auf der Testseite. Keine davon kommt im IQ-Test vor.
// tests/practice.test.mjs rechnet die Lösungen nach.
import { mirror, turn } from './quiz.mjs';

/** @typedef {import('./quiz.mjs').Cell} Cell */
export const levels = /** @type {const} */ (['easy', 'medium', 'hard']);

/**
 * Zahlenreihen. Die letzte Zahl ist die gesuchte. `steps` führt von Zahl zu Zahl,
 * bei `lag: 2` jeweils zur übernächsten, weil zwei Reihen ineinanderstecken.
 * @type {{ level: typeof levels[number], series: number[], steps?: string[], lag?: number }[]}
 */
export const series = [
  { level: 'easy', series: [5, 11, 17, 23, 29], steps: ['+6', '+6', '+6', '+6'] },
  { level: 'easy', series: [50, 43, 36, 29, 22], steps: ['−7', '−7', '−7', '−7'] },
  { level: 'easy', series: [80, 40, 20, 10, 5], steps: [':2', ':2', ':2', ':2'] },
  { level: 'easy', series: [1, 4, 16, 64, 256], steps: ['×4', '×4', '×4', '×4'] },
  { level: 'medium', series: [2, 4, 8, 14, 22, 32], steps: ['+2', '+4', '+6', '+8', '+10'] },
  { level: 'medium', series: [1, 4, 9, 16, 25, 36], steps: ['+3', '+5', '+7', '+9', '+11'] },
  { level: 'medium', series: [10, 14, 12, 16, 14, 18], steps: ['+4', '−2', '+4', '−2', '+4'] },
  { level: 'medium', series: [3, 6, 5, 10, 9, 18], steps: ['×2', '−1', '×2', '−1', '×2'] },
  { level: 'hard', series: [2, 5, 11, 23, 47, 95], steps: ['+3', '+6', '+12', '+24', '+48'] },
  { level: 'hard', series: [1, 2, 6, 24, 120, 720], steps: ['×2', '×3', '×4', '×5', '×6'] },
  { level: 'hard', series: [3, 30, 6, 25, 12, 20, 24], steps: ['×2', '−5', '×2', '−5', '×2'], lag: 2 },
  { level: 'hard', series: [2, 3, 6, 18, 108] },
];

const S = /** @type {const} */ (['circle', 'square', 'triangle']);
const F = /** @type {const} */ (['none', 'mid', 'full']);
const minus = [[5, 2, 3], [7, 3, 4], [6, 1, 5]];
const either = [[1, 2, 3], [5, 6, 7], [9, 3, 11]];
const both = [[7, 3, 3], [11, 14, 10], [7, 13, 5]];
/**
 * Muster: `rule` liefert jedes Feld aus Zeile und Spalte, `wrong` die falschen Antworten, `place` die Stelle der richtigen.
 * @type {{ level: typeof levels[number], rule: (r: number, c: number) => Cell, wrong: Cell[], place: number }[]}
 */
export const patterns = [
  { level: 'easy', place: 2, rule: (r, c) => ({ s: S[c], n: r + 1, f: 'none', ...(r === 0 && { small: true }) }),
    wrong: [{ s: 'triangle', n: 2, f: 'none' }, { s: 'square', n: 3, f: 'none' }, { s: 'triangle', n: 3, f: 'full' }, { s: 'circle', n: 3, f: 'none' }] },
  { level: 'easy', place: 0, rule: (r, c) => ({ s: S[r], n: 1, f: F[c] }),
    wrong: [{ s: 'triangle', n: 1, f: 'mid' }, { s: 'square', n: 1, f: 'full' }, { s: 'triangle', n: 1, f: 'none' }, { s: 'circle', n: 1, f: 'full' }] },
  { level: 'easy', place: 3, rule: (r, c) => ({ arrow: (r * 45 - c * 90 + 360) % 360 }),
    wrong: [{ arrow: 180 }, { arrow: 90 }, { arrow: 225 }, { arrow: 0 }] },
  { level: 'medium', place: 1, rule: (r, c) => ({ dots: minus[r][c] }), wrong: [{ dots: 7 }, { dots: 4 }, { dots: 6 }, { dots: 3 }] },
  { level: 'medium', place: 4, rule: (r, c) => ({ s: S[(r + c) % 3], n: 1 + ((c - r + 3) % 3), f: 'full', ...(c === r && { small: true }) }),
    wrong: [{ s: 'square', n: 2, f: 'full' }, { s: 'circle', n: 1, small: true, f: 'full' }, { s: 'square', n: 3, f: 'full' }, { s: 'triangle', n: 1, small: true, f: 'full' }] },
  { level: 'medium', place: 2, rule: (r, c) => ({ seg: either[r][c] }), wrong: [{ seg: 10 }, { seg: 15 }, { seg: 9 }, { seg: 7 }] },
  { level: 'hard', place: 0, rule: (r, c) => ({ seg: both[r][c] }), wrong: [{ seg: 10 }, { seg: 15 }, { seg: 1 }, { seg: 3 }] },
  { level: 'hard', place: 3, rule: (r, c) => ({ s: S[(r + 2 * c) % 3], n: r + 1, f: F[(r + c) % 3], ...(r === 0 && { small: true }) }),
    wrong: [{ s: 'circle', n: 3, f: 'full' }, { s: 'square', n: 3, f: 'mid' }, { s: 'circle', n: 2, f: 'mid' }, { s: 'triangle', n: 3, f: 'mid' }] },
];
/** Die acht sichtbaren Felder und die Antworten in der Reihenfolge der Seite. @param {(typeof patterns)[number]} p */
export const layout = ({ rule, wrong, place }) => ({
  cells: Array.from({ length: 8 }, (_, k) => rule(Math.floor(k / 3), k % 3)),
  options: [...wrong.slice(0, place), rule(2, 2), ...wrong.slice(place)],
});

/** Beispiel zum Drehen: Vorlage und vier Antworten. @type {import('./quiz.mjs').Shape} */
const base = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2]];
export const rotation = { base, place: 1, options: [turn(mirror(base), 1), turn(base, 1), turn([[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 1]], 1), mirror(base)] };

/** Verteilung geeichter IQ-Werte in Prozent (Normalverteilung, Mittel 100, Streuung 15), gerundet. */
export const distribution = [[0, 70, 2], [70, 85, 14], [85, 100, 34], [100, 115, 34], [115, 130, 14], [130, 0, 2]];

/** Erfundenes Beispiel für die Auswertung, Punkte je Bereich. */
export const sample = [6, 4, 5, 2];
/** Richtige Antworten, zu denen die Tabelle den IQ zeigt. */
export const tableRows = [9, 13, 16, 20];
/** Wie viele von 100 Menschen in einem geeichten Test (Mittel 100, Streuung 15) unter diesem Wert liegen. @param {number} iq */
export const below = (iq) => {
  let sum = 0;
  for (let x = -6; x < (iq - 100) / 15; x += 0.001) sum += Math.exp((-x * x) / 2) * 0.001;
  return Math.round((100 * sum) / Math.sqrt(2 * Math.PI));
};
