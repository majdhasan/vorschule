// The learning journey: units of lessons. Each lesson node is a
// game at a fixed level; every unit (a train line) ends with a mixed quiz and a surprise bag.
export type LessonNode = { kind: 'lesson'; id: string; game: string; level: number }
export type ReviewNode = { kind: 'review'; id: string; unit: string; level: number }
export type ChestNode = { kind: 'chest'; id: string }
export type PathNode = LessonNode | ReviewNode | ChestNode

export type Unit = {
  id: string
  title: string
  titleIt: string
  emoji: string
  /** where the line goes (the terminus stop), in both languages */
  place: string
  placeIt: string
  placeEmoji: string
  color: string
  dark: string
  nodes: PathNode[]
}

const L = (game: string, level: number): LessonNode => ({ kind: 'lesson', id: `${game}-${level}`, game, level })

type Place = [place: string, placeIt: string, placeEmoji: string]

const u = (id: string, title: string, titleIt: string, emoji: string, [place, placeIt, placeEmoji]: Place, color: string, dark: string, lessons: LessonNode[]): Unit => ({
  id, title, titleIt, emoji, place, placeIt, placeEmoji, color, dark,
  nodes: [...lessons, { kind: 'review', id: `review-${id}`, unit: id, level: Math.max(...lessons.map((l) => l.level)) }, { kind: 'chest', id: `chest-${id}` }],
})

export const UNITS: Unit[] = [
  u('1', "Los geht's!", 'Si parte!', '🚀', ['Tempelhofer Feld', 'Campo di Tempelhof', '🪁'], '#1F5F99', '#174A78', [L('zaehlen', 1), L('formen', 1), L('anlaute', 1), L('memory', 1), L('muster', 1)]),
  u('2', 'Buchstaben & Zahlen', 'Lettere e numeri', '🔤', ['Stadtbibliothek', 'Biblioteca', '📚'], '#B5442C', '#8F3421', [L('buchstaben', 1), L('mengen', 1), L('reime', 1), L('rechnen', 1), L('silben', 1)]),
  u('3', 'Meine Stadt', 'La mia città', '🐻', ['Fernsehturm', 'Torre della TV', '🗼'], '#2A7F51', '#1F6340', [L('schulweg', 1), L('berlin', 1), L('uhr', 1), L('zeit', 1), L('spuren', 1)]),
  u('4', 'Schon besser!', 'Sempre meglio!', '💪', ['Tierpark', 'Tierpark', '🦒'], '#7B5EA7', '#5F4785', [L('zaehlen', 2), L('anlaute', 2), L('formen', 2), L('muster', 2), L('memory', 2)]),
  u('5', 'Wörter & Rechnen', 'Parole e calcoli', '🧮', ['Naturkundemuseum', 'Museo di storia naturale', '🦕'], '#1C8C8C', '#146B6B', [L('reime', 2), L('rechnen', 2), L('silben', 2), L('buchstaben', 2), L('mengen', 2)]),
  u('6', 'Welt entdecken', 'Scoprire il mondo', '🌍', ['Spree', 'Sprea', '⛵'], '#C2577E', '#9C4263', [L('uhr', 2), L('zeit', 2), L('spuren', 2), L('berlin', 2), L('schulweg', 2)]),
  u('7', 'Fast ein Schulkind', 'Quasi a scuola', '🎒', ['Brandenburger Tor', 'Porta di Brandeburgo', '🏛️'], '#4F6475', '#3B4C59', [L('zaehlen', 3), L('anlaute', 3), L('rechnen', 3), L('buchstaben', 3), L('formen', 3), L('muster', 3)]),
  u('8', 'Schulkind!', 'A scuola!', '🎓', ['Schule', 'Scuola', '🏫'], '#B7791F', '#8F5E17', [L('reime', 3), L('silben', 3), L('memory', 3), L('uhr', 3), L('spuren', 3), L('zeit', 3)]),
]

export const ALL_NODES: { node: PathNode; unit: Unit; index: number }[] = UNITS.flatMap((unit) => unit.nodes.map((node) => ({ node, unit, index: 0 }))).map((x, i) => ({ ...x, index: i }))

export function findNode(id: string) {
  return ALL_NODES.find((n) => n.node.id === id)
}

export function unitById(id: string) {
  return UNITS.find((x) => x.id === id)!
}

export function lessonsOf(unit: Unit): LessonNode[] {
  return unit.nodes.filter((n): n is LessonNode => n.kind === 'lesson')
}
