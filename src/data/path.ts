// The learning journey: units of lessons, one set of units per school stage. Each lesson node is a
// game at a fixed level; every unit (a train line) ends with a mixed quiz and a surprise bag.
// Ids are keys of the saved progress: never change them.
import type { Grade } from './grades'

export type LessonNode = { kind: 'lesson'; id: string; game: string; level: number }
export type ReviewNode = { kind: 'review'; id: string; unit: string; level: number }
export type ChestNode = { kind: 'chest'; id: string }
export type PathNode = LessonNode | ReviewNode | ChestNode

export type Unit = {
  id: string
  grade: Grade
  title: string
  titleIt: string
  emoji: string
  /** where the line goes (the terminus stop), in both languages */
  place: string
  placeIt: string
  placeEmoji: string
  color: string
  dark: string
  /** the Vorschule's last line ends with a Schultüte instead of a surprise bag */
  cone?: boolean
  nodes: PathNode[]
}

const L = (game: string, level: number): LessonNode => ({ kind: 'lesson', id: `${game}-${level}`, game, level })

type Place = [place: string, placeIt: string, placeEmoji: string]

const u = (id: string, title: string, titleIt: string, emoji: string, [place, placeIt, placeEmoji]: Place, color: string, dark: string, lessons: LessonNode[], grade: Grade = 0): Unit => ({
  id, grade, title, titleIt, emoji, place, placeIt, placeEmoji, color, dark, cone: id === '8',
  nodes: [...lessons, { kind: 'review', id: `review-${id}`, unit: id, level: Math.max(...lessons.map((l) => l.level)) }, { kind: 'chest', id: `chest-${id}` }],
})

// line colours, in order, for the school years
const LINE: [string, string][] = [['#1F5F99', '#174A78'], ['#B5442C', '#8F3421'], ['#2A7F51', '#1F6340'], ['#7B5EA7', '#5F4785'], ['#1C8C8C', '#146B6B'], ['#C2577E', '#9C4263'], ['#4F6475', '#3B4C59'], ['#B7791F', '#8F5E17']]

/** A line of a school year: "rechnen:4" means the game at level 4. */
const k = (grade: 1 | 2 | 3, n: number, title: string, titleIt: string, emoji: string, place: Place, lessons: string): Unit =>
  u(`k${grade}-${n}`, title, titleIt, emoji, place, LINE[n - 1][0], LINE[n - 1][1], lessons.split(' ').map((x) => L(x.split(':')[0], Number(x.split(':')[1]))), grade)

