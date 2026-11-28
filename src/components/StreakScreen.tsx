import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { addDays, todayKey, weekKey } from '../lib/util'
import { useTapGuard } from '../hooks/useTapGuard'
import { t, tr } from '../lib/i18n'

type Props = { streak: number; milestone?: number; lessonDays: string[]; doneToday: boolean; onNext: () => void; announce?: boolean }

const DAYS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], it: ['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'] }

export function StreakScreen({ streak, milestone, lessonDays, doneToday, onNext, announce = true }: Props) {
  const guard = useTapGuard('mount', 600)
  const monday = weekKey()
  const today = todayKey()
  useEffect(() => {
    if (!announce) return
    sfx.streak()
    if (milestone) confetti({ particleCount: 200, spread: 120, origin: { y: 0.4 }, colors: ['#F2A93B', '#B5442C', '#7B5EA7'], disableForReducedMotion: true })
    const tm = setTimeout(() => {
      speak(streak === 1 ? t('Schön, dass du heute mit Berli unterwegs bist!', 'Che bello che oggi viaggi con Berli!') : t(`Super! Schon ${streak} Tage mit Berli unterwegs!`, `Bravo! Già ${streak} giorni in viaggio con Berli!`))
    }, 500)
    return () => clearTimeout(tm)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="end streak-screen">
      <div className={'flame' + (doneToday ? '' : ' cold')}>🐾</div>
      <div className="streak-num">{streak}</div>
      <h1 className="streak-title">{streak === 1 ? t('Tag mit Berli', 'giorno con Berli') : t('Tage mit Berli', 'giorni con Berli')}</h1>
      {milestone ? <div className="end-note">🎉 {t(`Meilenstein: ${milestone} Tage! +10 🌰 und ein Sticker`, `Traguardo: ${milestone} giorni! +10 🌰 e un adesivo`)}</div> : null}
      <div className="week-dots">
        {tr(DAYS).map((d, i) => {
          const key = addDays(monday, i)
          const on = lessonDays.includes(key)
          return (
            <div key={d} className={'wd' + (on ? ' on' : '') + (key === today ? ' today' : '')}>
              <span className="wd-dot">{on ? '🐾' : ''}</span>
              <span className="wd-label">{d}</span>
            </div>
          )
        })}
      </div>
      <p className="muted streak-hint">
        {t('Berli freut sich über jeden Tag mit dir!', 'Berli è felice di ogni giorno con te!')}
      </p>
      <footer className="lesson-foot">
        <button className="btn primary block pulse" onClick={guard(onNext)}>
          {t('Weiter', 'Avanti')} ➜
        </button>
      </footer>
    </div>
  )
}
