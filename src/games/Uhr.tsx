import type { Round } from '../components/ChoiceGame'
import { Clock } from '../components/Clock'
import { NUMBER_WORDS_DE, NUMBER_WORDS_IT } from '../data/misc'
import { getLang, t } from '../lib/i18n'
import { drawUnique, pick, randInt, shuffle } from '../lib/util'
import { Story } from '../components/SchoolArt'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'

const IT = ['', "È l'una", 'Sono le due', 'Sono le tre', 'Sono le quattro', 'Sono le cinque', 'Sono le sei', 'Sono le sette', 'Sono le otto', 'Sono le nove', 'Sono le dieci', 'Sono le undici', 'Sono le dodici']

/** Vorschule: full hours only. Higher levels just mean more choices. */
const preschool: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const hours = drawUnique(count, (i) => Number(focus?.[i]) || randInt(1, 12), String)
  return hours.map((h): Round => {
    const nOpts = level === 1 ? 3 : 4
    const set = new Set([h])
    while (set.size < nOpts) set.add(randInt(1, 12))
    return {
      prompt: it ? 'Che ore sono?' : 'Wie spät ist es?',
      item: String(h),
      readOptions: true,
      visual: <Clock hour={h} minute={0} size={200} />,
      options: shuffle([...set]).map((o) => ({
        key: String(o),
        node: (
          <span className="time-opt">
            {it ? `ore ${o}` : `${o} Uhr`}
            <small>{o}:00</small>
          </span>
        ),
        say: it ? IT[o] : o === 1 ? 'ein Uhr' : `${NUMBER_WORDS_DE[o]} Uhr`,
      })),
      answer: String(h),
      columns: nOpts === 3 ? 3 : 2,
    }
  })
}

const DAY = 24 * 60
/** minutes since midnight → "15:05" */
const hhmm = (m: number) => `${Math.floor((m % DAY) / 60)}:${String(m % 60).padStart(2, '0')}`
const hourDe = (h: number) => (h === 1 ? 'ein' : (NUMBER_WORDS_DE[h] ?? String(h)))
const itHour = (h: number) => (h === 1 ? "l'una" : `le ${NUMBER_WORDS_IT[h] ?? h}`)
const next = (h: number) => (h % 12) + 1

/** Digital reading: "fünfzehn Uhr dreißig" / "le quindici e trenta". */
function sayDigital(m: number) {
  const h = Math.floor((m % DAY) / 60)
  const min = m % 60
  return t(`${hourDe(h)} Uhr${min ? ` ${min}` : ''}`, `${itHour(h)}${min ? ` e ${min}` : ''}`)
}

/** The way people say it on a 12-hour clock: label for the card and words for the voice. */
function spoken(m: number): { label: string; say: string } {
  const h = Math.floor(m / 60) % 12 || 12
  const min = m % 60
  const n = next(h)
  const de = (x: number) => NUMBER_WORDS_DE[x]
  if (min === 0) return { label: t(`${h} Uhr`, `ore ${h}`), say: t(`${hourDe(h)} Uhr`, itHour(h)) }
  if (min === 30) return { label: t(`halb ${n}`, `${itHour(h)} e mezza`), say: t(`halb ${de(n)}`, `${itHour(h)} e mezza`) }
  if (min === 15) return { label: t(`Viertel nach ${h}`, `${itHour(h)} e un quarto`), say: t(`Viertel nach ${de(h)}`, `${itHour(h)} e un quarto`) }
  if (min === 45) return { label: t(`Viertel vor ${n}`, `${itHour(n)} meno un quarto`), say: t(`Viertel vor ${de(n)}`, `${itHour(n)} meno un quarto`) }
  return { label: hhmm(m), say: sayDigital(m) }
}

// item = minutes since midnight, with a letter for the kind of question
const at = (h: number, min: number) => h * 60 + min
const DRAW: Record<number, () => string> = {
  4: () => `a${at(randInt(1, 12), 30)}`,
  5: () => `a${at(randInt(1, 12), pick([0, 30]))}`,
  6: () => `c${at(randInt(1, 12), pick([0, 30]))}`,
  7: () => `a${at(randInt(1, 12), pick([15, 45, 15, 45, 30, 0]))}`,
  8: () => `d${at(randInt(1, 12), 5 * randInt(1, 11))}`,
  9: () => `p${at(randInt(13, 22), pick([0, 15, 30, 45]))}`,
  10: () => `d${at(randInt(1, 12), pick([randInt(1, 4), randInt(6, 29), randInt(31, 59)]))}`,
  11: () => {
    const start = at(randInt(8, 18), pick([0, 5, 10, 15, 20, 30]))
    return `l${start}:${pick([15, 20, 25, 30, 35, 40, 45, 50])}`
  },
  12: () => `e${at(randInt(8, 19), pick([0, 10, 15, 30, 40, 45]))}:${pick([35, 45, 50, 70, 80, 90, 120])}`,
}

const minutesSay = (n: number) => t(`${n} Minuten`, `${n} minuti`)

