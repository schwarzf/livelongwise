// Aufgaben und Auswertung des IQ-Tests. Läuft nur im Browser, speichert und sendet nichts.
// Bei jeder Aufgabe ist options[0] richtig, gemischt wird erst beim Anzeigen. tests/iq.test.mjs rechnet alle Lösungen nach.

export const minutes = 10;
export const areas = /** @type {const} */ (['patterns', 'numbers', 'logic', 'space']);
/** Altersgruppen unter 18. Die Umrechnung in eine IQ-Zahl passt für sie nicht, deshalb gibt es dort einen Hinweis. */
export const youth = ['00', '14'];
export const ages = [...youth, '18', '30', '40', '50', '60', '70', '80'];
export const perArea = 6;

/** @typedef {{ s?: 'circle' | 'square' | 'triangle', n?: number, small?: boolean, f?: 'none' | 'mid' | 'full', arrow?: number, dots?: number, seg?: number }} Cell */
/** @typedef {[number, number][]} Shape */

const S = /** @type {const} */ (['circle', 'square', 'triangle']);
const F = /** @type {const} */ (['none', 'mid', 'full']);
const segments = [[1, 6, 7], [2, 4, 6], [8, 3, 11]];
/** Regeln der Muster: Zeile und Spalte von 0 bis 2 ergeben das Feld. @type {((r: number, c: number) => Cell)[]} */
export const rules = [
  (r, c) => ({ s: S[r], n: c + 1, f: 'full', ...(c === 0 && { small: true }) }),
  (r, c) => ({ s: S[(r + c) % 3], n: 1, f: F[r] }),
  (r, c) => ({ arrow: (r * 90 + c * 45) % 360 }),
  (r, c) => ({ s: S[(r + c) % 3], n: 1, f: F[(r + 2 * c) % 3] }),
  (r, c) => ({ dots: [[1, 3, 4], [2, 3, 5], [4, 2, 6]][r][c] }),
  // Dritte Spalte: Linien, die nur in einem der beiden ersten Felder stehen.
  (r, c) => ({ seg: segments[r][c] }),
];
/** @type {Cell[][]} */
const patternOptions = [
  [{ s: 'triangle', n: 3, f: 'full' }, { s: 'triangle', n: 2, f: 'full' }, { s: 'square', n: 3, f: 'full' }, { s: 'triangle', n: 3, f: 'none' }, { s: 'circle', n: 3, f: 'full' }],
  [{ s: 'square', n: 1, f: 'full' }, { s: 'square', n: 1, f: 'mid' }, { s: 'triangle', n: 1, f: 'full' }, { s: 'circle', n: 1, f: 'full' }, { s: 'square', n: 1, f: 'none' }],
  [{ arrow: 270 }, { arrow: 225 }, { arrow: 315 }, { arrow: 90 }, { arrow: 0 }],
  [{ s: 'square', n: 1, f: 'none' }, { s: 'square', n: 1, f: 'mid' }, { s: 'square', n: 1, f: 'full' }, { s: 'circle', n: 1, f: 'none' }, { s: 'triangle', n: 1, f: 'none' }],
  [{ dots: 6 }, { dots: 5 }, { dots: 7 }, { dots: 8 }, { dots: 4 }],
  [{ seg: 11 }, { seg: 3 }, { seg: 15 }, { seg: 9 }, { seg: 7 }],
];

/** @type {[number[], number[]][]} */
const series = [
  [[3, 7, 11, 15], [19, 18, 20, 17, 23]],
  [[2, 6, 18, 54], [162, 108, 72, 216, 156]],
  [[5, 6, 8, 11, 15], [20, 19, 21, 18, 22]],
  [[4, 9, 6, 11, 8], [13, 5, 10, 12, 16]],
  [[3, 4, 7, 11, 18], [29, 25, 27, 36, 31]],
  [[2, 20, 4, 17, 8, 14, 16], [11, 32, 12, 18, 10]],
];

