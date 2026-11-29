import type { Round } from '../components/ChoiceGame'
import { Money } from '../components/Money'
import { count, t } from '../lib/i18n'
import { drawUnique, pick, randInt, shuffle } from '../lib/util'
import { Story } from '../components/SchoolArt'
import { withWrong } from './options'
import type { Builder } from './types'

// amounts are in cents everywhere
const eurosSay = (n: number) => count(n, ['ein Euro', 'un euro'], ['Euro', 'euro'])
const centsSay = (n: number) => count(n, ['ein Cent', 'un centesimo'], ['Cent', 'centesimi'])
function say(c: number) {
  const [e, r] = [Math.floor(c / 100), c % 100]
  if (!e) return centsSay(r)
  return r ? t(`${eurosSay(e)} ${r}`, `${eurosSay(e)} e ${r}`) : eurosSay(e)
}
/** "45 ct", "7 €", "3,45 €" */
const show = (c: number) => (c < 100 ? `${c} ct` : c % 100 ? `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €` : `${c / 100} €`)

const options = (values: number[]) => values.map((v) => ({ key: String(v), node: <span className="num-opt small">{show(v)}</span>, say: say(v) }))

/** n coins/notes drawn from `kinds` that stay within max */
function pile(kinds: number[], n: number, max: number) {
  const out: number[] = []
  let left = max
  for (let i = 0; i < n; i++) {
    const ok = kinds.filter((k) => k <= left)
    if (!ok.length) break
    const c = pick(ok)
    out.push(c)
    left -= c
  }
  return out.sort((a, b) => b - a)
}
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)

// things that can be bought: German and Italian with article, emoji, sensible price range in cents
const GOODS: [string, string, string, number, number][] = [
  ['Ein Eis', 'Un gelato', '🍦', 80, 400], ['Ein Brötchen', 'Un panino', '🥖', 30, 350], ['Ein Saft', 'Un succo', '🧃', 80, 400], ['Ein Heft', 'Un quaderno', '📓', 80, 500],
  ['Ein Buch', 'Un libro', '📖', 400, 1900], ['Eine Pizza', 'Una pizza', '🍕', 400, 1300], ['Ein Ball', 'Un pallone', '⚽', 400, 3000], ['Eine Mütze', 'Un berretto', '🧢', 500, 2500],
  ['Ein Spiel', 'Un gioco', '🎲', 900, 4900], ['Ein Rucksack', 'Uno zaino', '🎒', 1500, 9900], ['Ein Teddy', 'Un orsacchiotto', '🧸', 700, 4000],
]
/** a thing that could cost that much (the same one for the same price, so a question can be repeated) */
function good(price: number, not?: (typeof GOODS)[number]) {
  const fit = GOODS.filter((g) => g !== not && price >= g[3] && price <= g[4])
  return fit[Math.round(price / 5) % fit.length] ?? GOODS[9]
}

// item = kind + amounts, e.g. "p:200,50,10" (pile), "c:350:500" (price, paid), "a:120:250" (two prices)
const DRAW: Record<number, () => string> = {
  4: () => `p:${pile([1, 2, 5, 10], randInt(2, 4), 20).join(',')}`,
  5: () => `p:${pile([100, 200, 500, 1000], randInt(2, 4), 2000).join(',')}`,
  6: () => `m:${pile([100, 200, 500], randInt(2, 4), 2000).join(',')}:${pile([100, 200, 500], randInt(2, 4), 2000).join(',')}`,
  7: () => `p:${pile([500, 1000, 2000, 5000, 100, 200], randInt(3, 5), 10000).join(',')}`,
  8: () => `p:${[...pile([100, 200], randInt(1, 3), 900), ...pile([10, 20, 50], randInt(1, 3), 90)].join(',')}`,
  9: () => {
    const paid = pick([1000, 2000, 5000])
    return `c:${100 * randInt(1, paid / 100 - 1)}:${paid}`
  },
  10: () => `p:${[...pile([100, 200, 500], randInt(1, 3), 1900), ...pile([1, 2, 5, 10, 20, 50], randInt(2, 4), 95)].join(',')}`,
  11: () => `a:${randInt(1, 9) * 100 + 10 * randInt(1, 9)}:${randInt(1, 9) * 100 + pick([5, 10, 25, 50, 60, 75, 90])}`,
  12: () => {
    const paid = pick([500, 1000, 2000])
    return `c:${randInt(1, paid / 100 - 1) * 100 + 5 * randInt(1, 19)}:${paid}`
  },
}

