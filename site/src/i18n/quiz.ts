import type { Lang } from '.';

const de = {
  private: 'Läuft nur in deinem Browser. Deine Antworten werden weder gespeichert noch gesendet.',
  fact: 'Stimmt', myth: 'Mythos',
  right: 'Richtig!', wrong: 'Leider nein.',
  factAnswer: 'Das stimmt.', mythAnswer: 'Das ist ein Mythos.',
  score: '{n} von {all} richtig.',
  best: 'Dir macht am Buffet niemand etwas vor.', good: 'Gar nicht schlecht, ein paar Mythen sind hartnäckig.', low: 'Macht nichts. Jetzt weißt du mehr als die meisten am Tisch.',
  again: 'Noch einmal',
  open: 'Beantworte alle Fragen, dann erscheint hier dein Ergebnis.',
};
const en: typeof de = {
  private: 'Runs only in your browser. Your answers are neither stored nor sent.',
  fact: 'True', myth: 'Myth',
  right: 'Correct!', wrong: 'Not quite.',
  factAnswer: 'This is true.', mythAnswer: 'This is a myth.',
  score: '{n} of {all} correct.',
  best: 'Nobody can fool you at the buffet.', good: 'Not bad at all, some myths are stubborn.', low: 'No worries. Now you know more than most people at the table.',
  again: 'Try again',
  open: 'Answer all questions and your result will appear here.',
};
export const quizTexts: Record<Lang, typeof de> = { de, en };
