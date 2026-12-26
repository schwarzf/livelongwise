/** Häufigste Antworten in der Reihenfolge ihres ersten Auftretens. Bei Gleichstand mehrere. @param {(string | undefined)[]} chosen @returns {string[]} */
export function winners(chosen) {
  const given = chosen.filter((c) => c !== undefined);
  /** @param {string} c */
  const count = (c) => given.filter((x) => x === c).length;
  const max = Math.max(0, ...given.map(count));
  return [...new Set(given)].filter((c) => count(c) === max);
}
