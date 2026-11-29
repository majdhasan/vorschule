import type { Round } from '../components/ChoiceGame'
import { Shape } from '../components/Shape'
import { COLORS, SHAPES } from '../data/misc'
import { Solid, type SolidId } from '../components/Solid'
import { deOblique, itDef, itDel, NOUNS, type Noun } from '../data/school/nouns'
import { drawUnique, pick, pickN, randInt, shuffle } from '../lib/util'
import { AxisShape, Poly, Sides, Squares } from '../components/SchoolArt'
import { POLY } from '../data/school/shapes'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'
import { getLang, t } from '../lib/i18n'

const ACC: Record<string, string> = { kreis: 'den', quadrat: 'das', dreieck: 'das', rechteck: 'das', stern: 'den', herz: 'das' }
const IT_F = new Set(['stern'])
const INVARIANT = new Set(['rosa', 'lila', 'orange'])

function deAdj(color: string, article: string) {
  if (INVARIANT.has(color)) return color
  return color + (article === 'den' ? 'en' : 'e')
}
/** Strong ending without article: "rotes Dreieck", "roter Stern" */
function deAdjStrong(color: string, shapeId: string) {
  if (INVARIANT.has(color)) return color
  return color + (ACC[shapeId] === 'den' ? 'er' : 'es')
}
function itAdj(colorIt: string, fem: boolean) {
  if (fem && colorIt.endsWith('o')) return colorIt.slice(0, -1) + 'a'
  return colorIt
}

const preschool: Builder = (level, { count = 6 }) => {
    const it = getLang() === 'it'
    const the = (id: string) => (IT_F.has(id) ? 'la' : 'il')
    return Array.from({ length: count }, (_, ri): Round => {
      const mode = level === 1 ? 'shape' : level === 2 ? 'both' : ri % 2 === 0 ? 'both' : 'color'
      if (mode === 'shape') {
        const shapes = pickN(SHAPES, 3)
        const target = shapes[0]
        // level 1: one colour for all, so only the shape matters
        const c = pick(COLORS.filter((x) => x.id !== 'gelb'))
        const opts = shuffle(shapes.map((s) => ({ s, c })))
        return {
          prompt: it ? `Tocca ${the(target.id)} ${target.it}!` : `Tippe auf ${ACC[target.id]} ${target.de}!`,
          options: opts.map((o) => ({ key: o.s.id, node: <Shape shape={o.s.id} color={o.c.hex} />, say: it ? o.s.it : o.s.de })),
          answer: target.id,
          columns: 3,
        }
      }
      if (mode === 'color') {
        const shape = pick(SHAPES)
        const colors = pickN(COLORS, 4)
        const target = colors[0]
        return {
          prompt: it ? `Di che colore è ${the(shape.id)} ${shape.it}?` : `Welche Farbe hat ${ACC[shape.id] === 'den' ? 'der' : 'das'} ${shape.de}?`,
          visual: <Shape shape={shape.id} color={target.hex} size={140} />,
          options: shuffle(colors).map((c) => ({ key: c.id, node: <span className="swatch" style={{ background: c.hex }} />, say: it ? c.it : c.de })),
          answer: target.id,
          columns: 4,
        }
      }
      // both: shape + color
      const [s1, s2] = pickN(SHAPES, 2)
      const [c1, c2] = pickN(COLORS, 2)
      const items = shuffle([
        { s: s1, c: c1, key: 'target' },
        { s: s1, c: c2, key: 'd1' },
        { s: s2, c: c1, key: 'd2' },
        { s: s2, c: c2, key: 'd3' },
      ])
      const art = ACC[s1.id]
      return {
        prompt: it ? `Tocca ${the(s1.id)} ${s1.it} ${itAdj(c1.it, IT_F.has(s1.id))}!` : `Tippe auf ${art} ${deAdj(c1.de, art)} ${s1.de}!`,
        options: items.map((o) => ({
          key: o.key,
          node: <Shape shape={o.s.id} color={o.c.hex} />,
          say: it ? `${o.s.it} ${itAdj(o.c.it, IT_F.has(o.s.id))}` : `${deAdjStrong(o.c.de, o.s.id)} ${o.s.de}`,
        })),
        answer: 'target',
        columns: 2,
      }
    })
}

// ---------- school years ----------

const SOLIDS: Record<SolidId, { de: string; it: string; art: string; artIt: string; e: number; k: number; f: number }> = {
  kugel: { de: 'Kugel', it: 'sfera', art: 'die', artIt: 'la', e: 0, k: 0, f: 1 },
  wuerfel: { de: 'Würfel', it: 'cubo', art: 'der', artIt: 'il', e: 8, k: 12, f: 6 },
  quader: { de: 'Quader', it: 'parallelepipedo', art: 'der', artIt: 'il', e: 8, k: 12, f: 6 },
  zylinder: { de: 'Zylinder', it: 'cilindro', art: 'der', artIt: 'il', e: 0, k: 2, f: 3 },
  kegel: { de: 'Kegel', it: 'cono', art: 'der', artIt: 'il', e: 1, k: 1, f: 2 },
  pyramide: { de: 'Pyramide', it: 'piramide', art: 'die', artIt: 'la', e: 5, k: 8, f: 5 },
}
const SOLID_IDS = Object.keys(SOLIDS) as SolidId[]
const solidName = (id: SolidId) => t(SOLIDS[id].de, SOLIDS[id].it.charAt(0).toUpperCase() + SOLIDS[id].it.slice(1))
/** everyday things and the solid they look like */
const THINGS: [string, SolidId][] = [['⚽', 'kugel'], ['🌍', 'kugel'], ['🍊', 'kugel'], ['🎲', 'wuerfel'], ['🧊', 'wuerfel'], ['🧱', 'quader'], ['📕', 'quader'], ['🥫', 'zylinder'], ['🔋', 'zylinder'], ['🛢️', 'zylinder'], ['🍦', 'kegel']]

