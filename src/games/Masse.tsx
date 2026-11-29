import type { Round } from '../components/ChoiceGame'
import { count as many, t } from '../lib/i18n'
import { drawUnique, pick, randInt, shuffle } from '../lib/util'
import { Equation, Ruler } from '../components/SchoolArt'
import { numberOptions, textOption, withWrong } from './options'
import { ESTIMATES, type Estimate } from '../data/school/measures'
import { pickFocus, type Builder } from './types'

/** [one, many] in German and Italian, for the voice and the question */
const UNIT: Record<string, { one: [string, string]; many: [string, string] }> = {
  mm: { one: ['ein Millimeter', 'un millimetro'], many: ['Millimeter', 'millimetri'] },
  cm: { one: ['ein Zentimeter', 'un centimetro'], many: ['Zentimeter', 'centimetri'] },
  m: { one: ['ein Meter', 'un metro'], many: ['Meter', 'metri'] },
  km: { one: ['ein Kilometer', 'un chilometro'], many: ['Kilometer', 'chilometri'] },
  g: { one: ['ein Gramm', 'un grammo'], many: ['Gramm', 'grammi'] },
  kg: { one: ['ein Kilogramm', 'un chilogrammo'], many: ['Kilogramm', 'chilogrammi'] },
  t: { one: ['eine Tonne', 'una tonnellata'], many: ['Tonnen', 'tonnellate'] },
  ml: { one: ['ein Milliliter', 'un millilitro'], many: ['Milliliter', 'millilitri'] },
  l: { one: ['ein Liter', 'un litro'], many: ['Liter', 'litri'] },
  s: { one: ['eine Sekunde', 'un secondo'], many: ['Sekunden', 'secondi'] },
  min: { one: ['eine Minute', 'un minuto'], many: ['Minuten', 'minuti'] },
  h: { one: ['eine Stunde', "un'ora"], many: ['Stunden', 'ore'] },
}
const FEM = new Set(['ore', 'tonnellate'])
const amount = (n: number, unit: string) => many(n, UNIT[unit].one, UNIT[unit].many)
const unitName = (unit: string) => t(...UNIT[unit].many)

/** big unit, small unit, how many small ones make a big one */
const CONVERT: Record<number, [string, string, number][]> = {
  8: [['m', 'cm', 100]],
  9: [['m', 'cm', 100], ['h', 'min', 60]],
  10: [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10]],
  11: [['kg', 'g', 1000], ['t', 'kg', 1000]],
  12: [['l', 'ml', 1000], ['h', 'min', 60], ['min', 's', 60]],
}

const ruler = (item: string): Round => {
  const cm = Number(item.slice(2))
  return {
    prompt: t('Wie lang ist der Stift?', 'Quanto è lunga la matita?'),
    item,
    visual: <Ruler cm={cm} />,
    options: numberOptions(withWrong(cm, 4, [1, 2, 3], 1, 12), (n) => `${n} cm`, (n) => amount(n, 'cm')),
    answer: String(cm),
    columns: 2,
  }
}

const estimate = (e: Estimate): Round => ({
  prompt: t(e.q, e.qIt),
  item: `e:${e.q}`,
  readOptions: true,
  visual: <div className="word-emoji">{e.emoji}</div>,
  options: shuffle(e.options.map((o, i) => ({ o, i }))).map(({ o, i }) => textOption(String(i), `${o[0]} ${o[1]}`, amount(o[0], o[1]))),
  answer: '0',
  columns: 3,
})

// "c:m:cm:100:3:20" = 3 m 20 cm in cm; "r:…" the other way round
function convert(item: string): Round {
  const [kind, big, small, f, n, extra] = item.split(':')
  const [factor, a, b] = [Number(f), Number(n), Number(extra ?? 0)]
  const total = a * factor + b
  const how = (unit: string) => t(`Wie viele ${unitName(unit)}`, `${FEM.has(UNIT[unit].many[1]) ? 'Quante' : 'Quanti'} ${unitName(unit)}`)
  if (kind === 'r') {
    return {
      prompt: t(`${how(big)} sind ${amount(total, small)}?`, `${how(big)} sono ${amount(total, small)}?`),
      item,
      visual: <Equation text={`${total} ${small} = ? ${big}`} />,
      options: numberOptions(withWrong(a, 4, [1, 2, 10], 1), (x) => `${x} ${big}`, (x) => amount(x, big)),
      answer: String(a),
      columns: 2,
    }
  }
  const wrong = [a * 10 + b, a * 100 + b, a * 1000 + b, total + factor, total - factor, a * factor + b * 10].filter((x) => x !== total && x > 0)
  const opts = shuffle([total, ...shuffle([...new Set(wrong)]).slice(0, 3)])
  const left = b ? `${a} ${big} ${b} ${small}` : `${a} ${big}`
  const leftSay = b ? t(`${amount(a, big)} ${b}`, `${amount(a, big)} e ${b}`) : amount(a, big)
  return {
    prompt: a === 1 && !b ? t(`${how(small)} hat ${leftSay}?`, `${how(small)} ci sono in ${leftSay}?`) : t(`${how(small)} sind ${leftSay}?`, `${how(small)} sono ${leftSay}?`),
    item,
    visual: <Equation text={`${left} = ? ${small}`} />,
    options: numberOptions(opts, (x) => `${x} ${small}`, (x) => amount(x, small)),
    answer: String(total),
    columns: 2,
  }
}

function drawConvert(level: number) {
  const [big, small, f] = pick(CONVERT[level])
  const n = randInt(1, level === 8 ? 5 : 9)
  if (level > 8 && randInt(0, 2) === 0) return `r:${big}:${small}:${f}:${n}`
  const extra = level >= 9 && randInt(0, 1) ? (f === 10 ? randInt(1, 9) : f === 60 ? 5 * randInt(1, 11) : f === 100 ? 5 * randInt(1, 19) : 50 * randInt(1, 19)) : 0
  return extra ? `c:${big}:${small}:${f}:${n}:${extra}` : `c:${big}:${small}:${f}:${n}`
}

/** Measuring: estimating, reading a ruler and changing units. */
export const build: Builder = (level, { focus, count = 6 }) => {
  const pool = ESTIMATES.filter((e) => e.level === level)
  const f = focus ?? []
  const fromFocus = f.map((x): Round | null => {
    if (x.startsWith('e:')) {
      const e = ESTIMATES.find((y) => y.q === x.slice(2))
      return e ? estimate(e) : null
    }
    return x.startsWith('l:') ? ruler(x) : convert(x)
  })
  const nEst = level === 7 ? count : Math.min(pool.length, Math.floor(count / 3))
  const est = pickFocus(pool, nEst, (e) => e.q).map(estimate)
  const nRuler = level === 8 ? Math.ceil(count / 3) : 0
  const rulers = drawUnique(nRuler, () => `l:${randInt(2, 12)}`, (x) => x).map(ruler)
  const rest = level === 7 ? [] : drawUnique(Math.max(0, count - est.length - rulers.length), () => drawConvert(level), (x) => x).map(convert)
  return [...fromFocus.filter((r): r is Round => !!r), ...shuffle([...est, ...rulers, ...rest])].slice(0, count)
}