/** @type {{ text: Record<'de' | 'en' | 'es', string>, options: Record<'de' | 'en' | 'es', string[]> }[]} */
const logic = [
  { text: { de: 'Buch verhält sich zu Kapitel wie Theaterstück zu …', en: 'Book is to chapter as play is to …', es: 'Libro es a capítulo como obra de teatro es a…' },
    options: { de: ['Akt', 'Bühne', 'Schauspieler', 'Vorhang', 'Publikum'], en: ['act', 'stage', 'actor', 'curtain', 'audience'], es: ['acto', 'escenario', 'actor', 'telón', 'público'] } },
  { text: { de: 'Anna ist älter als Ben. Carla ist jünger als Ben. David ist älter als Anna. Wer ist am zweitältesten?', en: 'Anna is older than Ben. Carla is younger than Ben. David is older than Anna. Who is the second oldest?', es: 'Ana es mayor que Bruno. Carla es menor que Bruno. David es mayor que Ana. ¿Quién es la segunda persona de más edad?' },
    options: { de: ['Anna', 'Ben', 'Carla', 'David'], en: ['Anna', 'Ben', 'Carla', 'David'], es: ['Ana', 'Bruno', 'Carla', 'David'] } },
  { text: { de: 'Alle Lumen sind Taren. Kein Tare ist ein Vok. Was folgt daraus sicher?', en: 'All lumes are tares. No tare is a vok. What follows for certain?', es: 'Todos los lumes son tares. Ningún tare es un vok. ¿Qué se deduce con seguridad?' },
    options: { de: ['Kein Lume ist ein Vok.', 'Alle Taren sind Lumen.', 'Einige Lumen sind Voks.', 'Alle Voks sind Lumen.'], en: ['No lume is a vok.', 'All tares are lumes.', 'Some lumes are voks.', 'All voks are lumes.'], es: ['Ningún lume es un vok.', 'Todos los tares son lumes.', 'Algunos lumes son voks.', 'Todos los voks son lumes.'] } },
  { text: { de: 'Immer wenn die Lampe leuchtet, ist jemand zu Hause. Es ist niemand zu Hause. Was folgt daraus sicher?', en: 'Whenever the lamp is on, someone is at home. Nobody is at home. What follows for certain?', es: 'Siempre que la lámpara está encendida, hay alguien en casa. No hay nadie en casa. ¿Qué se deduce con seguridad?' },
    options: { de: ['Die Lampe leuchtet nicht.', 'Die Lampe leuchtet.', 'Die Lampe ist kaputt.', 'Über die Lampe lässt sich nichts sagen.'], en: ['The lamp is off.', 'The lamp is on.', 'The lamp is broken.', 'Nothing can be said about the lamp.'], es: ['La lámpara está apagada.', 'La lámpara está encendida.', 'La lámpara está rota.', 'No se puede decir nada sobre la lámpara.'] } },
  { text: { de: 'Einige blaue Steine sind rund. Alle runden Steine sind schwer. Was folgt daraus sicher?', en: 'Some blue stones are round. All round stones are heavy. What follows for certain?', es: 'Algunas piedras azules son redondas. Todas las piedras redondas son pesadas. ¿Qué se deduce con seguridad?' },
    options: { de: ['Einige blaue Steine sind schwer.', 'Alle blauen Steine sind schwer.', 'Alle schweren Steine sind rund.', 'Einige blaue Steine sind nicht schwer.'], en: ['Some blue stones are heavy.', 'All blue stones are heavy.', 'All heavy stones are round.', 'Some blue stones are not heavy.'], es: ['Algunas piedras azules son pesadas.', 'Todas las piedras azules son pesadas.', 'Todas las piedras pesadas son redondas.', 'Algunas piedras azules no son pesadas.'] } },
  { text: { de: 'In genau einer Kiste liegt ein Schlüssel. Auf A steht: „Er ist hier.“ Auf B steht: „Er ist nicht hier.“ Auf C steht: „Er ist nicht in A.“ Genau eine Aufschrift stimmt. Wo ist der Schlüssel?', en: 'Exactly one box holds a key. Box A says: “It is here.” Box B says: “It is not here.” Box C says: “It is not in A.” Exactly one label is true. Where is the key?', es: 'Exactamente una caja contiene una llave. En A pone: «Está aquí». En B pone: «No está aquí». En C pone: «No está en A». Exactamente una etiqueta es cierta. ¿Dónde está la llave?' },
    options: { de: ['In B', 'In A', 'In C', 'Das lässt sich nicht sagen.'], en: ['In B', 'In A', 'In C', 'It cannot be determined.'], es: ['En B', 'En A', 'En C', 'No se puede saber.'] } },
];

/** An den Ursprung geschoben und sortiert, damit sich Figuren vergleichen lassen. @param {Shape} p @returns {Shape} */
export const normal = (p) => {
  const x = Math.min(...p.map((c) => c[0]));
  const y = Math.min(...p.map((c) => c[1]));
  return p.map((c) => /** @type {[number, number]} */ ([c[0] - x, c[1] - y])).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};
/** Dreht um 90 Grad, `times`-mal. @param {Shape} p @param {number} times @returns {Shape} */
export const turn = (p, times) => (times === 0 ? normal(p) : turn(p.map(([x, y]) => [-y, x]), times - 1));
/** @param {Shape} p @returns {Shape} */
export const mirror = (p) => normal(p.map(([x, y]) => [-x, y]));