const DAT: Record<string, string> = { der: 'dem', die: 'der', das: 'dem' }

/** four pictures in a square: what is above / below / left / right of one of them? */
function position(): Round {
  const cells = pickN(NOUNS, 4)
  const [a, b, c, d] = cells // a b on top, c d below
  const [word, next, where] = pick<[Noun, Noun, 'l' | 'r' | 'u' | 'o']>([[a, b, 'r'], [b, a, 'l'], [a, c, 'u'], [c, a, 'o'], [c, d, 'r'], [d, c, 'l'], [b, d, 'u'], [d, b, 'o']])
  const name = (x: Noun) => t(x.de, x.it)
  const ofIt = itDel(word).endsWith("'") ? itDel(word) + word.it : `${itDel(word)} ${word.it}`
  const theIt = itDef(word).endsWith("'") ? itDef(word) + word.it : `${itDef(word)} ${word.it}`
  return {
    prompt: t(
      `Was ist ${{ l: 'links neben', r: 'rechts neben', u: 'unter', o: 'über' }[where]} ${DAT[word.art]} ${deOblique(word)}?`,
      `Cosa c'è ${{ l: `a sinistra ${ofIt}`, r: `a destra ${ofIt}`, u: `sotto ${theIt}`, o: `sopra ${theIt}` }[where]}?`,
    ),
    visual: (
      <div className="pos-grid" aria-hidden>
        {cells.map((x) => (
          <span key={x.de}>{x.emoji}</span>
        ))}
      </div>
    ),
    options: shuffle(cells.filter((x) => x !== word)).map((x) => ({ key: x.de, node: <span className="emoji-opt">{x.emoji}</span>, say: name(x) })),
    answer: next.de,
    columns: 3,
  }
}

const solidOption = (id: SolidId) => ({
  key: id,
  node: (
    <span className="pic-opt">
      <Solid id={id} size={76} />
      <span className="pic-label">{solidName(id)}</span>
    </span>
  ),
  say: solidName(id),
})

function solidCount(item: string): Round {
  const [id, what] = item.split(':') as [SolidId, 'e' | 'k' | 'f']
  const x = SOLIDS[id]
  const names = { e: ['Ecken', 'vertici', 'Quanti'], k: ['Kanten', 'spigoli', 'Quanti'], f: ['Flächen', 'facce', 'Quante'] }[what]
  const n = x[what]
  return {
    prompt: t(`Wie viele ${names[0]} hat ${x.art} ${x.de}?`, `${names[2]} ${names[1]} ha ${x.artIt} ${x.it}?`),
    item,
    visual: <Solid id={id} size={150} />,
    options: numberOptions(withWrong(n, 4, [1, 2, 4], 0, 14)),
    answer: String(n),
    columns: 2,
  }
}

