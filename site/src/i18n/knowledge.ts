// Thesen, Gesamtübersicht der Aussagen und Themenseiten.
import type { Lang } from '.';
import type { Category } from './topics';

export const thesesPaths: Record<Lang, string> = { de: 'de/thesen/', en: 'en/theses/', es: 'es/tesis/' };
export const findingsPaths: Record<Lang, string> = { de: 'de/was-wirkt/', en: 'en/what-works/', es: 'es/que-funciona/' };

export const newsPaths: Record<Lang, string> = { de: 'de/neu/', en: 'en/new/', es: 'es/novedades/' };

/** Adressen der Themenseiten. Eine Seite entsteht erst ab `hubMinimum` Artikeln, vorher wäre sie zu dünn. */
export const hubMinimum = 3;
export const hubSlugs: Record<Category, Record<Lang, string>> = {
  food: { de: 'ernaehrung', en: 'food', es: 'alimentacion' },
  movement: { de: 'bewegung', en: 'movement', es: 'movimiento' },
  mind: { de: 'schlaf-und-psyche', en: 'sleep-and-mind', es: 'sueno-y-mente' },
  prevention: { de: 'vorsorge', en: 'prevention', es: 'prevencion' },
  science: { de: 'forschung', en: 'research', es: 'investigacion' },
};
const hubGroups: Record<Lang, string> = { de: 'themen', en: 'topics', es: 'temas' };
export const hubPath = (lang: Lang, category: Category) => `${lang}/${hubGroups[lang]}/${hubSlugs[category][lang]}/`;

