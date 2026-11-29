import type { Round } from '../components/ChoiceGame'
import { Emojis } from '../components/Emojis'
import { WORDS } from '../data/words'
import { pick, pickN, randInt, coin } from '../lib/util'
import { t } from '../lib/i18n'
import type { Builder } from './types'

const preschool: Builder = (level, { count = 6 }) =>
  Array.from({ length: count }, (): Round => {
    const max = level === 1 ? 6 : 10
    const minDiff = level === 3 ? 1 : 2
    const a = randInt(1, max)
    let b = randInt(1, max)
    while (Math.abs(a - b) < minDiff) b = randInt(1, max)
    const [w1, w2] = pickN(WORDS, 2)
    const askMore = level === 1 ? true : coin()
    const answer = askMore ? (a > b ? 'a' : 'b') : a < b ? 'a' : 'b'
    const rowOf = level === 1 ? 3 : 5
    return {
      prompt: askMore ? t('Wo sind mehr?', 'Dove ce ne sono di più?') : t('Wo sind weniger?', 'Dove ce ne sono di meno?'),
      options: [
        { key: 'a', node: <Emojis emoji={w1.emoji} n={a} size={26} rowOf={rowOf} />, say: String(a) },
        { key: 'b', node: <Emojis emoji={w2.emoji} n={b} size={26} rowOf={rowOf} />, say: String(b) },
      ],
      answer,
      columns: 2,
    }
  })

/** One side of a comparison: what is shown, what is said and what it is worth. */
type Side = { text: string; say: string; v: number }
const num = (n: number): Side => ({ text: String(n), say: String(n), v: n })
const sum = (a: number, b: number): Side => ({ text: `${a} + ${b}`, say: t(`${a} plus ${b}`, `${a} più ${b}`), v: a + b })
const diff = (a: number, b: number): Side => ({ text: `${a} − ${b}`, say: t(`${a} minus ${b}`, `${a} meno ${b}`), v: a - b })
const times = (a: number, b: number): Side => ({ text: t(`${a} · ${b}`, `${a} × ${b}`), say: t(`${a} mal ${b}`, `${a} per ${b}`), v: a * b })
const meter = (m: number, cm: number): Side => ({ text: `${m} m ${cm} cm`, say: t(`${m} Meter ${cm}`, `${m} metri e ${cm}`), v: m * 100 + cm })
const centi = (cm: number): Side => ({ text: `${cm} cm`, say: t(`${cm} Zentimeter`, `${cm} centimetri`), v: cm })
const euro = (e: number, c: number): Side => ({ text: `${e},${String(c).padStart(2, '0')} €`, say: t(`${e} Euro ${c}`, `${e} euro e ${c}`), v: e * 100 + c })
const cent = (c: number): Side => ({ text: `${c} ct`, say: t(`${c} Cent`, `${c} centesimi`), v: c })
/** a number close to v, sometimes the same */
const close = (v: number, d: number) => Math.max(1, v + pick([0, randInt(1, d), -randInt(1, d)]))
const swap = (n: number) => Number(String(n).split('').reverse().join(''))

const PAIR: Record<number, () => [Side, Side]> = {
  4: () => {
    const a = randInt(1, 20)
    return [num(a), num(Math.min(20, close(a, 4)))]
  },
  5: () => {
    const a = randInt(2, 10)
    const b = randInt(1, 9)
    return [sum(a, b), num(close(a + b, 2))]
  },
  6: () => {
    const a = randInt(4, 12)
    const b = randInt(2, 8)
    return coin() ? [sum(a, b), sum(a + pick([-1, 0, 1]), b + pick([-1, 0, 1]))] : [diff(a + b, b), num(close(a, 2))]
  },
  7: () => {
    const a = randInt(1, 9) * 10 + randInt(1, 9)
    return [num(a), num(coin() ? swap(a) : Math.min(100, close(a, 11)))]
  },
  8: () => {
    const a = randInt(20, 80)
    const b = randInt(3, 15)
    return coin() ? [sum(a, b), num(close(a + b, 3))] : [diff(a, b), num(close(a - b, 3))]
  },
  9: () => {
    const a = randInt(2, 10)
    const b = pick([2, 5, 10])
    return [times(a, b), num(close(a * b, 3))]
  },
  10: () => {
    const a = randInt(1, 9) * 100 + randInt(0, 9) * 10 + randInt(1, 9)
    return [num(a), num(coin() ? swap(a) : Math.min(1000, close(a, 30)))]
  },
  11: () => {
    if (coin()) {
      const m = randInt(2, 9)
      const cm = pick([5, 20, 50, 80])
      return [meter(m, cm), centi(pick([m * 100 + cm, m * 100 + cm * 10, m * 10 + cm, m * 100 + cm + 10]))]
    }
    const e = randInt(2, 9)
    const c = pick([5, 20, 50, 80])
    return [euro(e, c), cent(pick([e * 100 + c, e * 100 + c * 10, e * 10 + c, e * 100 + c - 5]))]
  },
  12: () => {
    const a = randInt(3, 9)
    const b = randInt(3, 9)
    return coin() ? [times(a, b), times(a + 1, Math.max(2, b - 1))] : [times(a, b), num(close(a * b, 4))]
  },
}

const REL = { '<': ['ist kleiner als', 'è minore di'], '=': ['ist gleich', 'è uguale a'], '>': ['ist größer als', 'è maggiore di'] } as const

/** 1.-3. Klasse: <, > or = between numbers, sums, lengths and prices. */
const school: Builder = (level, { count = 6 }) =>
  Array.from({ length: count }, (): Round => {
    const pair = PAIR[level]()
    const [l, r] = coin() ? pair : [pair[1], pair[0]]
    return {
      prompt: t('Kleiner, größer oder gleich? Welches Zeichen passt?', 'Minore, maggiore o uguale? Quale segno va bene?'),
      visual: (
        <div className={'compare' + ((l.text + r.text).length > 8 ? ' long' : '')}>
          <span>{l.text}</span>
          <span className="compare-gap">?</span>
          <span>{r.text}</span>
        </div>
      ),
      options: (['<', '=', '>'] as const).map((s) => ({ key: s, node: <span className="num-opt">{s}</span>, say: `${l.say} ${t(REL[s][0], REL[s][1])} ${r.say}` })),
      answer: l.v < r.v ? '<' : l.v > r.v ? '>' : '=',
      columns: 3,
    }
  })

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : school)(level, ctx)
