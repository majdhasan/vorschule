import type { Round } from '../components/ChoiceGame'
import { SEASONS, WEEKDAYS } from '../data/misc'
import { MONTHS, TIME_FACTS, type TimeFact } from '../data/school/time'
import { rowOption, textOption } from './options'
import { speak } from '../lib/speech'
import { cap, getLang, t } from '../lib/i18n'
import { pickN, shuffle, coin, range } from '../lib/util'
import type { Builder } from './types'

type Daily = { q: string; qIt: string; a: [string, string, string]; d: [string, string, string][] }
// [German label = stable key, Italian label, emoji]
const DAILY: Daily[] = [
  { q: 'Was machst du morgens als Erstes?', qIt: 'Cosa fai per prima cosa al mattino?', a: ['Aufstehen', 'Mi alzo', '🛏️'], d: [['Schlafen gehen', 'Vado a dormire', '😴'], ['Abendessen', 'Ceno', '🍽️']] },
  { q: 'Womit putzt du deine Zähne?', qIt: 'Con cosa ti lavi i denti?', a: ['Zahnbürste', 'Lo spazzolino', '🪥'], d: [['Löffel', 'Il cucchiaio', '🥄'], ['Kamm', 'Il pettine', '💇']] },
  { q: 'Was scheint am Tag am Himmel?', qIt: 'Cosa splende nel cielo di giorno?', a: ['Sonne', 'Il sole', '☀️'], d: [['Mond', 'La luna', '🌙'], ['Sterne', 'Le stelle', '⭐']] },
  { q: 'Was siehst du nachts am Himmel?', qIt: 'Cosa vedi nel cielo di notte?', a: ['Mond', 'La luna', '🌙'], d: [['Sonne', 'Il sole', '☀️'], ['Regenbogen', "L'arcobaleno", '🌈']] },
  { q: 'Was isst du morgens?', qIt: 'Cosa mangi al mattino?', a: ['Frühstück', 'La colazione', '🥣'], d: [['Abendessen', 'La cena', '🍝'], ['Geburtstagstorte', 'La torta di compleanno', '🎂']] },
  { q: 'Welche Tage sind Wochenende?', qIt: 'Quali giorni sono il fine settimana?', a: ['Samstag und Sonntag', 'Sabato e domenica', '🎉'], d: [['Montag und Dienstag', 'Lunedì e martedì', '🏫'], ['Mittwoch', 'Mercoledì', '📅']] },
]

const dayName = (w: (typeof WEEKDAYS)[number]) => (getLang() === 'it' ? cap(w.it) : w.de)
const sayWeek = () => speak(WEEKDAYS.map(dayName).join(', '))

function weekday(i: number, after: boolean): Round {
  const it = getLang() === 'it'
  const ans = WEEKDAYS[(i + (after ? 1 : 6)) % 7]
  const d = pickN(WEEKDAYS, 2, (w) => w.de === ans.de || w.de === WEEKDAYS[i].de)
  return {
    prompt: it ? `Quale giorno viene ${after ? 'dopo' : 'prima di'} ${WEEKDAYS[i].it}?` : `Welcher Tag kommt ${after ? 'nach' : 'vor'} ${WEEKDAYS[i].de}?`,
    readOptions: true,
    item: `wd:${i}:${after ? 'n' : 'v'}`,
    visual: (
      <button className="week" onClick={sayWeek} aria-label={t('Wochentage anhören', 'Ascolta i giorni della settimana')}>
        {WEEKDAYS.map((w) => (
          <span key={w.de} className={'week-day' + (w.de === WEEKDAYS[i].de ? ' hl' : '')}>
            {w.emoji}
          </span>
        ))}
        <span className="week-say">🔊</span>
      </button>
    ),
    options: shuffle([ans, ...d]).map((w) => ({ key: w.de, node: <span className="row-opt"><span className="row-emoji">{w.emoji}</span><span className="row-label">{dayName(w)}</span></span>, say: dayName(w), wide: true })),
    answer: ans.de,
    columns: 1,
  }
}

function season(s: (typeof SEASONS)[number]): Round {
  const it = getLang() === 'it'
  const name = (x: (typeof SEASONS)[number]) => (it ? cap(x.it) : x.de)
  return {
    prompt: it ? `${s.hintIt} Quale stagione è?` : `${s.hint} Welche Jahreszeit ist das?`,
    readOptions: true,
    item: `s:${s.de}`,
    options: shuffle(SEASONS).map((x) => ({ key: x.de, node: <span className="pic-opt"><span className="emoji-opt">{x.emoji}</span><span className="pic-label">{name(x)}</span></span>, say: name(x) })),
    answer: s.de,
    columns: 2,
  }
}

function daily(q: Daily): Round {
  const it = getLang() === 'it'
  return {
    prompt: it ? q.qIt : q.q,
    readOptions: true,
    item: `d:${q.q}`,
    options: shuffle([q.a, ...q.d]).map(([de, itl, e]) => {
      const label = it ? itl : de
      return { key: de, node: <span className="row-opt"><span className="row-emoji">{e}</span><span className="row-label">{label}</span></span>, say: label, wide: true }
    }),
    answer: q.a[0],
    columns: 1,
  }
}

const monthName = (i: number) => (getLang() === 'it' ? cap(MONTHS[i].it) : MONTHS[i].de)