const de = {
  theses: 'Gewagte Thesen',
  thesesSeo: 'Longevity-Thesen: Was wir gegen den Trend glauben',
  thesesLead: 'Hier legen wir uns fest. Jede These mit Argumenten, Gegenargumenten und der Bedingung, unter der wir sie aufgeben.',
  thesesNotice: 'Diese Thesen hat eine KI aus Studien abgeleitet. Es sind begründete Vermutungen, kein gesichertes Wissen. Eine medizinische Fachperson hat sie noch nicht geprüft.',
  thesesHow: 'So liest du unsere Thesen',
  thesesHowText: [
    'In den Artikeln steht, was Studien zeigen. Hier gehen wir einen Schritt weiter und sagen, was wir daraus schließen. Damit können wir falsch liegen.',
    'Die Zuversicht ist unsere eigene Einschätzung und kein Messwert. 60 von 100 heißt: Wir würden darauf wetten, aber nicht viel. Ändert neue Forschung unsere Meinung, passen wir die Zahl an. Der alte Wert bleibt sichtbar.',
  ],
  confidence: 'Unsere Zuversicht', of: '{n} von 100',
  pro: 'Was dafür spricht', contra: 'Was dagegen spricht', own: 'eigene Überlegung',
  refute: 'Was uns umstimmen würde', action: 'Was du daraus machen kannst', history: 'Verlauf', background: 'Mehr zum Hintergrund',
  status: { open: 'Offen', confirmed: 'Bestätigt', refuted: 'Widerlegt' },
  allTheses: 'Alle Thesen ansehen', articleTheses: 'Unsere These dazu', doctorTitle: 'Wann du ärztlich nachfragen solltest',
  doctor: 'Ändere wegen einer These keine Medikamente und keine Behandlung. Sprich vorher in deiner Arztpraxis darüber, besonders wenn du eine Krankheit hast oder regelmäßig Medikamente nimmst.',
  findings: 'Was wirkt wirklich?',
  findingsSeo: 'Was wirkt wirklich? {n} Gesundheitstipps im Check',
  findingsDescription: 'Von Mittelmeerkost bis Multivitamin: {n} Aussagen aus unseren Artikeln auf einen Blick, sortiert danach, wie gut sie belegt sind.',
  findingsLead: '{n} bewertete Aussagen auf einen Blick, sortiert danach, wie gut sie belegt sind.',
  findingsNotice: 'Eine KI hat diese Aussagen recherchiert und bewertet. Eine medizinische Fachperson hat sie noch nicht geprüft.',
  findingsHow: 'So liest du die Liste',
  findingsHowText: 'Tippe auf eine Überschrift, dann siehst du die Aussage im Artikel mit Einschränkung, Sicherheit und Quellen. Ohne die Einschränkung ist eine Aussage nur die halbe Wahrheit.',
  findingsChart: 'So verteilen sich unsere Urteile',
  filter: 'Nur ein Thema zeigen', filterAll: 'Alle Themen', filterCount: '{n} Aussagen',
  all: 'Alle ansehen',
  hubMore: 'Alle bewerteten Aussagen', hubArticles: 'Artikel zu diesem Thema', hubFindings: 'Was hier am besten belegt ist',
  knowledge: 'Mehr als einzelne Artikel',
  news: 'Neu auf Livelongwise', newsLink: 'Neu', newsAll: 'Alle Neuigkeiten',
  newsSeo: 'Neu: Artikel und geänderte Einschätzungen',
  newsLead: 'Neue Artikel und Thesen, bei denen wir unsere Zuversicht geändert haben, neueste zuerst.',
  newsNotice: 'Eine KI recherchiert und schreibt diese Inhalte. Eine medizinische Fachperson hat sie noch nicht geprüft.',
  newsArticle: 'Neuer Artikel', newsThesis: 'Neue These', newsChanged: 'These neu eingeschätzt', newsConfidence: 'Zuversicht {n} von 100',
  newsStay: 'Dranbleiben ohne Newsletter', newsStayText: 'Mit einem Feedreader bekommst du neue Artikel automatisch, ohne E-Mail-Adresse und ohne Konto. Kopiere dafür diese Adresse in dein Programm:',
  daily: 'Frage des Tages', dailyAsk: 'Was meinst du?', dailyOpen: '„Noch offen“ heißt: Die Studien reichen für ein klares Ja oder Nein nicht aus.', dailyPrivate: 'Deine Antwort bleibt im Browser. Morgen kommt eine neue Frage.',
  dailyChoices: { yes: 'Ja', open: 'Noch offen', no: 'Nein' }, dailyRight: 'Richtig.', dailyWrong: 'Nicht ganz.', dailyAnswer: 'Die Antwort lautet:', dailyMore: 'Einschränkung und Quellen lesen',
  anchor: 'Link zu dieser Aussage', cite: 'Diesen Artikel zitieren oder verlinken', citeText: 'Links und kurze Zitate sind willkommen. Diese Angabe kannst du übernehmen:', citeDate: 'Stand',
  published: 'Veröffentlicht', feed: 'Neue Artikel als Feed', feedTitle: 'Livelongwise: Neue Artikel', breadcrumb: 'Du bist hier',
};
const en: typeof de = {
  theses: 'Bold theses',
  thesesSeo: 'Longevity theses: what we believe against the trend',
  thesesLead: 'This is where we take a position. Each thesis comes with arguments, counterarguments and what would make us drop it.',
  thesesNotice: 'An AI derived these theses from studies. They are reasoned guesses, not established knowledge. They have not yet been reviewed by a medical professional.',
  thesesHow: 'How to read our theses',
  thesesHowText: [
    'The articles say what studies show. Here we go one step further and say what we conclude from them. We may be wrong.',
    'Confidence is our own judgement, not a measurement. 60 out of 100 means we would bet on it, but not much. If new research changes our mind, we adjust the number. The old value stays visible.',
  ],
  confidence: 'Our confidence', of: '{n} out of 100',
  pro: 'What speaks for it', contra: 'What speaks against it', own: 'our own reasoning',
  refute: 'What would change our mind', action: 'What you can do with this', history: 'History', background: 'Read the background',
  status: { open: 'Open', confirmed: 'Confirmed', refuted: 'Refuted' },
  allTheses: 'See all theses', articleTheses: 'Our thesis on this', doctorTitle: 'When to talk to a doctor',
  doctor: 'Do not change any medicine or treatment because of a thesis. Talk to your doctor first, especially if you have an illness or take medicine regularly.',
  findings: 'What really works?',
  findingsSeo: 'What really works? {n} health claims checked',
  findingsDescription: 'From the Mediterranean diet to multivitamins: {n} statements from our articles at a glance, sorted by how well they are supported.',
  findingsLead: '{n} rated statements at a glance, sorted by how well they are supported.',
  findingsNotice: 'An AI researched and rated these statements. They have not yet been reviewed by a medical professional.',
  findingsHow: 'How to read the list',
  findingsHowText: 'Select a heading to see the statement in its article, with its limitation, certainty and sources. Without the limitation, a statement is only half the truth.',
  findingsChart: 'How our verdicts are spread',
  filter: 'Show one topic only', filterAll: 'All topics', filterCount: '{n} statements',
  all: 'See all',
  hubMore: 'All rated statements', hubArticles: 'Articles on this topic', hubFindings: 'What is best supported here',
  knowledge: 'More than single articles',
  news: 'New on Livelongwise', newsLink: 'New', newsAll: 'See everything new',
  newsSeo: 'New: articles and changed assessments',
  newsLead: 'New articles, and theses where our confidence has changed, newest first.',
  newsNotice: 'An AI researches and writes this content. It has not yet been reviewed by a medical professional.',
  newsArticle: 'New article', newsThesis: 'New thesis', newsChanged: 'Thesis reassessed', newsConfidence: 'confidence {n} out of 100',
  newsStay: 'Keep up without a newsletter', newsStayText: 'With a feed reader you get new articles automatically, without an email address or an account. Copy this address into your app:',
  daily: 'Question of the day', dailyAsk: 'What do you think?', dailyOpen: '“Still open” means that the studies are not enough for a clear yes or no.', dailyPrivate: 'Your answer stays in your browser. A new question comes tomorrow.',
  dailyChoices: { yes: 'Yes', open: 'Still open', no: 'No' }, dailyRight: 'Correct.', dailyWrong: 'Not quite.', dailyAnswer: 'The answer is:', dailyMore: 'Read the limits and sources',
  anchor: 'Link to this statement', cite: 'Cite or link to this article', citeText: 'Links and short quotations are welcome. You can use this reference:', citeDate: 'as of',
  published: 'Published', feed: 'New articles as a feed', feedTitle: 'Livelongwise: new articles', breadcrumb: 'You are here',
};
const es: typeof de = {
  theses: 'Tesis atrevidas',
  thesesSeo: 'Tesis sobre longevidad: lo que creemos contra corriente',
  thesesLead: 'Aquí tomamos partido. Cada tesis lleva argumentos a favor, argumentos en contra y lo que nos haría abandonarla.',
  thesesNotice: 'Una IA ha deducido estas tesis a partir de estudios. Son suposiciones razonadas, no conocimiento seguro. Ningún profesional sanitario las ha revisado todavía.',
  thesesHow: 'Cómo leer nuestras tesis',
  thesesHowText: [
    'Los artículos dicen lo que muestran los estudios. Aquí damos un paso más y decimos qué concluimos de ellos. Podemos equivocarnos.',
    'La confianza es nuestra propia valoración, no una medición. 60 de 100 significa que apostaríamos por ello, pero no mucho. Si la investigación nos hace cambiar de opinión, ajustamos el número. El valor anterior sigue visible.',
  ],
  confidence: 'Nuestra confianza', of: '{n} de 100',
  pro: 'A favor', contra: 'En contra', own: 'reflexión propia',
  refute: 'Qué nos haría cambiar de opinión', action: 'Qué puedes hacer con esto', history: 'Historial', background: 'Más sobre el contexto',
  status: { open: 'Abierta', confirmed: 'Confirmada', refuted: 'Refutada' },
  allTheses: 'Ver todas las tesis', articleTheses: 'Nuestra tesis al respecto', doctorTitle: 'Cuándo consultar al médico',
  doctor: 'No cambies ningún medicamento ni tratamiento por una tesis. Habla antes con tu médico, sobre todo si tienes una enfermedad o tomas medicamentos con regularidad.',
  findings: '¿Qué funciona de verdad?',
  findingsSeo: '¿Qué funciona de verdad? {n} consejos a examen',
  findingsDescription: 'De la dieta mediterránea a las multivitaminas: {n} afirmaciones de nuestros artículos de un vistazo, ordenadas por lo bien demostradas que están.',
  findingsLead: '{n} afirmaciones valoradas de un vistazo, ordenadas por lo bien demostradas que están.',
  findingsNotice: 'Una IA ha investigado y valorado estas afirmaciones. Ningún profesional sanitario las ha revisado todavía.',
  findingsHow: 'Cómo leer la lista',
  findingsHowText: 'Toca un título para ver la afirmación en el artículo, con su limitación, su certeza y sus fuentes. Sin la limitación, una afirmación es solo media verdad.',
  findingsChart: 'Así se reparten nuestros veredictos',
  filter: 'Mostrar solo un tema', filterAll: 'Todos los temas', filterCount: '{n} afirmaciones',
  all: 'Ver todas',
  hubMore: 'Todas las afirmaciones valoradas', hubArticles: 'Artículos sobre este tema', hubFindings: 'Lo mejor demostrado aquí',
  knowledge: 'Más que artículos sueltos',
  news: 'Novedades en Livelongwise', newsLink: 'Novedades', newsAll: 'Ver todas las novedades',
  newsSeo: 'Novedades: artículos y valoraciones revisadas',
  newsLead: 'Artículos nuevos y tesis en las que ha cambiado nuestra confianza, lo más reciente primero.',
  newsNotice: 'Una IA investiga, escribe y traduce estos contenidos. Ningún profesional sanitario los ha revisado todavía.',
  newsArticle: 'Artículo nuevo', newsThesis: 'Tesis nueva', newsChanged: 'Tesis revisada', newsConfidence: 'confianza {n} de 100',
  newsStay: 'Mantente al día sin boletín', newsStayText: 'Con un lector de feeds recibes los artículos nuevos automáticamente, sin correo electrónico y sin cuenta. Copia esta dirección en tu programa:',
  daily: 'Pregunta del día', dailyAsk: '¿Qué opinas?', dailyOpen: '«Aún abierto» significa que los estudios no bastan para un sí o un no claro.', dailyPrivate: 'Tu respuesta se queda en el navegador. Mañana habrá otra pregunta.',
  dailyChoices: { yes: 'Sí', open: 'Aún abierto', no: 'No' }, dailyRight: 'Correcto.', dailyWrong: 'No del todo.', dailyAnswer: 'La respuesta es:', dailyMore: 'Leer la limitación y las fuentes',
  anchor: 'Enlace a esta afirmación', cite: 'Citar o enlazar este artículo', citeText: 'Los enlaces y las citas breves son bienvenidos. Puedes usar esta referencia:', citeDate: 'actualizado el',
  published: 'Publicado', feed: 'Artículos nuevos por feed', feedTitle: 'Livelongwise: artículos nuevos', breadcrumb: 'Estás aquí',
};
export const knowledge: Record<Lang, typeof de> = { de, en, es };

