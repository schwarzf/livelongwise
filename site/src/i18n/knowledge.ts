// Thesen, Gesamtübersicht der Aussagen und Themenseiten.
import type { Lang } from '.';
import type { Category } from './topics';

export const thesesPaths: Record<Lang, string> = { de: 'de/thesen/', en: 'en/theses/' };
export const findingsPaths: Record<Lang, string> = { de: 'de/was-wirkt/', en: 'en/what-works/' };

export const newsPaths: Record<Lang, string> = { de: 'de/neu/', en: 'en/new/' };

/** Adressen der Themenseiten. Eine Seite entsteht erst ab `hubMinimum` Artikeln, vorher wäre sie zu dünn. */
export const hubMinimum = 3;
export const hubSlugs: Record<Category, Record<Lang, string>> = {
  food: { de: 'ernaehrung', en: 'food' },
  movement: { de: 'bewegung', en: 'movement' },
  mind: { de: 'schlaf-und-psyche', en: 'sleep-and-mind' },
  prevention: { de: 'vorsorge', en: 'prevention' },
  science: { de: 'forschung', en: 'research' },
};
export const hubPath = (lang: Lang, category: Category) => `${lang}/${lang === 'de' ? 'themen' : 'topics'}/${hubSlugs[category][lang]}/`;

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
  all: 'Alle ansehen',
  hubMore: 'Alle bewerteten Aussagen', hubArticles: 'Artikel zu diesem Thema', hubFindings: 'Was hier am besten belegt ist',
  knowledge: 'Mehr als einzelne Artikel',
  news: 'Neu auf Livelongwise', newsLink: 'Neu', newsAll: 'Alle Neuigkeiten',
  newsSeo: 'Neu: Artikel und geänderte Einschätzungen',
  newsLead: 'Neue Artikel und Thesen, bei denen wir unsere Zuversicht geändert haben, neueste zuerst.',
  newsNotice: 'Eine KI recherchiert und schreibt diese Inhalte. Eine medizinische Fachperson hat sie noch nicht geprüft.',
  newsArticle: 'Neuer Artikel', newsThesis: 'Neue These', newsChanged: 'These neu eingeschätzt', newsConfidence: 'Zuversicht {n} von 100',
  newsStay: 'Dranbleiben ohne Newsletter', newsStayText: 'Mit einem Feedreader bekommst du neue Artikel automatisch, ohne E-Mail-Adresse und ohne Konto. Kopiere dafür diese Adresse in dein Programm:',
  daily: 'Frage des Tages', dailyAsk: 'Was zeigen die Studien dazu?', dailyPrivate: 'Deine Antwort bleibt im Browser. Morgen kommt eine neue Frage.',
  dailyChoices: { yes: 'Gut belegt', open: 'Noch offen', no: 'Kein Nutzen oder Risiko' }, dailyRight: 'Richtig.', dailyWrong: 'Nicht ganz.', dailyVerdict: 'Unser Urteil', dailyMore: 'Einschränkung und Quellen lesen',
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
  all: 'See all',
  hubMore: 'All rated statements', hubArticles: 'Articles on this topic', hubFindings: 'What is best supported here',
  knowledge: 'More than single articles',
  news: 'New on Livelongwise', newsLink: 'New', newsAll: 'See everything new',
  newsSeo: 'New: articles and changed assessments',
  newsLead: 'New articles, and theses where our confidence has changed, newest first.',
  newsNotice: 'An AI researches and writes this content. It has not yet been reviewed by a medical professional.',
  newsArticle: 'New article', newsThesis: 'New thesis', newsChanged: 'Thesis reassessed', newsConfidence: 'confidence {n} out of 100',
  newsStay: 'Keep up without a newsletter', newsStayText: 'With a feed reader you get new articles automatically, without an email address or an account. Copy this address into your app:',
  daily: 'Question of the day', dailyAsk: 'What do the studies show?', dailyPrivate: 'Your answer stays in your browser. A new question comes tomorrow.',
  dailyChoices: { yes: 'Well supported', open: 'Still open', no: 'No benefit or a risk' }, dailyRight: 'Correct.', dailyWrong: 'Not quite.', dailyVerdict: 'Our verdict', dailyMore: 'Read the limits and sources',
  anchor: 'Link to this statement', cite: 'Cite or link to this article', citeText: 'Links and short quotations are welcome. You can use this reference:', citeDate: 'as of',
  published: 'Published', feed: 'New articles as a feed', feedTitle: 'Livelongwise: new articles', breadcrumb: 'You are here',
};
export const knowledge: Record<Lang, typeof de> = { de, en };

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
};