/** month after / before another one */
function month(i: number, after: boolean): Round {
  const it = getLang() === 'it'
  const ans = (i + (after ? 1 : 11)) % 12
  const d = pickN(range(12), 2, (m) => m === ans || m === i)
  return {
    prompt: it ? `Quale mese viene ${after ? 'dopo' : 'prima di'} ${MONTHS[i].it}?` : `Welcher Monat kommt ${after ? 'nach dem' : 'vor dem'} ${MONTHS[i].de}?`,
    readOptions: true,
    item: `mo:${i}:${after ? 'n' : 'v'}`,
    options: shuffle([ans, ...d]).map((m) => rowOption(String(m), `${MONTHS[m].emoji} ${monthName(m)}`, monthName(m))),
    answer: String(ans),
    columns: 1,
  }
}

/** today is X – what was yesterday, what is tomorrow / the day after tomorrow? */
function nearDay(i: number, off: number): Round {
  const it = getLang() === 'it'
  const ans = (i + off + 7) % 7
  const word = { '-2': ['vorgestern', "l'altro ieri"], '-1': ['gestern', 'ieri'], '1': ['morgen', 'domani'], '2': ['übermorgen', 'dopodomani'] }[String(off)]!
  return {
    prompt: it ? `Oggi è ${WEEKDAYS[i].it}. Che giorno ${off < 0 ? 'era' : 'è'} ${word[1]}?` : `Heute ist ${WEEKDAYS[i].de}. Welcher Tag ${off < 0 ? 'war' : 'ist'} ${word[0]}?`,
    item: `nd:${i}:${off}`,
    options: shuffle([ans, ...pickN(range(7), 2, (d) => d === ans || d === i)]).map((d) => rowOption(String(d), dayName(WEEKDAYS[d]), dayName(WEEKDAYS[d]))),
    answer: String(ans),
    columns: 1,
  }
}

/** "the fifth month" – from the number of a month to its name */
function monthNumber(i: number): Round {
  const it = getLang() === 'it'
  const ORD = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte', 'elfte', 'zwölfte']
  const ORD_IT = ['primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono', 'decimo', 'undicesimo', 'dodicesimo']
  return {
    prompt: it ? `Come si chiama il ${ORD_IT[i]} mese dell'anno?` : `Wie heißt der ${ORD[i]} Monat im Jahr?`,
    item: `mn:${i}`,
    options: shuffle([i, ...pickN(range(12), 2, (m) => m === i)]).map((m) => rowOption(String(m), monthName(m), monthName(m))),
    answer: String(i),
    columns: 1,
  }
}

const timeFact = (f: TimeFact): Round => ({
  prompt: t(f.q, f.qIt),
  item: `tf:${f.q}`,
  readOptions: true,
  options: shuffle(f.a.map((a, i) => textOption(String(i), t(...a), t(...a)))).map((o) => ({ ...o, wide: false })),
  answer: '0',
  columns: 3,
})

function fromItem(item: string): Round | null {
  const [kind, a, b] = item.split(':')
  if (kind === 'mo') return month(Number(a), b === 'n')
  if (kind === 'nd') return nearDay(Number(a), Number(b))
  if (kind === 'mn') return monthNumber(Number(a))
  if (kind === 'tf') {
    const f = TIME_FACTS.find((x) => x.q === item.slice(3))
    return f ? timeFact(f) : null
  }
  if (kind === 'wd') return weekday(Number(a), b === 'n')
  if (kind === 's') {
    const s = SEASONS.find((x) => x.de === a)
    return s ? season(s) : null
  }
  const q = DAILY.find((x) => x.q === item.slice(2))
  return q ? daily(q) : null
}

/** 1. and 2. Klasse: months, yesterday and tomorrow, hours, days and years. */
function school(level: number): Round[] {
  const months = pickN(range(12), 4)
  const days = pickN(range(7), 3)
  const facts = pickN(TIME_FACTS.filter((f) => f.level === (level <= 6 ? 6 : level)), 4)
  switch (level) {
    case 4:
      return [...days.map((d) => nearDay(d, coin() ? 1 : -1)), ...months.slice(0, 3).map((m) => month(m, true))]
    case 5:
      return [...months.map((m) => month(m, coin())), ...pickN(SEASONS, 2).map(season)]
    case 6:
      return [...days.map((d) => nearDay(d, coin() ? 2 : -2)), ...facts.slice(0, 2).map(timeFact), month(months[0], false)]
    case 7:
      return [...facts.map(timeFact), monthNumber(months[0]), nearDay(days[0], 2)]
    case 8:
      return [...months.slice(0, 3).map(monthNumber), ...facts.slice(0, 3).map(timeFact)]
    default:
      return [...facts.map(timeFact), monthNumber(months[0]), month(months[1], false)]
  }
}

export const build: Builder = (level, { focus, count = 6 }) => {
  const focused = (focus ?? []).map(fromItem).filter((r): r is Round => !!r)
  if (level > 3) return [...focused, ...shuffle(school(level))].slice(0, count)
  const out: Round[] = []
  for (const d of pickN(range(7), 2)) out.push(weekday(d, level >= 2 ? coin() : true))
  for (const s of pickN(SEASONS, 2)) out.push(season(s))
  for (const q of pickN(DAILY, 2)) out.push(daily(q))
  return [...focused, ...shuffle(out)].slice(0, count)
}