/** Vorlage, Drehung der Lösung und zwei veränderte Figuren. @type {{ base: Shape, turns: number, changed: Shape[] }[]} */
const shapes = [
  { base: [[0, 0], [0, 1], [0, 2], [1, 2]], turns: 1, changed: [[[0, 0], [0, 1], [0, 2], [1, 1]], [[0, 0], [0, 1], [1, 1], [1, 2]]] },
  { base: [[0, 0], [1, 0], [1, 1], [1, 2], [2, 1]], turns: 2, changed: [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]]] },
  { base: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 1]], turns: 3, changed: [[[0, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 2], [3, 1]]] },
  { base: [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [2, 3], [3, 3]], turns: 1, changed: [[[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [4, 2], [3, 3]], [[0, 1], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [2, 3], [3, 3]]] },
];
/** Würfelnetze: Feld je Buchstabe, gesuchter Buchstabe, Lösung zuerst. @type {{ net: Record<string, [number, number]>, ask: string, options: string[] }[]} */
const nets = [
  { net: { A: [1, 0], B: [0, 1], C: [1, 1], D: [2, 1], E: [3, 1], F: [1, 2] }, ask: 'B', options: ['D', 'A', 'C', 'E', 'F'] },
  { net: { A: [0, 0], B: [1, 0], C: [1, 1], D: [2, 1], E: [2, 2], F: [3, 2] }, ask: 'C', options: ['F', 'A', 'B', 'D', 'E'] },
];

/** @typedef {{ kind: 'patterns', cells: Cell[], options: Cell[] } | { kind: 'numbers', series: number[], options: number[] } | { kind: 'logic', text: Record<'de' | 'en' | 'es', string>, options: Record<'de' | 'en' | 'es', string[]> } | { kind: 'shape', base: Shape, options: Shape[] } | { kind: 'net', net: Record<string, [number, number]>, ask: string, options: string[] }} Item */
/** @type {Item[]} */
const space = [
  ...shapes.map(({ base, turns, changed }) => ({ kind: /** @type {const} */ ('shape'), base, options: [turn(base, turns), turn(mirror(base), turns), turn(mirror(base), (turns + 1) % 4), ...changed.map((c, i) => turn(c, turns + i))] })),
  ...nets.map((n) => ({ kind: /** @type {const} */ ('net'), ...n })),
];
const pools = {
  patterns: rules.map((rule, i) => ({ kind: /** @type {const} */ ('patterns'), cells: Array.from({ length: 8 }, (_, k) => rule(Math.floor(k / 3), k % 3)), options: patternOptions[i] })),
  numbers: series.map(([s, options]) => ({ kind: /** @type {const} */ ('numbers'), series: s, options })),
  logic: logic.map((l) => ({ kind: /** @type {const} */ ('logic'), ...l })),
  space,
};
/** Aufgabenarten wechseln sich ab und werden schwerer. @type {{ area: typeof areas[number], item: Item }[]} */
export const items = Array.from({ length: perArea }, (_, i) => areas.map((area) => ({ area, item: pools[area][i] }))).flat();
/** @param {Item} item */
export const optionCount = (item) => (item.kind === 'logic' ? item.options.de.length : item.options.length);

/** Punkte je Bereich. Antwort 0 ist richtig, null ist offen. @param {(number | null)[]} answers */
export const score = (answers) => areas.map((area) => items.filter((q, i) => q.area === area && answers[i] === 0).length);

/**
 * Grobe IQ-Schätzung ohne Eichstichprobe. Annahme, nicht gemessen: im Schnitt 13 von 24 Punkten bei einer Streuung von 4,5.
 * Begrenzt auf 70 bis 135, weil 24 Aufgaben die Ränder nicht unterscheiden können.
 * @param {number[]} scores
 */
export const estimate = (scores) => {
  const raw = scores.reduce((a, b) => a + b, 0);
  return Math.min(135, Math.max(70, Math.round(100 + ((raw - 13) / 4.5) * 15)));
};
/** Stärkste und schwächste Bereiche; beide leer, wenn alle gleich sind. Eine Stärke braucht mindestens die Hälfte der Punkte. @param {number[]} scores */
export const profile = (scores) => {
  const max = Math.max(...scores);
  const min = Math.min(...scores);
  /** @param {number} v */
  const at = (v) => (max === min ? [] : areas.filter((_, i) => scores[i] === v));
  return { strengths: max * 2 >= perArea ? at(max) : [], weaknesses: at(min) };
};

/** Das Ergebnis steht nur hinter dem # im Link. Diesen Teil schickt ein Browser nie an einen Server. @param {string} age @param {number[]} scores */
export const encode = (age, scores) => `#e=${age}-${scores.join('.')}`;
/** @param {string} hash */
export const decode = (hash) => {
  const m = hash.match(/^#e=(\d\d)-([0-6])\.([0-6])\.([0-6])\.([0-6])$/);
  return m && ages.includes(m[1]) ? { age: m[1], scores: m.slice(2).map(Number) } : null;
};
/** Link zum Herausfordern: nur die Punkte je Bereich, ohne Altersgruppe. @param {number[]} scores */
export const encodeChallenge = (scores) => `#v=${scores.join('.')}`;
/** @param {string} hash */
export const decodeChallenge = (hash) => hash.match(/^#v=([0-6])\.([0-6])\.([0-6])\.([0-6])$/)?.slice(1).map(Number) ?? null;
