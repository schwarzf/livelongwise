// Texte der beiden Übungsseiten und der Beispiele und Fragen auf der Seite des IQ-Tests.
import type { Lang } from '.';

export type Kind = 'numbers' | 'patterns';
export const practicePaths: Record<Kind, Record<Lang, string>> = {
  numbers: { de: 'de/zahlenreihen-ueben/', en: 'en/number-series-practice/', es: 'es/series-numericas/' },
  patterns: { de: 'de/iq-muster-ueben/', en: 'en/matrix-reasoning-practice/', es: 'es/matrices-logicas/' },
};

interface Page {
  title: string; seoTitle: string; description: string; lead: string;
  stepsTitle: string; steps: string[]; note: string;
  /** Erklärung je Aufgabe, in der Reihenfolge von iq/practice.mjs. */
  why: string[];
  rulesTitle: string; rulesHead: string[]; rules: string[][];
}
interface Texts {
  levels: Record<'easy' | 'medium' | 'hard', string>;
  task: string; show: string; solution: string; first: string; firstLink: string; origin: string;
  after: string; afterText: string; toTest: string; other: Record<Kind, string>;
  numbers: Page; patterns: Page;
  /** Bausteine der Testseite. */
  test: {
    examples: string; examplesText: string; areas: [string, string, string, string]; logic: { text: string; answer: string; why: string };
    turnWhy: string; more: string; faq: string;
    /** Beispiel einer Auswertung. `read` erklärt Zahl, Bereiche und Lösungen, `{n}` sind richtige Antworten. */
    report: { title: string; text: string; readTitle: string; read: [string, string][]; table: string; head: string[]; than: string; note: string };
    scale: { q: string; a: string; chart: string; under: string; over: string; to: string; after: string };
    questions: { q: string; a: { text: string; source?: string; link?: string }[] }[];
  };
}