export const hubTexts: Record<Lang, Record<Category, { seo: string; text: string }>> = {
  de: {
    food: { seo: 'Ernährung für ein langes Leben: Alles Wichtige', text: 'Was du isst und trinkst, beeinflusst Herz, Gewicht und Blutdruck. Hier findest du, was gut belegt ist und was nur gut klingt.' },
    movement: { seo: 'Bewegung und Kraft: Alles Wichtige im Überblick', text: 'Wie viel Bewegung und Training du brauchst, was es nachweislich bringt und wie du ohne Fitnessstudio anfängst.' },
    mind: { seo: 'Schlaf und Psyche: Alles Wichtige im Überblick', text: 'Wie du besser schläfst, mit Stress umgehst und für deine Psyche sorgst, mit ehrlichem Blick auf die Belege.' },
    prevention: { seo: 'Vorsorge: Welche Werte und Tests zählen', text: 'Welche Werte du kennen solltest, welche Untersuchungen etwas bringen und wo Vorsorge mehr verspricht, als sie hält.' },
    science: { seo: 'Langlebigkeit: Forschung verständlich erklärt', text: 'Rekorde, Rätsel und Streitfragen rund um das Altern. Verständlich erklärt und nach Belegen sortiert.' },
  },
  en: {
    food: { seo: 'Food for a long life: the essentials', text: 'What you eat and drink affects your heart, weight and blood pressure. Find out what is well supported and what only sounds good.' },
    movement: { seo: 'Movement and strength: the essentials', text: 'How much activity and training you need, what it has been shown to do and how to start without a gym.' },
    mind: { seo: 'Sleep and mind: the essentials', text: 'How to sleep better, handle stress and look after your mental health, with an honest view of the evidence.' },
    prevention: { seo: 'Prevention: which numbers and tests matter', text: 'Which numbers you should know, which check-ups are worth it and where prevention promises more than it delivers.' },
    science: { seo: 'Longevity research explained clearly', text: 'Records, riddles and disputes about ageing. Explained clearly and sorted by the evidence.' },
  },
  es: {
    food: { seo: 'Alimentación para una vida larga: lo esencial', text: 'Lo que comes y bebes influye en el corazón, el peso y la tensión. Aquí verás qué está bien demostrado y qué solo suena bien.' },
    movement: { seo: 'Movimiento y fuerza: lo esencial', text: 'Cuánto movimiento y entrenamiento necesitas, qué aportan de forma demostrada y cómo empezar sin gimnasio.' },
    mind: { seo: 'Sueño y mente: lo esencial', text: 'Cómo dormir mejor, llevar el estrés y cuidar tu salud mental, con una mirada honesta a las pruebas.' },
    prevention: { seo: 'Prevención: qué valores y pruebas importan', text: 'Qué valores conviene conocer, qué revisiones sirven y dónde la prevención promete más de lo que cumple.' },
    science: { seo: 'Longevidad: la investigación explicada con claridad', text: 'Récords, enigmas y debates sobre el envejecimiento. Explicados con claridad y ordenados según las pruebas.' },
  },
};
