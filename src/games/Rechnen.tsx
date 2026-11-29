import type { Round } from '../components/ChoiceGame'
import { Dots } from '../components/Emojis'
import { NUMBER_WORDS_DE, NUMBER_WORDS_IT } from '../data/misc'
import { drawUnique, randInt, shuffle, coin, pick } from '../lib/util'
import { t, tr } from '../lib/i18n'
import { Column, Equation, Frame20 } from '../components/SchoolArt'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'

/** '+' and '-' as usual; '_' is "a + ? = b". */
type Sum = { a: number; op: '+' | '-' | '_'; b: number }
const key = (x: Sum) => `${x.a}${x.op}${x.b}`
const parse = (f: string): Sum | null => {
  const m = /^(\d+)([+_-])(\d+)$/.exec(f)
  return m && { a: Number(m[1]), op: m[2] as Sum['op'], b: Number(m[3]) }
}

/** Vorschule: always within 10, always with dots. Minus shows the dots being taken away. */
const preschool: Builder = (level, { focus, count = 6 }) => {
  const MAX = 10
  const fromFocus = (focus ?? []).map(parse).filter((x): x is Sum => !!x)
  const draw = (i: number): Sum => {
    if (fromFocus[i]) return fromFocus[i]
    if (level >= 2 && coin()) {
      const a = randInt(2, MAX)
      return { a, b: randInt(1, a - 1), op: '-' }
    }
    const a = randInt(1, level === 1 ? 5 : MAX - 1)
    return { a, b: randInt(1, (level === 1 ? 6 : MAX) - a), op: '+' }
  }
  return drawUnique(count, draw, key).map((x): Round => {
    const { a, b } = x
    const minus = x.op === '-'
    const res = minus ? a - b : a + b
    const nOpts = level === 3 ? 4 : 3
    const set = new Set([res])
    while (set.size < nOpts) set.add(Math.max(0, Math.min(MAX, res + randInt(-3, 3))))
    const op = minus ? '−' : '+'
    return {
      prompt: t(`Wie viel ist ${a} ${minus ? 'minus' : 'plus'} ${b}?`, `Quanto fa ${a} ${minus ? 'meno' : 'più'} ${b}?`),
      item: key(x),
      visual: (
        <div className="math">
          <div className="math-eq">
            {a} <span className="math-op">{op}</span> {b} <span className="math-op">=</span> <span className="math-q">?</span>
          </div>
          <div className="math-dots">
            {minus ? (
              <Dots n={a} color="#1d6fd1" crossed={b} />
            ) : (
              <>
                <Dots n={a} color="#1d6fd1" />
                <span className="math-op">+</span>
                <Dots n={b} color="#e63946" />
              </>
            )}
          </div>
        </div>
      ),
      options: shuffle([...set]).map((o) => ({ key: String(o), node: <span className="num-opt">{o}</span>, say: tr({ de: NUMBER_WORDS_DE, it: NUMBER_WORDS_IT })[o] })),
      answer: String(res),
      columns: nOpts === 4 ? 2 : 3,
    }
  })
}

const plus = (a: number, b: number): Sum => ({ a, op: '+', b })
const minus = (a: number, b: number): Sum => ({ a, op: '-', b })

/** Tens plus/minus ones without crossing a ten. `tens` = how many tens the first number has. */
function sameTen(tens: number): Sum {
  if (coin()) {
    const e = randInt(0, 8)
    return plus(tens * 10 + e, randInt(1, 9 - e))
  }
  const e = randInt(1, 9)
  return minus(tens * 10 + e, randInt(1, e))
}
const crossTen = (): Sum => {
  if (coin()) {
    const a = randInt(2, 9)
    return plus(a, randInt(11 - a, 9))
  }
  const a = randInt(11, 18)
  return minus(a, randInt(a - 9, 9))
}

