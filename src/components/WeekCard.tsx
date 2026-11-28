import { addDays, todayKey, weekKey } from '../lib/util'
import { daysText, t, tr } from '../lib/i18n'

const DAYS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], it: ['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'] }

type Props = {
  lessonDays: string[]
  days: number
  /** today's paw is stamped on now (after the first ride of the day) */
  landToday?: boolean
  /** hide today's paw until it lands */
  holdToday?: boolean
  onClick?: () => void
}

/** Berli's week card: a paw stamp for each day of this week with a ride. A new card every Monday; the total never goes down. */
export function WeekCard({ lessonDays, days, landToday, holdToday, onClick }: Props) {
  const monday = weekKey()
  const today = todayKey()
  const body = (
    <>
      <span className="wk-head">
        <span className="wk-title">{t('Berlis Wochenkarte', 'La settimana con Berli')}</span>
        <span className="wk-days">🐾 {daysText(days)}</span>
      </span>
      <span className="wk-row">
        {tr(DAYS).map((d, i) => {
          const key = addDays(monday, i)
          const isToday = key === today
          const on = lessonDays.includes(key) && !(isToday && holdToday)
          return (
            <span key={d} className={'wk-day' + (on ? ' on' : '') + (isToday ? ' today' : '') + (isToday && landToday ? ' land' : '')}>
              <span className="wk-hole">{on ? '🐾' : ''}</span>
              <span className="wk-label">{d}</span>
            </span>
          )
        })}
      </span>
    </>
  )
  return onClick ? (
    <button className="week-card" onClick={onClick}>
      {body}
    </button>
  ) : (
    <div className="week-card">{body}</div>
  )
}