const de: Texts = {
  levels: { easy: 'Leicht', medium: 'Mittel', hard: 'Knifflig' },
  task: 'Aufgabe {n}', show: 'Lösung ansehen', solution: 'Lösung:',
  first: 'Du willst auch den IQ-Test machen? Dann fang damit an. Üben hebt die Punktzahl, danach sagt sie weniger aus.', firstLink: 'Zum IQ-Test',
  origin: 'Eine KI hat die Aufgaben entwickelt. Ein Programm rechnet jede Lösung nach. Im IQ-Test kommen andere Aufgaben dran.',
  after: 'Bereit für den Test?', afterText: '24 Aufgaben aus vier Bereichen in 10 Minuten. Das Ergebnis siehst du sofort, gespeichert wird nichts.', toTest: 'IQ-Test starten',
  other: { numbers: 'Weiter üben: 12 Zahlenreihen', patterns: 'Weiter üben: 8 Muster' },
  numbers: {
    title: 'Zahlenreihen üben', seoTitle: 'Zahlenreihen üben: 12 Aufgaben mit Lösungsweg',
    description: 'Zwölf Zahlenreihen von leicht bis knifflig, jede mit erklärtem Lösungsweg. Dazu sechs typische Regeln zum Merken. Kostenlos und ohne Anmeldung.',
    lead: 'Zwölf Reihen von leicht bis knifflig. Zu jeder kannst du dir den Lösungsweg ansehen.',
    stepsTitle: 'So knackst du eine Zahlenreihe',
    steps: [
      'Schreib die Abstände zwischen den Zahlen auf. Sind alle gleich, bist du fertig.',
      'Werden die Abstände größer? Dann such die Regel in den Abständen.',
      'Wachsen die Zahlen sehr schnell? Probier es mit Malnehmen.',
      'Geht es ständig rauf und runter? Schau dir nur jede zweite Zahl an.',
      'Prüf deine Regel an allen Zahlen, nicht nur an den ersten drei.',
    ],
    note: 'Streng genommen passt zu jeder Reihe mehr als eine Regel. Gesucht ist immer die einfachste.',
    why: [
      'Es kommen immer 6 dazu.',
      'Es gehen immer 7 weg.',
      'Jede Zahl ist halb so groß wie die davor.',
      'Jede Zahl ist viermal so groß wie die davor.',
      'Der Abstand wächst jedes Mal um 2. Nach 8 kommt also 10.',
      'Das sind die Quadratzahlen: 1 × 1, 2 × 2, 3 × 3 und so weiter. Gesucht ist 6 × 6. Du kommst auch über die Abstände ans Ziel, denn sie wachsen jedes Mal um 2.',
      'Zwei Schritte wechseln sich ab: 4 dazu, 2 weg. Jetzt sind wieder 4 dazu an der Reihe.',
      'Erst verdoppeln, dann 1 abziehen, immer im Wechsel. Nach der 9 wird wieder verdoppelt.',
      'Der Abstand verdoppelt sich jedes Mal. Anders gesagt: Nimm die Zahl mal 2 und zähl 1 dazu. 47 × 2 + 1 ist 95.',
      'Erst mal 2, dann mal 3, mal 4, mal 5. Als Nächstes kommt mal 6.',
      'Hier stecken zwei Reihen ineinander. Die erste verdoppelt sich, die zweite sinkt um 5. Als Nächstes ist die erste dran.',
      'Jede Zahl ist das Produkt der beiden davor: 2 × 3 = 6, 3 × 6 = 18 und 6 × 18 = 108.',
    ],
    rulesTitle: 'Sechs typische Regeln', rulesHead: ['Regel', 'Beispiel', 'Daran erkennst du sie'],
    rules: [
      ['Gleicher Abstand', '4, 9, 14, 19', 'Die Reihe steigt oder fällt gleichmäßig.'],
      ['Malnehmen oder teilen', '3, 6, 12, 24', 'Die Zahlen werden immer schneller größer oder kleiner.'],
      ['Wachsender Abstand', '1, 2, 5, 10, 17', 'Die Abstände bilden selbst eine Reihe.'],
      ['Zwei Schritte im Wechsel', '5, 8, 7, 10, 9', 'Es geht im Takt rauf und runter.'],
      ['Aus den beiden davor', '1, 1, 2, 3, 5', 'Zwei Nachbarn ergeben zusammen die nächste Zahl.'],
      ['Zwei Reihen ineinander', '1, 9, 2, 8, 3, 7', 'Jede zweite Zahl passt zusammen.'],
    ],
  },
  patterns: {
    title: 'IQ-Test-Muster üben', seoTitle: 'IQ-Test-Muster üben: 8 Matrizen mit Lösungsweg',
    description: 'Acht Matrizen-Aufgaben von leicht bis knifflig, jede mit erklärtem Lösungsweg. So findest du die Regel hinter Formen, Punkten und Linien.',
    lead: 'Acht Matrizen von leicht bis knifflig. Welches Bild gehört unten rechts hin?',
    stepsTitle: 'So findest du die Regel',
    steps: [
      'Geh Zeile für Zeile vor. Was bleibt gleich, was ändert sich?',
      'Prüf eine Eigenschaft nach der anderen: Form, Anzahl, Füllung, Richtung.',
      'Mach mit den Spalten die Gegenprobe.',
      'Bei Punkten und Linien frag dich: Ergeben die ersten beiden Bilder zusammen das dritte?',
      'Streich Antworten, sobald eine Eigenschaft nicht passt. Oft bleibt schnell nur eine übrig.',
    ],
    note: 'Schwere Matrizen haben meist keine schwierigere Regel, sondern mehrere einfache auf einmal.',
    why: [
      'Jede Spalte behält ihre Form, und von oben nach unten kommt eine dazu. Unten rechts gehören drei Dreiecke ohne Füllung hin.',
      'Jede Zeile behält ihre Form. Die Füllung wechselt von links nach rechts: erst leer, dann blau, dann in der Farbe des Rands. In der letzten Zeile ist das ein voll gefülltes Dreieck.',
      'In jeder Zeile macht der Pfeil von Bild zu Bild eine Vierteldrehung nach links. In der letzten zeigt er nach rechts, dann nach oben und zum Schluss nach links.',
      'Zieh die Punkte im zweiten Bild von denen im ersten ab: 5 minus 2 ist 3, und 7 minus 3 ist 4. Unten bleiben 6 minus 1, also 5 Punkte.',
      'In jeder Zeile und Spalte kommen jede Form und jede Anzahl genau einmal vor. In der letzten Zeile fehlen das Quadrat und die Eins, also ein einzelnes Quadrat.',
      'Leg die ersten beiden Bilder übereinander, dann bekommst du das dritte. Linien, die in beiden vorkommen, bleiben stehen. Das siehst du in der zweiten Zeile.',
      'Im dritten Bild stehen nur die Linien, die in beiden Bildern davor vorkommen. Unten sind das die senkrechte und die schräge von links oben nach rechts unten.',
      'Hier gelten drei Regeln zugleich. Von oben nach unten kommt in jeder Zeile eine Form dazu. Form und Füllung kommen in jeder Zeile und Spalte genau einmal vor. Unten fehlen der Kreis und das Blau, also drei blaue Kreise.',
    ],
    rulesTitle: 'Diese Regeln stecken dahinter', rulesHead: ['Regel', 'Was passiert', 'Aufgabe'],
    rules: [
      ['Eine Eigenschaft ändert sich', 'Es kommt etwas dazu, oder die Füllung wechselt.', '1 und 2'],
      ['Drehung', 'Ein Bild dreht sich immer gleich weit.', '3'],
      ['Rechnen', 'Punkte werden zusammengezählt oder abgezogen.', '4'],
      ['Jedes genau einmal', 'Jede Form steht einmal je Zeile und Spalte.', '5 und 8'],
      ['Übereinanderlegen', 'Zwei Bilder ergeben zusammen das dritte.', '6 und 7'],
    ],
  },
  test: {
    report: {
      title: 'So sieht deine Auswertung aus',
      text: 'Ein erfundenes Beispiel mit {n} richtigen Antworten. Deine eigene Auswertung erscheint direkt nach dem Test. Du brauchst dafür weder E-Mail-Adresse noch Geld.',
      readTitle: 'So liest du deine Auswertung',
      read: [
        ['Die Zahl', '13 richtige Antworten ergeben 100. Schon zwei mehr oder weniger verschieben die Zahl um etwa 7 Punkte. Nimm sie also nicht zu genau.'],
        ['Stärken und Schwächen', 'Du siehst, was dir leichtfiel. Jeder Bereich hat nur sechs Aufgaben, deshalb ist das ein Hinweis und kein Urteil.'],
        ['Die Lösungen', 'Zu jeder falschen oder offenen Aufgabe bekommst du die richtige Antwort und eine kurze Erklärung.'],
      ],
      table: 'Was die Zahl in einem geeichten Test bedeuten würde', head: ['Richtig', 'IQ', 'Höher als'], than: '{n} % der Leute',
      note: 'Unser Test ist nicht geeicht. Deine Zahl kann deshalb deutlich danebenliegen.',
    },
    examples: 'So sehen die Aufgaben aus', examplesText: 'Vier Beispiele, eines aus jedem Bereich. Im Test kommen andere dran.',
    areas: ['Muster: Welches Bild gehört in das leere Feld?', 'Zahlen: Welche Zahl kommt als Nächstes?', 'Sprache und Logik', 'Räumliches Denken: Welche Figur ist die gedrehte Vorlage?'],
    logic: { text: 'Alle Rosen sind Blumen. Einige Blumen welken schnell. Folgt daraus sicher, dass einige Rosen schnell welken?', answer: 'Nein', why: 'Vielleicht welken nur die Tulpen schnell. Beide Sätze wären dann wahr, und trotzdem hielte jede Rose lange.' },
    turnWhy: 'Diese Figur ist die Vorlage nach einer Vierteldrehung nach rechts. Zwei andere sind Spiegelbilder, und bei einer sitzt ein Quadrat an der falschen Stelle.',
    more: 'Mehr davon, mit Lösungsweg:', faq: 'Häufige Fragen',
    scale: {
      q: 'Welcher IQ ist normal, und ab wann ist er hoch?',
      a: 'Professionelle Tests werden so geeicht, dass der Durchschnitt bei 100 liegt. Rund zwei Drittel aller Menschen landen dann zwischen 85 und 115. Über 130 kommen nur etwa 2 von 100.',
      chart: 'So viele von 100 Menschen liegen rechnerisch in diesem Bereich', under: 'Unter {n}', over: '{n} und mehr', to: '{a} bis {b}',
      after: 'Ein paar Punkte Unterschied bedeuten wenig, denn auch gute Tests schwanken.',
    },
    questions: [
      { q: 'Wie genau ist ein kostenloser IQ-Test im Internet?', a: [{ text: 'Das hängt davon ab, ob ihn vorher viele Menschen gemacht haben, mit denen er dich vergleicht. Bei unserem gibt es diese Daten nicht. Nimm die Zahl deshalb als Spiel und schau lieber, welche Aufgaben dir leichtfallen.' }] },
      { q: 'Kann man für einen IQ-Test üben?', a: [
        { text: 'Ja, die Punktzahl steigt dadurch. Eine Auswertung von 50 Studien fand beim Wiederholen einen kleinen Gewinn, umgerechnet rund 4 IQ-Punkte. Mit Anleitung oder mit denselben Aufgaben war er größer', source: 'hausknecht-2007' },
        { text: 'Klüger bist du dadurch vermutlich nicht, du kennst nur die Aufgaben besser.' },
      ] },
      { q: 'Kann man seinen IQ dauerhaft steigern?', a: [
        { text: 'Am ehesten durch Bildung. Jedes zusätzliche Bildungsjahr brachte im Schnitt etwa 1 bis 5 IQ-Punkte. Ausgelost wurde dabei nicht, die Forschenden haben Ursache und Zufall über Umwege getrennt', source: 'ritchie-2018' },
        { text: 'Computertraining fürs Arbeitsgedächtnis machte dagegen vor allem bei ähnlichen Aufgaben besser. Beim Denken insgesamt zeigte sich kein überzeugender Gewinn', source: 'melby-lervag-2016' },
        { text: 'Gehirnjogging: Das bringt es wirklich', link: 'de/gehirnjogging/' },
      ] },
      { q: 'Wo gibt es einen richtigen IQ-Test?', a: [{ text: 'In psychologischen Praxen und Beratungsstellen. Dort begleitet dich eine Fachperson und erklärt dir das Ergebnis. Das lohnt sich vor allem, wenn etwas davon abhängt, zum Beispiel die Förderung eines Kindes.' }] },
    ],
  },
};
const en: Texts = {
  levels: { easy: 'Easy', medium: 'Medium', hard: 'Tricky' },
  task: 'Task {n}', show: 'Show the solution', solution: 'Solution:',
  first: 'Do you want to take the IQ test as well? Then start there. Practice raises your score, and it says less afterwards.', firstLink: 'Go to the IQ test',
  origin: 'An AI developed the tasks. A program recalculates every solution. The IQ test uses different tasks.',
  after: 'Ready for the test?', afterText: '24 tasks from four areas in 10 minutes. You see the result right away, and nothing is stored.', toTest: 'Start the IQ test',
  other: { numbers: 'Keep practising: 12 number series', patterns: 'Keep practising: 8 patterns' },
  numbers: {
    title: 'Number series practice', seoTitle: 'Number series practice: 12 tasks, solved step by step',
    description: 'Twelve number series from easy to tricky, each with a worked solution. Plus six typical rules to remember. Free and without signing up.',
    lead: 'Twelve series from easy to tricky. You can look up how to solve each one.',
    stepsTitle: 'How to crack a number series',
    steps: [
      'Write down the gaps between the numbers. If they are all the same, you are done.',
      'Are the gaps growing? Then look for the rule in the gaps.',
      'Are the numbers growing very fast? Try multiplying.',
      'Does it keep going up and down? Look at every second number only.',
      'Check your rule against all the numbers, not just the first three.',
    ],
    note: 'Strictly speaking, more than one rule fits every series. You are always looking for the simplest one.',
    why: [
      '6 is added each time.',
      '7 is taken away each time.',
      'Each number is half the one before.',
      'Each number is four times the one before.',
      'The gap grows by 2 each time. So 8 is followed by 10.',
      'These are the square numbers: 1 × 1, 2 × 2, 3 × 3 and so on. You are looking for 6 × 6. The gaps get you there too, because they grow by 2 each time.',
      'Two steps take turns: add 4, take away 2. Now it is time to add 4 again.',
      'First double, then take away 1, always in turn. After the 9 it is time to double again.',
      'The gap doubles each time. In other words: double the number and add 1. 47 × 2 + 1 is 95.',
      'First times 2, then times 3, times 4, times 5. Next comes times 6.',
      'Two series are woven together here. The first one doubles, the second falls by 5. The first one is next.',
      'Each number is the product of the two before it: 2 × 3 = 6, 3 × 6 = 18 and 6 × 18 = 108.',
    ],
    rulesTitle: 'Six typical rules', rulesHead: ['Rule', 'Example', 'How to spot it'],
    rules: [
      ['Same gap', '4, 9, 14, 19', 'The series rises or falls evenly.'],
      ['Multiply or divide', '3, 6, 12, 24', 'The numbers grow or shrink faster and faster.'],
      ['Growing gap', '1, 2, 5, 10, 17', 'The gaps form a series of their own.'],
      ['Two steps in turn', '5, 8, 7, 10, 9', 'It goes up and down in a steady beat.'],
      ['From the two before', '1, 1, 2, 3, 5', 'Two neighbours add up to the next number.'],
      ['Two series in one', '1, 9, 2, 8, 3, 7', 'Every second number belongs together.'],
    ],
  },
  patterns: {
    title: 'Matrix reasoning practice', seoTitle: 'Matrix reasoning practice: 8 puzzles with solutions',
    description: 'Eight matrix puzzles from easy to tricky, each with a worked solution. Learn how to find the rule behind shapes, dots and lines.',
    lead: 'Eight matrices from easy to tricky. Which picture belongs at the bottom right?',
    stepsTitle: 'How to find the rule',
    steps: [
      'Go row by row. What stays the same, and what changes?',
      'Check one feature after another: shape, number, fill, direction.',
      'Use the columns to double-check.',
      'With dots and lines, ask yourself: do the first two pictures make the third?',
      'Cross out answers as soon as one feature does not fit. Often only one is left.',
    ],
    note: 'Hard matrices rarely have a harder rule. They usually have several simple ones at once.',
    why: [
      'Each column keeps its shape, and one more is added from top to bottom. So three triangles without a fill belong at the bottom right.',
      'Each row keeps its shape. The fill changes from left to right: first empty, then blue, then the colour of the outline. In the last row that is a fully filled triangle.',
      'In each row the arrow makes a quarter turn to the left from picture to picture. In the last row it points right, then up and finally left.',
      'Take the dots in the second picture away from those in the first: 5 minus 2 is 3, and 7 minus 3 is 4. At the bottom that leaves 6 minus 1, so 5 dots.',
      'Each shape and each number appears exactly once in every row and column. The last row is missing the square and the number one, so a single square.',
      'Lay the first two pictures on top of each other and you get the third. Lines that appear in both stay. You can see that in the second row.',
      'The third picture shows only the lines that appear in both pictures before it. At the bottom these are the vertical one and the diagonal from top left to bottom right.',
      'Three rules apply at once here. From top to bottom, each row has one more shape. Shape and fill each appear exactly once in every row and column. The bottom row is missing the circle and the blue, so three blue circles.',
    ],
    rulesTitle: 'The rules behind the tasks', rulesHead: ['Rule', 'What happens', 'Task'],
    rules: [
      ['One feature changes', 'Something is added, or the fill changes.', '1 and 2'],
      ['Rotation', 'A picture always turns by the same amount.', '3'],
      ['Arithmetic', 'Dots are added or taken away.', '4'],
      ['Each exactly once', 'Every shape appears once per row and column.', '5 and 8'],
      ['Overlay', 'Two pictures combine to make the third.', '6 and 7'],
    ],
  },
  test: {
    report: {
      title: 'What your results look like',
      text: 'A made-up example with {n} correct answers. Your own results appear right after the test. You need neither an email address nor money to see them.',
      readTitle: 'How to read your results',
      read: [
        ['The number', '13 correct answers give 100. Just two more or fewer shift the number by about 7 points. So do not take it too literally.'],
        ['Strengths and weaknesses', 'You see what came easily to you. Each area has only six tasks, so this is a hint and not a verdict.'],
        ['The solutions', 'For every wrong or open task you get the correct answer and a short explanation.'],
      ],
      table: 'What the number would mean in a calibrated test', head: ['Correct', 'IQ', 'Higher than'], than: '{n}% of people',
      note: 'Our test is not calibrated. Your number can therefore be well off.',
    },
    examples: 'What the tasks look like', examplesText: 'Four examples, one from each area. The test uses different ones.',
    areas: ['Patterns: Which picture belongs in the empty square?', 'Numbers: Which number comes next?', 'Language and logic', 'Spatial thinking: Which figure is the original, rotated?'],
    logic: { text: 'All roses are flowers. Some flowers wilt quickly. Does it follow for certain that some roses wilt quickly?', answer: 'No', why: 'Perhaps only the tulips wilt quickly. Both sentences would then be true, and still every rose would last a long time.' },
    turnWhy: 'This figure is the original after a quarter turn to the right. Two others are mirror images, and one has a square in the wrong place.',
    more: 'More of these, with worked solutions:', faq: 'Common questions',
    scale: {
      q: 'What is a normal IQ, and when is it high?',
      a: 'Professional tests are calibrated so that the average is 100. About two thirds of all people then score between 85 and 115. Only about 2 in 100 score above 130.',
      chart: 'How many out of 100 people fall into each range by calculation', under: 'Below {n}', over: '{n} and above', to: '{a} to {b}',
      after: 'A few points more or less mean little, because even good tests vary.',
    },
    questions: [
      { q: 'How accurate is a free IQ test on the internet?', a: [{ text: 'That depends on whether many people have taken it before you, so that it can compare you with them. Ours has no such data. So treat the number as a game and look at which tasks come easily to you.' }] },
      { q: 'Can you practise for an IQ test?', a: [
        { text: 'Yes, and your score goes up. An analysis of 50 studies found a small gain on repeated tests, which converts to about 4 IQ points. It was larger with coaching or with the same tasks', source: 'hausknecht-2007' },
        { text: 'That probably does not make you smarter. You just know the tasks better.' },
      ] },
      { q: 'Can you raise your IQ for good?', a: [
        { text: 'Education is the best bet. Each extra year of it brought about 1 to 5 IQ points on average. Nobody was assigned by lot in these studies, so the researchers had to separate cause and chance indirectly', source: 'ritchie-2018' },
        { text: 'Computer training for working memory mostly helped with similar tasks. It showed no convincing gain in thinking overall', source: 'melby-lervag-2016' },
        { text: 'Brain training: what it really does', link: 'en/brain-training/' },
      ] },
      { q: 'Where can you take a real IQ test?', a: [{ text: 'With a psychologist or at a counselling centre. A professional guides you through it and explains the result. This is worth it above all when something depends on it, such as extra support for a child.' }] },
    ],
  },
};
const es: Texts = {
  levels: { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' },
  task: 'Ejercicio {n}', show: 'Ver la solución', solution: 'Solución:',
  first: '¿También quieres hacer el test de CI? Entonces empieza por ahí. Practicar sube la puntuación, y después dice menos.', firstLink: 'Ir al test de CI',
  origin: 'Una IA ha creado los ejercicios. Un programa vuelve a calcular cada solución. En el test de CI salen otros ejercicios.',
  after: '¿Listo para el test?', afterText: '24 ejercicios de cuatro áreas en 10 minutos. Ves el resultado enseguida y no se guarda nada.', toTest: 'Empezar el test de CI',
  other: { numbers: 'Sigue practicando: 12 series numéricas', patterns: 'Sigue practicando: 8 matrices' },
  numbers: {
    title: 'Series numéricas', seoTitle: 'Series numéricas: 12 ejercicios resueltos paso a paso',
    description: 'Doce series numéricas, de fáciles a difíciles, con la solución explicada. Además, seis reglas típicas para recordar. Gratis y sin registro.',
    lead: 'Doce series, de fáciles a difíciles. En cada una puedes ver cómo se resuelve.',
    stepsTitle: 'Cómo resolver una serie numérica',
    steps: [
      'Apunta las diferencias entre los números. Si todas son iguales, ya la tienes.',
      '¿Las diferencias crecen? Entonces busca la regla en ellas.',
      '¿Los números crecen muy rápido? Prueba a multiplicar.',
      '¿Sube y baja todo el tiempo? Mira solo uno de cada dos números.',
      'Comprueba tu regla con todos los números, no solo con los tres primeros.',
    ],
    note: 'En rigor, a cada serie le vale más de una regla. Se busca siempre la más sencilla.',
    why: [
      'Siempre se suman 6.',
      'Siempre se restan 7.',
      'Cada número es la mitad del anterior.',
      'Cada número es cuatro veces el anterior.',
      'La diferencia crece 2 cada vez. Después de 8 viene 10.',
      'Son los números cuadrados: 1 × 1, 2 × 2, 3 × 3, etcétera. Se busca 6 × 6. También llegas por las diferencias, porque crecen 2 cada vez.',
      'Se alternan dos pasos: sumar 4 y restar 2. Ahora toca otra vez sumar 4.',
      'Primero se duplica y luego se resta 1, siempre por turnos. Después del 9 toca duplicar.',
      'La diferencia se duplica cada vez. Dicho de otro modo: multiplica el número por 2 y suma 1. 47 × 2 + 1 son 95.',
      'Primero por 2, luego por 3, por 4 y por 5. Ahora toca por 6.',
      'Aquí hay dos series mezcladas. La primera se duplica y la segunda baja 5. Ahora le toca a la primera.',
      'Cada número es el producto de los dos anteriores: 2 × 3 = 6, 3 × 6 = 18 y 6 × 18 = 108.',
    ],
    rulesTitle: 'Seis reglas típicas', rulesHead: ['Regla', 'Ejemplo', 'Cómo se reconoce'],
    rules: [
      ['Misma diferencia', '4, 9, 14, 19', 'La serie sube o baja de forma regular.'],
      ['Multiplicar o dividir', '3, 6, 12, 24', 'Los números crecen o bajan cada vez más rápido.'],
      ['Diferencia creciente', '1, 2, 5, 10, 17', 'Las diferencias forman su propia serie.'],
      ['Dos pasos por turnos', '5, 8, 7, 10, 9', 'Sube y baja con un ritmo fijo.'],
      ['Con los dos anteriores', '1, 1, 2, 3, 5', 'Dos números vecinos suman el siguiente.'],
      ['Dos series en una', '1, 9, 2, 8, 3, 7', 'Encajan los números de dos en dos.'],
    ],
  },
  patterns: {
    title: 'Matrices lógicas', seoTitle: 'Matrices lógicas: 8 ejercicios resueltos para practicar',
    description: 'Ocho matrices lógicas, de fáciles a difíciles, con la solución explicada. Aprende a encontrar la regla en formas, puntos y líneas.',
    lead: 'Ocho matrices, de fáciles a difíciles. ¿Qué imagen va abajo a la derecha?',
    stepsTitle: 'Cómo encontrar la regla',
    steps: [
      'Ve fila por fila. ¿Qué se mantiene y qué cambia?',
      'Comprueba una propiedad tras otra: forma, número, relleno y dirección.',
      'Usa las columnas para confirmarlo.',
      'Con puntos y líneas, pregúntate: ¿las dos primeras imágenes forman la tercera?',
      'Descarta respuestas en cuanto falle una propiedad. A menudo solo queda una.',
    ],
    note: 'Las matrices difíciles no suelen tener una regla más complicada, sino varias sencillas a la vez.',
    why: [
      'Cada columna mantiene su forma, y de arriba abajo se añade una más. Abajo a la derecha van tres triángulos sin relleno.',
      'Cada fila mantiene su forma. El relleno cambia de izquierda a derecha: primero vacío, luego azul y después del color del borde. En la última fila es un triángulo relleno por completo.',
      'En cada fila, la flecha gira un cuarto de vuelta a la izquierda de una imagen a otra. En la última apunta a la derecha, luego arriba y al final a la izquierda.',
      'Resta los puntos de la segunda imagen a los de la primera: 5 menos 2 son 3, y 7 menos 3 son 4. Abajo quedan 6 menos 1, es decir, 5 puntos.',
      'Cada forma y cada número aparecen exactamente una vez por fila y por columna. En la última fila faltan el cuadrado y el uno, así que va un solo cuadrado.',
      'Pon las dos primeras imágenes una encima de la otra y obtienes la tercera. Las líneas que están en ambas se mantienen. Lo ves en la segunda fila.',
      'En la tercera imagen solo están las líneas que aparecen en las dos anteriores. Abajo son la vertical y la diagonal de arriba a la izquierda a abajo a la derecha.',
      'Aquí se cumplen tres reglas a la vez. De arriba abajo, cada fila tiene una forma más. Cada forma y cada relleno aparecen exactamente una vez por fila y por columna. Abajo faltan el círculo y el azul, así que van tres círculos azules.',
    ],
    rulesTitle: 'Las reglas de estos ejercicios', rulesHead: ['Regla', 'Qué ocurre', 'Ejercicio'],
    rules: [
      ['Cambia una propiedad', 'Se añade algo o cambia el relleno.', '1 y 2'],
      ['Giro', 'Una imagen gira siempre lo mismo.', '3'],
      ['Cálculo', 'Los puntos se suman o se restan.', '4'],
      ['Cada uno una sola vez', 'Cada forma sale una vez por fila y columna.', '5 y 8'],
      ['Superponer', 'Dos imágenes juntas forman la tercera.', '6 y 7'],
    ],
  },
  test: {
    report: {
      title: 'Así son tus resultados',
      text: 'Un ejemplo inventado con {n} respuestas correctas. Tus resultados aparecen justo después del test. No necesitas dar tu correo ni pagar nada.',
      readTitle: 'Cómo leer tus resultados',
      read: [
        ['El número', '13 respuestas correctas dan 100. Solo dos más o menos cambian el número en unos 7 puntos. No te lo tomes al pie de la letra.'],
        ['Puntos fuertes y débiles', 'Ves qué te resultó fácil. Cada área tiene solo seis ejercicios, así que es una pista y no un veredicto.'],
        ['Las soluciones', 'De cada ejercicio incorrecto o sin responder recibes la respuesta correcta y una breve explicación.'],
      ],
      table: 'Qué significaría el número en un test calibrado', head: ['Aciertos', 'CI', 'Más alto que'], than: '{n} % de la gente',
      note: 'Nuestro test no está calibrado. Por eso tu número puede desviarse bastante.',
    },
    examples: 'Así son los ejercicios', examplesText: 'Cuatro ejemplos, uno de cada área. En el test salen otros.',
    areas: ['Patrones: ¿Qué imagen va en la casilla vacía?', 'Números: ¿Qué número sigue?', 'Lenguaje y lógica', 'Pensamiento espacial: ¿Qué figura es la original girada?'],
    logic: { text: 'Todas las rosas son flores. Algunas flores se marchitan rápido. ¿Se deduce con seguridad que algunas rosas se marchitan rápido?', answer: 'No', why: 'Quizá solo los tulipanes se marchitan rápido. Las dos frases serían ciertas y, aun así, todas las rosas durarían mucho.' },
    turnWhy: 'Esta figura es la original tras un cuarto de vuelta a la derecha. Otras dos son imágenes en espejo, y una tiene un cuadrado en el sitio equivocado.',
    more: 'Más ejercicios con la solución explicada:', faq: 'Preguntas frecuentes',
    scale: {
      q: '¿Qué CI es normal y a partir de cuándo es alto?',
      a: 'Los tests profesionales se calibran para que la media sea 100. Unos dos tercios de las personas quedan entonces entre 85 y 115. Por encima de 130 solo están unas 2 de cada 100.',
      chart: 'Cuántas de cada 100 personas están en cada intervalo, según el cálculo', under: 'Menos de {n}', over: '{n} o más', to: 'De {a} a {b}',
      after: 'Unos puntos más o menos significan poco, porque también los buenos tests varían.',
    },
    questions: [
      { q: '¿Qué precisión tiene un test de CI gratis en internet?', a: [{ text: 'Depende de si antes lo han hecho muchas personas con las que compararte. En el nuestro no existen esos datos. Tómate el número como un juego y fíjate en qué ejercicios te resultan fáciles.' }] },
      { q: '¿Se puede practicar para un test de CI?', a: [
        { text: 'Sí, y la puntuación sube. Un análisis de 50 estudios encontró una pequeña mejora al repetir los tests, que equivale a unos 4 puntos de CI. Era mayor con orientación previa o con los mismos ejercicios', source: 'hausknecht-2007' },
        { text: 'Seguramente eso no te hace más inteligente. Solo conoces mejor los ejercicios.' },
      ] },
      { q: '¿Se puede subir el CI de forma duradera?', a: [
        { text: 'Lo más prometedor es la educación. Cada año adicional aportó de media entre 1 y 5 puntos de CI. Nadie fue asignado por sorteo, así que los investigadores tuvieron que separar causa y azar de forma indirecta', source: 'ritchie-2018' },
        { text: 'El entrenamiento de la memoria de trabajo con ordenador ayudó sobre todo en ejercicios parecidos. No mostró una mejora convincente del pensamiento en general', source: 'melby-lervag-2016' },
        { text: 'Gimnasia mental: qué aporta de verdad', link: 'es/gimnasia-mental/' },
      ] },
      { q: '¿Dónde se hace un test de CI de verdad?', a: [{ text: 'En consultas de psicología y centros de orientación. Un profesional te acompaña y te explica el resultado. Merece la pena sobre todo si algo depende de ello, como el apoyo escolar de un niño.' }] },
    ],
  },
};
export const practice: Record<Lang, Texts> = { de, en, es };
