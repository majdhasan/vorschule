// Anonymous counting. The app tells its own server single facts such as "class 2 started"; the
// server adds them up per month and keeps nothing else: no name, no address, no id, no time
// (see scripts/nginx-counts.conf). There is nothing to connect two facts with each other.
//
// Joining is always counted. How the app is used is only counted after a grown-up said yes
// (`stats` in the store), because that also looks at the saved progress.
import { useStore, type LessonResult, type Player } from './store'
import type { Grade } from '../data/grades'
import { todayKey } from './util'

export type Place = 'node' | 'practice' | 'mistakes'

/** days with Berli that are worth knowing: how many children come back, and for how long */
const BACK = [2, 3, 7, 14, 30, 50, 100]

/** Browsers that ask not to be counted, automated test browsers and the dev server send nothing. */
function muted() {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean }
  return !import.meta.env.PROD || n.webdriver || n.globalPrivacyControl === true || n.doNotTrack === '1' || n.onLine === false
}

function send(fact: string) {
  try {
    if (muted()) return
    void fetch(`${import.meta.env.BASE_URL}n/${fact}`, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true }).catch(() => {})
  } catch {
    /* counting must never get in the way of playing */
  }
}

const allowed = () => useStore.getState().stats === 'yes'

/** A child or a brother/sister starts in a class. */
export const countStart = (grade: Grade, who: 'child' | 'sibling') => send(`start/${grade}/${who === 'child' ? 'c' : 's'}`)
export const countLang = (lang: string) => send(`lang/${lang}`)

/** A grown-up allowed counting how the app is used. */
export const countAllowed = (grade: Grade) => send(`on/${grade}`)

/** Weekday or weekend, and the part of the day. */
function when(d = new Date()) {
  const h = d.getHours()
  return `${d.getDay() % 6 === 0 ? 'we' : 'wd'}/${h < 12 ? 'm' : h < 15 ? 'n' : h < 18 ? 'a' : 'e'}`
}

/** A finished ride. `lastDay` is the day of the child's ride before this one. */
export function countRide(who: Player, game: string, place: Place, r: LessonResult, lastDay: string, line?: number) {
  if (!allowed() || (who.member && !who.own)) return // grown-ups who ride along are not counted
  send(`ride/${who.grade}/${game}/${r.stars}`)
  send(`kind/${place}`)
  send(`when/${when()}`)
  if (r.unitPassed && line) send(`line/${who.grade}/${line}`)
  if (who.member || !r.newDay) return
  send(`day/${who.grade}`)
  if (lastDay.slice(0, 7) !== todayKey().slice(0, 7)) send(`month/${who.grade}`)
  if (BACK.includes(r.daysPlayed)) send(`back/${r.daysPlayed}`)
}

/** A ride that was left before its end. */
export function countQuit(who: Player, game: string) {
  if (allowed() && !(who.member && !who.own)) send(`quit/${who.grade}/${game}`)
}
