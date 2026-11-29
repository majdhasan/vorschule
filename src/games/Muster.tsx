import type { Round } from '../components/ChoiceGame'
import { WORDS } from '../data/words'
import { coin, pick, pickN, randInt, shuffle } from '../lib/util'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'
import { t } from '../lib/i18n'

const PATTERNS: Record<number, string[]> = {
  1: ['ABAB', 'ABAB', 'AABB'],
  2: ['ABC', 'AABB', 'ABB'],
  3: ['ABCD', 'ABB', 'AAB', 'ABCC'],
}

const preschool: Builder = (level, { count = 6 }) =>
  Array.from({ length: count }, (): Round => {
    const pat = pick(PATTERNS[level])
    const distinct = Array.from(new Set(pat.split('')))
    const symbols = pickN(WORDS, distinct.length + 1).map((w) => w.emoji)
    const map: Record<string, string> = {}
    distinct.forEach((l, i) => (map[l] = symbols[i]))
    const shown = level === 1 ? 5 : level === 2 ? 6 : 7
    const seq = Array.from({ length: shown + 1 }, (_, i) => map[pat[i % pat.length]])
    const answer = seq[shown]
    const opts = shuffle([...new Set([answer, ...symbols])]).slice(0, level === 3 ? 4 : 3)
    if (!opts.includes(answer)) opts[0] = answer
    return {
      prompt: t('Was kommt als Nächstes?', 'Cosa viene dopo?'),
      visual: (
        <div className="pattern" style={{ ['--n' as string]: shown + 1 } as React.CSSProperties}>
          {seq.slice(0, shown).map((s, i) => (
            <span key={i} className="pattern-item">{s}</span>
          ))}
          <span className="pattern-item q">❓</span>
        </div>
      ),
      options: shuffle(opts).map((o) => ({ key: o, node: <span className="emoji-opt">{o}</span> })),
      answer,
      columns: opts.length,
    }
  })

/** n numbers from `start`, each one made from the one before. */
const row = (start: number, n: number, next: (x: number, i: number) => number) => Array.from({ length: n - 1 }).reduce<number[]>((a, _, i) => [...a, next(a[i], i)], [start])
const up = (start: number, d: number) => row(start, 5, (x) => x + d)
const down = (start: number, d: number) => row(start, 5, (x) => x - d)
/** two steps in turn: +a, -b, +a, … */
const zigzag = (start: number, a: number, b: number) => row(start, 6, (x, i) => (i % 2 ? x - b : x + a))

/** Number sequences; every row is the shown numbers plus the one that is asked for. */
const SEQ: Record<number, () => number[]> = {
  4: () => pick([() => up(randInt(1, 15), 1), () => up(randInt(1, 11), 2), () => down(randInt(6, 20), 1)])(),
  5: () => pick([() => down(randInt(10, 20), 2), () => up(randInt(1, 8), 3), () => up(0, 5), () => up(randInt(1, 12), 2)])(),
  6: () => pick([() => down(randInt(13, 20), 3), () => up(randInt(0, 4), 4), () => row(1, 5, (x) => x * 2), () => zigzag(randInt(4, 10), 3, 1)])(),
  7: () => pick([() => up(5 * randInt(0, 14), 5), () => up(10 * randInt(0, 5) + randInt(0, 9), 10), () => down(10 * randInt(5, 9) + randInt(0, 9), 10), () => down(5 * randInt(5, 20), 5)])(),
  8: () => pick([() => up(randInt(10, 80), 3), () => up(randInt(1, 60), 4), () => down(randInt(50, 99), 4), () => up(randInt(0, 10), 20), () => down(randInt(40, 99), 3)])(),
  9: () => pick([() => up(6 * randInt(0, 4), 6), () => up(7 * randInt(0, 4), 7), () => up(9 * randInt(0, 4), 9), () => row(3, 6, (x) => x * 2), () => zigzag(randInt(10, 60), 10, 2)])(),
  10: () => pick([() => up(25 * randInt(0, 20), 25), () => up(50 * randInt(0, 14), 50), () => down(100 * randInt(5, 9) + randInt(0, 9) * 10, 100), () => up(100 * randInt(0, 5) + randInt(1, 99), 100)])(),
  11: () => pick([() => up(randInt(110, 700), 20), () => down(10 * randInt(30, 90), 30), () => row(800, 5, (x) => x / 2), () => row(pick([5, 10, 25]), 5, (x) => x * 2), () => up(125 * randInt(0, 2), 125)])(),
  12: () => pick([() => Array.from({ length: 5 }, (_, i) => (i + 1) ** 2), () => row(1, 5, (x) => x * 3), () => zigzag(randInt(50, 300), 50, 10), () => row(randInt(1, 9), 5, (x, i) => x + i + 1), () => down(1000, pick([125, 75, 40]))])(),
}

const school: Builder = (level, { count = 6 }) =>
  Array.from({ length: count }, (): Round => {
    const seq = SEQ[level]()
    const answer = seq[seq.length - 1]
    const shown = seq.slice(0, -1)
    const d = Math.max(1, Math.abs(answer - shown[shown.length - 1]))
    const say = shown.join(', ')
    return {
      prompt: t('Wie geht die Zahlenreihe weiter?', 'Come continua la serie di numeri?'),
      say: `${t('Wie geht die Zahlenreihe weiter?', 'Come continua la serie di numeri?')} ${say}`,
      visual: (
        <div className="pattern numbers">
          {shown.map((s, i) => (
            <span key={i} className="pattern-item">{s}</span>
          ))}
          <span className="pattern-item q">?</span>
        </div>
      ),
      options: numberOptions(withWrong(answer, 4, [d, 1, coin() ? 2 : 10, level > 6 ? 10 : 3], 0)),
      answer: String(answer),
      columns: 2,
    }
  })

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : school)(level, ctx)
