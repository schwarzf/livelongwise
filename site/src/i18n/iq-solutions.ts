// Erklärungen zu den 24 Aufgaben des IQ-Tests, je Bereich in der Reihenfolge von iq/quiz.mjs.
import type { Lang } from '.';

type Solutions = Record<'patterns' | 'numbers' | 'logic' | 'space', string[]>;

export const solutions: Record<Lang, Solutions> = {
  de: {
    patterns: [
      'In jeder Zeile bleibt die Form gleich, und von links nach rechts kommt jeweils eine dazu. Unten rechts gehören deshalb drei gefüllte Dreiecke hin.',
      'Jede Form steht in jeder Zeile und jeder Spalte genau einmal, unten rechts fehlt das Quadrat. Die Füllung ist innerhalb einer Zeile gleich, in der letzten also dunkel.',
      'Der Pfeil dreht sich von Feld zu Feld um 45 Grad nach rechts. Der letzte Pfeil zeigt deshalb nach links.',
      'In jeder Zeile und Spalte kommen jede Form und jede Füllung genau einmal vor. In der letzten Zeile fehlen das Quadrat und das leere Innere.',
      'Die Punkte der ersten beiden Felder ergeben zusammen das dritte. In der letzten Zeile sind das 4 plus 2, also 6 Punkte.',
      'Im dritten Feld stehen nur die Linien, die in genau einem der beiden Felder davor vorkommen. Gemeinsame Linien fallen weg. In der letzten Zeile gibt es keine gemeinsame, also bleiben alle stehen.',
    ],
    numbers: [
      'Es kommen immer 4 dazu: 15 + 4 = 19.',
      'Jede Zahl ist dreimal so groß wie die davor: 54 × 3 = 162.',
      'Der Abstand wächst jedes Mal um 1: erst 1, dann 2, 3 und 4. Als Nächstes kommen 5 dazu: 15 + 5 = 20.',
      'Abwechselnd kommen 5 dazu und gehen 3 weg. Jetzt ist plus 5 an der Reihe: 8 + 5 = 13.',
      'Jede Zahl ist die Summe der beiden davor: 11 + 18 = 29.',
      'Hier stecken zwei Reihen ineinander. Die eine verdoppelt sich: 2, 4, 8, 16. Die andere sinkt um 3: 20, 17, 14 und dann 11.',
    ],
    logic: [
      'Ein Buch ist in Kapitel gegliedert, ein Theaterstück in Akte. Gesucht ist also ein Teil des Stücks: Akt.',
      'Vom ältesten zum jüngsten lautet die Reihenfolge David, Anna, Ben, Carla. Anna ist also am zweitältesten.',
      'Jeder Lume ist ein Tare, und kein Tare ist ein Vok. Also kann auch kein Lume ein Vok sein.',
      'Der erste Satz gilt ohne Ausnahme: Würde die Lampe leuchten, wäre jemand zu Hause. Es ist aber niemand da, also leuchtet die Lampe nicht. Offen wäre es nur umgekehrt. Ist jemand zu Hause, kann die Lampe an oder aus sein.',
      'Die blauen Steine, die rund sind, müssen schwer sein. Über die übrigen blauen Steine weiß man nichts. Sicher ist also nur: Einige blaue Steine sind schwer.',
      'A und C widersprechen sich, eine der beiden Aufschriften stimmt also. Weil insgesamt nur eine stimmt, muss die auf B falsch sein. Der Schlüssel liegt in B.',
    ],
    space: [
      'Die richtige Figur ist die Vorlage nach einer Vierteldrehung nach rechts. Die anderen sind gespiegelt oder an einer Stelle verändert.',
      'Die richtige Figur ist die Vorlage nach einer halben Drehung, sie steht also auf dem Kopf. Die anderen sind gespiegelt oder an einer Stelle verändert.',
      'Die richtige Figur ist die Vorlage nach einer Vierteldrehung nach links. Die anderen sind gespiegelt oder an einer Stelle verändert.',
      'Die richtige Figur ist die Vorlage nach einer Vierteldrehung nach rechts. Die anderen sind gespiegelt oder an einer Stelle verändert.',
      'B, C, D und E bilden einen Streifen, der sich einmal um den Würfel legt. Dabei liegen sich immer das erste und das dritte Feld gegenüber, hier B und D.',
      'Nimm C als Vorderseite. B klappt nach oben und D nach rechts. E wird zum Boden, und F schließt sich dort an und landet hinten, also gegenüber von C.',
    ],
  },
  en: {
    patterns: [
      'The shape stays the same in each row, and one more is added from left to right. So three filled triangles belong at the bottom right.',
      'Each shape appears exactly once in every row and column, and the square is missing at the bottom right. The fill is the same within a row, so it is dark in the last one.',
      'The arrow turns 45 degrees to the right from box to box. The last arrow therefore points left.',
      'Each shape and each fill appears exactly once in every row and column. The last row is missing the square and the empty fill.',
      'The dots in the first two boxes add up to the third. In the last row that is 4 plus 2, so 6 dots.',
      'The third box shows only the lines that appear in exactly one of the two boxes before it. Shared lines disappear. In the last row there are none in common, so all of them stay.',
    ],
    numbers: [
      '4 is added each time: 15 + 4 = 19.',
      'Each number is three times the one before: 54 × 3 = 162.',
      'The gap grows by 1 each time: first 1, then 2, 3 and 4. Next, 5 is added: 15 + 5 = 20.',
      'In turn, 5 is added and 3 is taken away. Now it is time to add 5: 8 + 5 = 13.',
      'Each number is the sum of the two before it: 11 + 18 = 29.',
      'Two series are woven together. One doubles: 2, 4, 8, 16. The other falls by 3: 20, 17, 14 and then 11.',
    ],
    logic: [
      'A book is divided into chapters and a play into acts. So you are looking for a part of the play: act.',
      'From oldest to youngest, the order is David, Anna, Ben, Carla. So Anna is the second oldest.',
      'Every lume is a tare, and no tare is a vok. So no lume can be a vok either.',
      'The first sentence has no exceptions: if the lamp were on, someone would be at home. But nobody is there, so the lamp is off. It would only be open the other way round. If someone is at home, the lamp can be on or off.',
      'The blue stones that are round must be heavy. Nothing is known about the other blue stones. So the only certain thing is: some blue stones are heavy.',
      'A and C contradict each other, so one of these two labels is true. As only one label is true in total, the one on B must be false. The key is in B.',
    ],
    space: [
      'The right figure is the original after a quarter turn to the right. The others are mirrored or changed in one place.',
      'The right figure is the original after a half turn, so it is upside down. The others are mirrored or changed in one place.',
      'The right figure is the original after a quarter turn to the left. The others are mirrored or changed in one place.',
      'The right figure is the original after a quarter turn to the right. The others are mirrored or changed in one place.',
      'B, C, D and E form a strip that wraps once around the cube. The first and third squares of such a strip are always opposite each other, here B and D.',
      'Take C as the front. B folds up to the top and D to the right. E becomes the bottom, and F joins on there and ends up at the back, opposite C.',
    ],
  },
  es: {
    patterns: [
      'En cada fila la forma es la misma y de izquierda a derecha se añade una más. Por eso, abajo a la derecha van tres triángulos rellenos.',
      'Cada forma aparece exactamente una vez en cada fila y en cada columna, y abajo a la derecha falta el cuadrado. El relleno es igual dentro de una fila, así que en la última es oscuro.',
      'La flecha gira 45 grados a la derecha de una casilla a otra. Por eso, la última flecha apunta a la izquierda.',
      'En cada fila y columna aparecen cada forma y cada relleno exactamente una vez. En la última fila faltan el cuadrado y el interior vacío.',
      'Los puntos de las dos primeras casillas suman los de la tercera. En la última fila son 4 más 2, es decir, 6 puntos.',
      'En la tercera casilla solo están las líneas que aparecen en una sola de las dos anteriores. Las comunes desaparecen. En la última fila no hay ninguna común, así que se quedan todas.',
    ],
    numbers: [
      'Siempre se suman 4: 15 + 4 = 19.',
      'Cada número es el triple del anterior: 54 × 3 = 162.',
      'La diferencia crece de 1 en 1: primero 1, luego 2, 3 y 4. Después se suman 5: 15 + 5 = 20.',
      'Se suman 5 y se restan 3 por turnos. Ahora toca sumar 5: 8 + 5 = 13.',
      'Cada número es la suma de los dos anteriores: 11 + 18 = 29.',
      'Hay dos series entrelazadas. Una se duplica: 2, 4, 8, 16. La otra baja de 3 en 3: 20, 17, 14 y después 11.',
    ],
    logic: [
      'Un libro se divide en capítulos y una obra de teatro, en actos. Se busca, por tanto, una parte de la obra: acto.',
      'De mayor a menor, el orden es David, Ana, Bruno, Carla. Ana es, por tanto, la segunda de más edad.',
      'Todo lume es un tare, y ningún tare es un vok. Por eso, tampoco ningún lume puede ser un vok.',
      'La primera frase no tiene excepciones: si la lámpara estuviera encendida, habría alguien en casa. Pero no hay nadie, así que la lámpara está apagada. Solo quedaría abierto al revés. Si hay alguien en casa, la lámpara puede estar encendida o apagada.',
      'Las piedras azules que son redondas tienen que ser pesadas. De las demás piedras azules no se sabe nada. Lo único seguro es que algunas piedras azules son pesadas.',
      'A y C se contradicen, así que uno de esos dos letreros es cierto. Como solo hay uno cierto en total, el de B tiene que ser falso. La llave está en B.',
    ],
    space: [
      'La figura correcta es el modelo después de un cuarto de vuelta a la derecha. Las demás están reflejadas o cambiadas en un punto.',
      'La figura correcta es el modelo después de media vuelta, es decir, boca abajo. Las demás están reflejadas o cambiadas en un punto.',
      'La figura correcta es el modelo después de un cuarto de vuelta a la izquierda. Las demás están reflejadas o cambiadas en un punto.',
      'La figura correcta es el modelo después de un cuarto de vuelta a la derecha. Las demás están reflejadas o cambiadas en un punto.',
      'B, C, D y E forman una tira que rodea el cubo. En una tira así, la primera casilla y la tercera siempre quedan enfrentadas; aquí, B y D.',
      'Toma C como cara delantera. B se pliega hacia arriba y D hacia la derecha. E pasa a ser la base, y F se une a ella y queda detrás, frente a C.',
    ],
  },
};