/** 1.-3. Klasse: up to 20, 100 and 1000, following the steps of the Berlin curriculum. */
const DRAW: Record<number, () => Sum> = {
  4: () => sameTen(1),
  5: crossTen,
  6: () => {
    if (!coin()) return pick([crossTen, () => sameTen(1)])()
    const a = randInt(2, 12)
    return { a, op: '_', b: randInt(a + 2, 20) }
  },
  7: () => {
    const kind = randInt(0, 2)
    if (kind === 0) return sameTen(randInt(2, 9))
    const e = kind === 1 ? 0 : randInt(1, 9)
    if (coin()) {
      const z = randInt(1, 8)
      return plus(z * 10 + e, 10 * randInt(1, 9 - z))
    }
    const z = randInt(2, 9)
    return minus(z * 10 + e, 10 * randInt(1, z - 1))
  },
  8: () => {
    if (coin()) {
      const e = randInt(2, 9)
      return plus(randInt(1, 8) * 10 + e, randInt(11 - e, 9))
    }
    const e = randInt(0, 8)
    return minus(randInt(2, 9) * 10 + e, randInt(e + 1, 9))
  },
  9: () => {
    if (coin()) {
      const a = randInt(12, 69)
      return plus(a, randInt(12, 99 - a))
    }
    const a = randInt(31, 99)
    return minus(a, randInt(12, a - 11))
  },
  10: () => {
    const kind = randInt(0, 2)
    if (kind === 0) {
      const h = randInt(2, 9)
      return coin() ? plus(100 * (h - 1), 100 * randInt(1, 10 - h)) : minus(100 * h, 100 * randInt(1, h - 1))
    }
    if (kind === 1) return coin() ? plus(10 * randInt(11, 94), 10 * randInt(1, 5)) : minus(10 * randInt(15, 99), 10 * randInt(1, 9))
    return coin() ? plus(randInt(101, 599), 100 * randInt(1, 4)) : minus(randInt(401, 999), 100 * randInt(1, 3))
  },
  11: () => (coin() ? plus(randInt(110, 880), randInt(12, 99)) : minus(randInt(150, 990), randInt(12, 99))),
  12: () => {
    if (coin()) return plus(randInt(120, 580), randInt(110, 400))
    const a = randInt(400, 990)
    return minus(a, randInt(110, a - 60))
  },
}
const STEPS: Record<number, number[]> = { 4: [1, 2, 3, 10], 5: [1, 2, 3], 6: [1, 2, 3], 7: [1, 10, 20], 8: [1, 2, 10], 9: [1, 9, 10, 11], 10: [10, 100, 110, 90], 11: [1, 10, 100], 12: [1, 10, 100, 110] }

const school: Builder = (level, { focus, count = 6 }) => {
  const fromFocus = (focus ?? []).map(parse).filter((x): x is Sum => !!x)
  const max = level <= 6 ? 20 : level <= 9 ? 100 : 1000
  return drawUnique(count, (i) => fromFocus[i] ?? DRAW[level](), key).map((x): Round => {
    const { a, op, b } = x
    const res = op === '+' ? a + b : op === '-' ? a - b : b - a
    const sign = op === '-' ? '−' : '+'
    return {
      prompt:
        op === '_'
          ? t(`Welche Zahl fehlt? ${a} plus wie viel ist ${b}?`, `Che numero manca? ${a} più quanto fa ${b}?`)
          : t(`Wie viel ist ${a} ${op === '-' ? 'minus' : 'plus'} ${b}?`, `Quanto fa ${a} ${op === '-' ? 'meno' : 'più'} ${b}?`),
      item: key(x),
      visual:
        level >= 11 ? (
          <Column a={a} b={b} op={sign} />
        ) : (
          <Equation text={op === '_' ? `${a} + ? = ${b}` : `${a} ${sign} ${b} = ?`}>{level <= 5 && <Frame20 a={a} b={b} minus={op === '-'} />}</Equation>
        ),
      options: numberOptions(withWrong(res, 4, STEPS[level], 0, max)),
      answer: String(res),
      columns: 2,
    }
  })
}

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : school)(level, ctx)
