import type { Lang } from '.';

const de = {
  private: 'Läuft nur in deinem Browser. Deine Antworten werden weder gespeichert noch gesendet.',
  fact: 'Stimmt', myth: 'Mythos',
  right: 'Richtig!', wrong: 'Leider nein.',
  factAnswer: 'Das stimmt.', mythAnswer: 'Das ist ein Mythos.',
  score: '{n} von {all} richtig.',
  best: 'Dir macht niemand etwas vor.', good: 'Gar nicht schlecht, ein paar Mythen sind hartnäckig.', low: 'Macht nichts. Jetzt weißt du es besser.',
  again: 'Noch einmal',
  open: 'Beantworte alle Fragen, dann erscheint hier dein Ergebnis.',
};
const en: typeof de = {
  private: 'Runs only in your browser. Your answers are neither stored nor sent.',
  fact: 'True', myth: 'Myth',
  right: 'Correct!', wrong: 'Not quite.',
  factAnswer: 'This is true.', mythAnswer: 'This is a myth.',
  score: '{n} of {all} correct.',
  best: 'Nobody can fool you.', good: 'Not bad at all, some myths are stubborn.', low: 'No worries. Now you know better.',
  again: 'Try again',
  open: 'Answer all questions and your result will appear here.',
};
const es: typeof de = {
  private: 'Funciona solo en tu navegador. Tus respuestas no se guardan ni se envían.',
  fact: 'Verdad', myth: 'Mito',
  right: '¡Correcto!', wrong: 'No es así.',
  factAnswer: 'Es verdad.', mythAnswer: 'Es un mito.',
  score: '{n} de {all} correctas.',
  best: 'A ti nadie te engaña.', good: 'Nada mal, algunos mitos son muy tercos.', low: 'No pasa nada. Ahora ya lo sabes.',
  again: 'Otra vez',
  open: 'Responde a todas las preguntas y aquí aparecerá tu resultado.',
};
export const quizTexts: Record<Lang, typeof de> = { de, en, es };

const coinDe = {
  title: 'Münzwurf ab 110: Wie weit kommst du?',
  intro: 'Du feierst deinen 110. Geburtstag. Ab jetzt entscheidet jedes Jahr eine Münze.',
  flip: 'Noch ein Jahr wagen', again: 'Noch einmal ab 110',
  alive: 'Geschafft! Du wirst {age}.',
  record: 'Unglaublich, du wirst {age} und hast den Rekord von 122 Jahren erreicht!',
  over: 'Zahl. Deine Reise endet mit {age} Jahren. Der Rekord liegt bei 122.',
  best: 'Dein bestes Ergebnis auf dieser Seite: {age} Jahre.',
  plain: 'Zwölfmal hintereinander Kopf: So viel Glück bräuchte es, um von 110 auf 122 zu kommen. Die Chance liegt bei 1 zu 4.096.',
};
const coinEn: typeof coinDe = {
  title: 'Coin flip from 110: how far will you get?',
  intro: 'You are celebrating your 110th birthday. From now on, a coin decides every year.',
  flip: 'Try for one more year', again: 'Start again at 110',
  alive: 'Made it! You turn {age}.',
  record: 'Incredible, you turn {age} and have reached the record of 122 years!',
  over: 'Tails. Your journey ends at {age}. The record is 122.',
  best: 'Your best result on this page: {age} years.',
  plain: 'Twelve heads in a row: that is how much luck it would take to get from 110 to 122. The chance is 1 in 4,096.',
};
const coinEs: typeof coinDe = {
  title: 'Cara o cruz desde los 110: ¿hasta dónde llegas?',
  intro: 'Celebras tu 110.º cumpleaños. A partir de ahora, cada año lo decide una moneda.',
  flip: 'Probar un año más', again: 'Otra vez desde los 110',
  alive: '¡Conseguido! Cumples {age}.',
  record: '¡Increíble! Cumples {age} y has alcanzado el récord de 122 años.',
  over: 'Cruz. Tu viaje termina a los {age} años. El récord está en 122.',
  best: 'Tu mejor resultado en esta página: {age} años.',
  plain: 'Doce caras seguidas: esa suerte haría falta para llegar de los 110 a los 122. La probabilidad es de 1 entre 4.096.',
};
export const coinTexts: Record<Lang, typeof coinDe> = { de: coinDe, en: coinEn, es: coinEs };