export const UNITS: Unit[] = [
  u('1', "Los geht's!", 'Si parte!', '🚀', ['Tempelhofer Feld', 'Campo di Tempelhof', '🪁'], '#1F5F99', '#174A78', [L('zaehlen', 1), L('formen', 1), L('anlaute', 1), L('memory', 1), L('muster', 1)]),
  u('2', 'Buchstaben & Zahlen', 'Lettere e numeri', '🔤', ['Stadtbibliothek', 'Biblioteca', '📚'], '#B5442C', '#8F3421', [L('buchstaben', 1), L('mengen', 1), L('reime', 1), L('rechnen', 1), L('silben', 1)]),
  u('3', 'Meine Stadt', 'La mia città', '🐻', ['Fernsehturm', 'Torre della TV', '🗼'], '#2A7F51', '#1F6340', [L('schulweg', 1), L('berlin', 1), L('uhr', 1), L('zeit', 1), L('spuren', 1)]),
  u('4', 'Schon besser!', 'Sempre meglio!', '💪', ['Tierpark', 'Tierpark', '🦒'], '#7B5EA7', '#5F4785', [L('zaehlen', 2), L('anlaute', 2), L('formen', 2), L('muster', 2), L('memory', 2)]),
  u('5', 'Wörter & Rechnen', 'Parole e calcoli', '🧮', ['Naturkundemuseum', 'Museo di storia naturale', '🦕'], '#1C8C8C', '#146B6B', [L('reime', 2), L('rechnen', 2), L('silben', 2), L('buchstaben', 2), L('mengen', 2)]),
  u('6', 'Welt entdecken', 'Scoprire il mondo', '🌍', ['Spree', 'Sprea', '⛵'], '#C2577E', '#9C4263', [L('uhr', 2), L('zeit', 2), L('spuren', 2), L('berlin', 2), L('schulweg', 2)]),
  u('7', 'Fast ein Schulkind', 'Quasi a scuola', '🎒', ['Brandenburger Tor', 'Porta di Brandeburgo', '🏛️'], '#4F6475', '#3B4C59', [L('zaehlen', 3), L('anlaute', 3), L('rechnen', 3), L('buchstaben', 3), L('formen', 3), L('muster', 3)]),
  u('8', 'Schulkind!', 'A scuola!', '🎓', ['Schule', 'Scuola', '🏫'], '#B7791F', '#8F5E17', [L('reime', 3), L('silben', 3), L('memory', 3), L('uhr', 3), L('spuren', 3), L('zeit', 3)]),

  // ---------- 1. Klasse: around Berlin ----------
  k(1, 1, 'Im Klassenzimmer', 'In classe', '✏️', ['Treptower Park', 'Parco di Treptow', '🌳'], 'zahlen:4 lesen:4 rechnen:4 buchstaben:4 formen:4 memory:4'),
  k(1, 2, 'Erste Wörter', 'Prime parole', '🔤', ['Planetarium', 'Planetario', '🔭'], 'schreiben:4 mengen:4 reime:4 uhr:4 artikel:4 spuren:4'),
  k(1, 3, 'Bis zwanzig', 'Fino a venti', '🔢', ['Botanischer Garten', 'Orto botanico', '🌺'], 'zahlen:5 geld:4 text:4 muster:4 zeit:4 sach:4'),
  k(1, 4, 'Lesen macht Spaß', 'Leggere è bello', '📖', ['Zitadelle Spandau', 'Cittadella di Spandau', '🏰'], 'lesen:5 buchstaben:5 rechnen:5 schreiben:5 schulweg:4 reime:5'),
  k(1, 5, 'Rechenprofis', 'Campioni di calcolo', '➕', ['Technikmuseum', 'Museo della tecnica', '⚙️'], 'mengen:5 uhr:5 geld:5 formen:5 muster:5 memory:5'),
  k(1, 6, 'Meine Wörter', 'Le mie parole', '🏷️', ['Müggelsee', 'Müggelsee', '🛶'], 'artikel:5 spuren:5 text:5 zeit:5 sach:5 berlin:4'),
  k(1, 7, 'Über den Zehner', 'Oltre il dieci', '🧱', ['Museumsinsel', 'Isola dei musei', '🏺'], 'zahlen:6 rechnen:6 lesen:6 buchstaben:6 uhr:6 reime:6'),
  k(1, 8, 'Fertig für Klasse 2', 'Pronti per la seconda', '🎓', ['Zoo', 'Zoo', '🐘'], 'schreiben:6 geld:6 text:6 artikel:6 muster:6 sach:6'),

  // ---------- 2. Klasse: out to the forests, lakes and sights ----------
  k(2, 1, 'Wieder da!', 'Si ricomincia!', '🎒', ['Grunewald', 'Grunewald', '🌲'], 'zahlen:7 lesen:7 rechnen:7 buchstaben:7 uhr:7 memory:7'),
  k(2, 2, 'Zahlen bis hundert', 'Numeri fino a cento', '💯', ['Wannsee', 'Wannsee', '🏖️'], 'mengen:7 schreiben:7 geld:7 artikel:7 muster:7 sach:7'),
  k(2, 3, 'Malnehmen', 'Moltiplicare', '✖️', ['Pfaueninsel', 'Isola dei pavoni', '🦚'], 'einmaleins:7 woerter:7 text:7 masse:7 formen:7 zeit:7'),
  k(2, 4, 'Leseratten', 'Topi di biblioteca', '📚', ['Teufelsberg', 'Teufelsberg', '⛰️'], 'lesen:8 rechnen:8 zahlen:8 schreiben:8 uhr:8 berlin:7'),
  k(2, 5, 'Messen und Zahlen', 'Misure e monete', '📏', ['Märchenbrunnen', 'Fontana delle fiabe', '⛲'], 'geld:8 masse:8 mengen:8 buchstaben:8 artikel:8 memory:8'),
  k(2, 6, 'Wörter-Werkstatt', 'Officina delle parole', '🧰', ['Hauptbahnhof', 'Stazione centrale', '🚉'], 'woerter:8 einmaleins:8 text:8 muster:8 zeit:8 sach:8'),
  k(2, 7, 'Knobeln', 'Rompicapi', '🧩', ['Reichstag', 'Reichstag', '🏛️'], 'rechnen:9 zahlen:9 lesen:9 formen:8 uhr:9 schreiben:9'),
  k(2, 8, 'Fertig für Klasse 3', 'Pronti per la terza', '🎓', ['Weltzeituhr', 'Orologio mondiale', '🕰️'], 'einmaleins:9 geld:9 masse:9 text:9 woerter:9 sach:9'),

  // ---------- 3. Klasse: across Germany ----------
  k(3, 1, 'Große Reise', 'Il grande viaggio', '🗺️', ['Potsdam', 'Potsdam', '🏰'], 'zahlen:10 lesen:10 rechnen:10 einmaleins:10 woerter:10 memory:10'),
  k(3, 2, 'Bis tausend', 'Fino a mille', '🧱', ['Spreewald', 'Spreewald', '🛶'], 'mengen:10 schreiben:10 geld:10 uhr:10 sach:10 formen:10'),
  k(3, 3, 'Stunden und Meter', 'Ore e metri', '⏱️', ['Leipzig', 'Lipsia', '🎼'], 'masse:10 muster:10 text:10 berlin:10 zahlen:11 lesen:11'),
  k(3, 4, 'Teilen und Malnehmen', 'Dividere e moltiplicare', '➗', ['Dresden', 'Dresda', '🎭'], 'einmaleins:11 schreiben:11 rechnen:11 woerter:11 formen:11 memory:11'),
  k(3, 5, 'Im Norden', 'Al nord', '🧭', ['Hamburg', 'Amburgo', '⚓'], 'geld:11 uhr:11 mengen:11 sach:11 masse:11 text:11'),
  k(3, 6, 'Schlaue Köpfe', 'Teste brillanti', '🧠', ['Köln', 'Colonia', '🌉'], 'zahlen:12 muster:11 berlin:11 lesen:12 woerter:12 rechnen:12'),
  k(3, 7, 'Im Süden', 'Al sud', '🥨', ['München', 'Monaco', '🥨'], 'einmaleins:12 schreiben:12 geld:12 uhr:12 sach:12 formen:12'),
  k(3, 8, 'Auf dem Gipfel', 'In cima', '🎓', ['Zugspitze', 'Zugspitze', '🏔️'], 'masse:12 mengen:12 text:12 muster:12 berlin:12 memory:12'),
]

export const unitsOf = (grade: Grade) => UNITS.filter((x) => x.grade === grade)
/** 1, 2, 3 … within its own stage */
export const lineNumber = (unit: Unit) => unitsOf(unit.grade).indexOf(unit) + 1

export const ALL_NODES: { node: PathNode; unit: Unit; index: number }[] = UNITS.flatMap((unit) => unit.nodes.map((node) => ({ node, unit, index: 0 }))).map((x, i) => ({ ...x, index: i }))

export function findNode(id: string) {
  return ALL_NODES.find((n) => n.node.id === id)
}

export function unitById(id: string) {
  return UNITS.find((x) => x.id === id)!
}

/** All stops of one stage, in order. */
export const nodesOf = (grade: Grade) => ALL_NODES.filter((x) => x.unit.grade === grade)

/** Which games belong to a stage: the ones its lines stop at. */
export const gamesOf = (grade: Grade) => new Set(unitsOf(grade).flatMap((x) => lessonsOf(x).map((l) => l.game)))

export function lessonsOf(unit: Unit): LessonNode[] {
  return unit.nodes.filter((n): n is LessonNode => n.kind === 'lesson')
}