/** Other times that are easy to mix up with m: an hour or half an hour off, hands swapped. */
function otherTimes(m: number, n: number, step: number) {
  const min12 = (x: number) => ((x - 60 + 720 * 4) % 720) + 60 // 1:00 to 12:59
  const base = m > 780 ? m : min12(m)
  const wrong = new Set<number>()
  for (const d of shuffle([60, -60, step, -step, 120, 60 + step, step * 2, 180])) {
    const x = m > 780 ? Math.min(23 * 60 + 59, base + d) : min12(base + d)
    if (x !== base) wrong.add(x)
  }
  return shuffle([base, ...[...wrong].slice(0, n - 1)])
}

function round(item: string): Round {
  const kind = item[0]
  const [m, len] = item.slice(1).split(':').map(Number)
  const clockPrompt = t('Wie spät ist es?', 'Che ore sono?')
  switch (kind) {
    case 'c': {
      // digital → find the clock face
      const say = spoken(m)
      return {
        prompt: t(`Welche Uhr zeigt ${say.label}?`, `Quale orologio segna ${say.label}?`),
        say: t(`Welche Uhr zeigt ${say.say}?`, `Quale orologio segna ${say.say}?`),
        item,
        visual: <div className="digital">{hhmm(m)}</div>,
        options: otherTimes(m, 4, 30).map((x) => ({ key: String(x), node: <Clock hour={Math.floor(x / 60)} minute={x % 60} size={120} />, say: spoken(x).say })),
        answer: String(m),
        columns: 2,
      }
    }
    case 'p': {
      const [h, min] = [Math.floor(m / 60), m % 60]
      return {
        prompt: t('Es ist Nachmittag oder Abend. Wie spät ist es?', 'È pomeriggio o sera. Che ore sono?'),
        item,
        visual: <Clock hour={h - 12} minute={min} size={200} />,
        options: shuffle([m, m - 60, m + 60 < DAY ? m + 60 : m - 120, m - 180]).map((x) => ({ key: String(x), node: <span className="num-opt small">{hhmm(x)}</span>, say: sayDigital(x) })),
        answer: String(m),
        columns: 2,
      }
    }
    case 'l':
      return {
        prompt: t('Wie viele Minuten sind das?', 'Quanti minuti sono?'),
        say: t(`Von ${sayDigital(m)} bis ${sayDigital(m + len)}: Wie viele Minuten sind das?`, `Dalle ${hhmm(m)} alle ${hhmm(m + len)}: quanti minuti sono?`),
        item,
        visual: <Story>{t(`Von ${hhmm(m)} Uhr bis ${hhmm(m + len)} Uhr`, `Dalle ${hhmm(m)} alle ${hhmm(m + len)}`)}</Story>,
        options: numberOptions(withWrong(len, 4, [5, 10, 15, 20], 5, 60), (n) => `${n} min`, minutesSay),
        answer: String(len),
        columns: 2,
      }
    case 'e': {
      const end = m + len
      return {
        prompt: t('Wann ist der Film zu Ende?', 'A che ora finisce il film?'),
        say: t(`Der Film beginnt um ${sayDigital(m)} und dauert ${len} Minuten. Wann ist er zu Ende?`, `Il film comincia alle ${hhmm(m)} e dura ${len} minuti. A che ora finisce?`),
        item,
        visual: <Story>{t(`Der Film beginnt um ${hhmm(m)} Uhr. Er dauert ${len} Minuten.`, `Il film comincia alle ${hhmm(m)}. Dura ${len} minuti.`)}</Story>,
        options: withWrong(end, 4, [10, 60, 30, 5], m + 5, DAY - 1).map((x) => ({ key: String(x), node: <span className="num-opt small">{hhmm(x)}</span>, say: sayDigital(x) })),
        answer: String(end),
        columns: 2,
      }
    }
    case 'd':
      return {
        prompt: clockPrompt,
        item,
        visual: <Clock hour={Math.floor(m / 60)} minute={m % 60} size={200} />,
        options: otherTimes(m, 4, m % 5 ? 1 : 5).map((x) => ({ key: String(x), node: <span className="num-opt small">{hhmm(x)}</span>, say: sayDigital(x) })),
        answer: String(m),
        columns: 2,
      }
    default:
      return {
        prompt: clockPrompt,
        item,
        visual: <Clock hour={Math.floor(m / 60)} minute={m % 60} size={200} />,
        options: otherTimes(m, 4, 30).map((x) => {
          const o = spoken(x)
          return {
            key: String(x),
            node: (
              <span className="time-opt">
                {o.label}
                <small>{hhmm(x)}</small>
              </span>
            ),
            say: o.say,
          }
        }),
        answer: String(m),
        columns: 2,
      }
  }
}

export const build: Builder = (level, ctx) => {
  if (level <= 3) return preschool(level, ctx)
  return drawUnique(ctx.count ?? 6, (i) => ctx.focus?.[i] ?? DRAW[level](), (x) => x).map(round)
}