function round(item: string, level: number): Round {
  const [kind, x, y] = item.split(':')
  if (kind === 'p') {
    const parts = x.split(',').map(Number)
    const total = sum(parts)
    const steps = total % 100 && total > 100 ? [10, 100, 20, 5] : total < 100 ? [1, 2, 5] : total > 2000 ? [500, 1000, 100] : [100, 200, 500]
    return { prompt: t('Wie viel Geld ist das?', 'Quanti soldi sono?'), item, visual: <Money parts={parts} />, options: options(withWrong(total, 4, steps, 1)), answer: String(total), columns: 2 }
  }
  if (kind === 'm') {
    const [a, b] = [x, y].map((p) => p.split(',').map(Number))
    return {
      prompt: t('Wo ist mehr Geld?', 'Dove ci sono più soldi?'),
      item,
      options: [['a', a], ['b', b]].map(([k, p]) => ({ key: k as string, node: <Money parts={p as number[]} />, say: say(sum(p as number[])) })),
      answer: sum(a) > sum(b) ? 'a' : 'b',
      columns: 2,
    }
  }
  if (kind === 'a') {
    const [a, b] = [Number(x), Number(y)]
    const first = good(a)
    const g = [first, good(b, first)]
    const text = t(`${g[0][0]} kostet ${show(a)}. ${g[1][0]} kostet ${show(b)}.`, `${g[0][1]} costa ${show(a)}. ${g[1][1]} costa ${show(b)}.`)
    return {
      prompt: t('Wie viel kostet beides zusammen?', 'Quanto costano insieme?'),
      say: t(`${g[0][0]} kostet ${say(a)}. ${g[1][0]} kostet ${say(b)}. Wie viel kostet beides zusammen?`, `${g[0][1]} costa ${say(a)}. ${g[1][1]} costa ${say(b)}. Quanto costano insieme?`),
      item,
      visual: <Story title={`${g[0][2]} ${g[1][2]}`}>{text}</Story>,
      options: options(withWrong(a + b, 4, [10, 100, 5, 90], 1)),
      answer: String(a + b),
      columns: 2,
    }
  }
  // change
  const [price, paid] = [Number(x), Number(y)]
  const g = good(price)
  return {
    prompt: t('Wie viel Geld bekommst du zurück?', 'Quanto ricevi di resto?'),
    say: t(`${g[0]} kostet ${say(price)}. Du gibst ${say(paid)}. Wie viel Geld bekommst du zurück?`, `${g[1]} costa ${say(price)}. Tu dai ${say(paid)}. Quanto ricevi di resto?`),
    item,
    visual: <Story title={g[2]}>{t(`${g[0]} kostet ${show(price)}. Du gibst ${show(paid)}.`, `${g[1]} costa ${show(price)}. Tu dai ${show(paid)}.`)}</Story>,
    options: options(withWrong(paid - price, 4, level === 9 ? [100, 200, 1000] : [10, 100, 5, 50], 1)),
    answer: String(paid - price),
    columns: 2,
  }
}

/** Money: counting coins and notes, comparing, adding prices, giving change. */
export const build: Builder = (level, { focus, count: n = 6 }) => {
  const draw = (i: number): string => {
    for (;;) {
      const x = focus?.[i] ?? DRAW[level]()
      const [k, a, b] = x.split(':')
      // two equal piles have no answer
      if (k !== 'm' || sum(a.split(',').map(Number)) !== sum(b.split(',').map(Number))) return x
    }
  }
  return shuffle(drawUnique(n, draw, (x) => x)).map((x) => round(x, level))
}
