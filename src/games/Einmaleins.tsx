import type { Round } from '../components/ChoiceGame'
import { coin, drawUnique, pick, randInt } from '../lib/util'
import { t } from '../lib/i18n'
import { DotArray, Equation } from '../components/SchoolArt'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'

// item: "3x5" (3·5), "15:3", "3_15" (3·?=15), "3x50"
const DRAW: Record<number, () => string> = {
  7: () => `${randInt(1, 10)}x${pick([2, 10])}`,
  8: () => `${randInt(2, 10)}x${pick([5, 5, 2, 10])}`,
  9: () => `${randInt(2, 10)}x${pick([3, 4, 5])}`,
  10: () => `${randInt(2, 10)}x${randInt(3, 9)}`,
  11: () => {
    const [a, b] = [randInt(2, 10), randInt(2, 9)]
    return `${a * b}:${b}`
  },
  12: () => {
    const [a, b] = [randInt(2, 9), randInt(3, 9)]
    return pick([`${a}_${a * b}`, `${a}x${b * 10}`, `${a * b * 10}:${b}`])
  },
}

function round(item: string, level: number): Round {
  const [, as, op, bs] = /^(\d+)([x:_])(\d+)$/.exec(item)!
  const [a, b] = [Number(as), Number(bs)]
  const res = op === 'x' ? a * b : op === ':' ? a / b : b / a
  const mul = t('·', '×')
  const tens = res >= 100 || b >= 20
  const steps = op === 'x' ? [b, a, b * 2, tens ? 10 : 1] : tens && res >= 20 ? [10, 20, 5] : [1, 2, 3]
  return {
    prompt:
      op === 'x'
        ? t(`Wie viel ist ${a === 1 ? 'ein' : a} mal ${b}?`, `Quanto fa ${a} per ${b}?`)
        : op === ':'
          ? t(`Wie viel ist ${a} geteilt durch ${b}?`, `Quanto fa ${a} diviso ${b}?`)
          : t(`Welche Zahl fehlt? ${a} mal wie viel ist ${b}?`, `Che numero manca? ${a} per quanto fa ${b}?`),
    item,
    visual: <Equation text={op === 'x' ? `${a} ${mul} ${b} = ?` : op === ':' ? `${a} : ${b} = ?` : `${a} ${mul} ? = ${b}`}>{op === 'x' && level <= 9 && <DotArray rows={a} cols={b} />}</Equation>,
    options: numberOptions(withWrong(res, 4, steps, 1)),
    answer: String(res),
    columns: 2,
  }
}

/** Times tables: first the easy ones with dot pictures, then all of them, division and tens. */
export const build: Builder = (level, { focus, count = 6 }) =>
  drawUnique(
    count,
    (i) => {
      if (focus?.[i]) return focus[i]
      const x = DRAW[level]()
      const m = level <= 9 && coin() ? /^(\d+)x(\d+)$/.exec(x) : null
      // swapped facts (5·3 as well as 3·5) belong to the same table
      return m ? `${m[2]}x${m[1]}` : x
    },
    (x) => x,
  ).map((x) => round(x, level))