const AXES: [string, number][] = [['quadrat', 4], ['rechteck', 2], ['dreieck', 3], ['herz', 1], ['fuenfeck', 5], ['sechseck', 6]]
/** 1. Klasse: corners and positions. 2. Klasse: solids. 3. Klasse: area, perimeter, symmetry. */
const school: Builder = (level, { focus, count = 6 }) => {
  const f = focus ?? []
  switch (level) {
    case 4:
      return drawUnique(count, (i) => POLY.find((p) => p.id === f[i]) ?? pick(POLY), (p) => p.id).map((p): Round => ({
        prompt: t('Wie viele Ecken hat diese Form?', 'Quanti angoli ha questa figura?'),
        item: p.id,
        visual: <Poly id={p.id} size={140} />,
        options: numberOptions(withWrong(p.n, 4, [1, 2, 3], 0, 7)),
        answer: String(p.n),
        columns: 2,
      }))
    case 5:
      return drawUnique(count, (i) => POLY.find((p) => p.id === f[i]) ?? pick(POLY), (p) => p.id).map((p): Round => {
        const name = t(p.de, p.it)
        return {
          prompt: p.n ? t(`Welche Form hat ${p.n} Ecken?`, `Quale figura ha ${p.n} angoli?`) : t('Welche Form hat keine Ecken?', 'Quale figura non ha angoli?'),
          item: p.id,
          options: shuffle([p, ...pickN(POLY.filter((x) => x.n !== p.n && !(x.id === 'rechteck')), 3)]).map((x) => ({ key: x.id, node: <Poly id={x.id} size={84} />, say: t(x.de, x.it) })),
          answer: p.id,
          fact: t(`Das ist ein ${p.de}.`, `È un ${name.toLowerCase()}.`),
          columns: 2,
        }
      })
    case 6:
      return Array.from({ length: count }, position)
    case 7:
      return drawUnique(count, (i) => THINGS.find((x) => x[0] === f[i]) ?? pick(THINGS), (x) => x[0]).map(([emoji, id]): Round => ({
        prompt: t('Welcher Körper passt zu diesem Ding?', 'A quale solido assomiglia?'),
        item: emoji,
        visual: <div className="word-emoji">{emoji}</div>,
        options: shuffle([id, ...pickN(SOLID_IDS, 3, (x) => x === id || (id === 'wuerfel' && x === 'quader') || (id === 'quader' && x === 'wuerfel'))]).map(solidOption),
        answer: id,
        columns: 2,
      }))
    case 8:
      return drawUnique(count, (i) => SOLID_IDS.find((x) => x === f[i]) ?? pick(SOLID_IDS), (x) => x).map((id): Round => ({
        prompt: t('Wie heißt dieser Körper?', 'Come si chiama questo solido?'),
        item: id,
        visual: <Solid id={id} size={150} />,
        options: shuffle([id, ...pickN(SOLID_IDS, 3, (x) => x === id)]).map((x) => ({ key: x, node: <span className={'text-opt' + (solidName(x).length > 10 ? ' long' : '')}>{solidName(x)}</span>, say: solidName(x) })),
        answer: id,
        columns: 2,
      }))
    case 9:
      return drawUnique(count, (i) => f[i] ?? pick(['kugel:e', ...['wuerfel', 'quader', 'pyramide'].flatMap((x) => [`${x}:e`, `${x}:k`, `${x}:f`])]), (x) => x).map(solidCount)
    case 10:
      return drawUnique(count, (i) => f[i] ?? `${randInt(3, 8)}x${randInt(2, 6)}x${pick([0, 1])}`, (x) => x).map((item): Round => {
        const [w, h, cut] = item.split('x').map(Number)
        const n = w * h - cut
        return {
          prompt: t('Wie viele Kästchen ist die Fläche groß?', 'Di quanti quadretti è la superficie?'),
          item,
          visual: <Squares w={w} h={h} cut={cut} />,
          options: numberOptions(withWrong(n, 4, [1, w, h, 2], 1)),
          answer: String(n),
          columns: 2,
        }
      })
    case 11:
      return drawUnique(count, (i) => f[i] ?? `${randInt(3, 12)}x${randInt(2, 9)}`, (x) => x).map((item): Round => {
        const [w, h] = item.split('x').map(Number)
        const n = 2 * (w + h)
        const wrong = [w + h, w * h, n + 2, n - 2, 2 * w + h].filter((x) => x !== n)
        return {
          prompt: t('Wie lang ist der Rand einmal ringsherum? Das ist der Umfang.', 'Quanto è lungo tutto il bordo? È il perimetro.'),
          item,
          visual: <Sides w={w} h={h} unit="cm" />,
          options: numberOptions(shuffle([n, ...shuffle([...new Set(wrong)]).slice(0, 3)]), (x) => `${x} cm`, (x) => t(`${x} Zentimeter`, `${x} centimetri`)),
          answer: String(n),
          columns: 2,
        }
      })
    default: {
      const axes = (id: string): Round => {
        const n = AXES.find((x) => x[0] === id)![1]
        return {
          prompt: t('Wie viele Spiegelachsen hat diese Figur?', 'Quanti assi di simmetria ha questa figura?'),
          item: `s:${id}`,
          visual: <AxisShape id={id} />,
          options: numberOptions(withWrong(n, 4, [1, 2, 3], 0, 8)),
          answer: String(n),
          columns: 2,
        }
      }
      const area = (size: string): Round => {
        const [w, h] = size.split('x').map(Number)
        const n = w * h
        const wrong = [w + h, 2 * (w + h), n + w, n - w, n + 1].filter((x) => x !== n && x > 0)
        return {
          prompt: t('Wie viele Quadratmeter hat dieses Zimmer?', 'Quanti metri quadrati ha questa stanza?'),
          item: `a:${size}`,
          visual: <Sides w={w} h={h} unit="m" />,
          options: numberOptions(shuffle([n, ...shuffle([...new Set(wrong)]).slice(0, 3)]), (x) => `${x} m²`, (x) => t(`${x} Quadratmeter`, `${x} metri quadrati`)),
          answer: String(n),
          columns: 2,
        }
      }
      const fresh = shuffle([...pickN(AXES, Math.ceil(count / 2)).map(([id]) => `s:${id}`), ...drawUnique(Math.floor(count / 2), () => `a:${randInt(3, 9)}x${randInt(2, 9)}`, (x) => x)])
      return [...f, ...fresh.filter((x) => !f.includes(x))].slice(0, count).map((x) => (x.startsWith('s:') ? axes : area)(x.slice(2)))
    }
  }
}

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : school)(level, ctx)
