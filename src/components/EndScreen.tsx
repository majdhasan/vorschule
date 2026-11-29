import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { speak } from '../lib/speech'
import { daysText, t, tr } from '../lib/i18n'
import { sfx } from '../lib/sfx'
import { tint } from '../lib/util'
import { useStore, type LessonResult } from '../lib/store'
import { useTapGuard } from '../hooks/useTapGuard'
import { Mascot } from './Mascot'
import { Stamps } from './Stamps'
import { WeekCard } from './WeekCard'

/** What the ticket shows: the stop (or game) just ridden. */
export type Ticket = { emoji: string; title: string; color: string; line?: number; stamps?: boolean; nextStop?: string }

type Props = { result: LessonResult; ticket: Ticket; levelUpText?: string; playerName?: string; onNext: () => void }

const STAR_WORD = {
  de: ['Keine Sterne', 'Ein Stern', 'Zwei Sterne', 'Drei Sterne'],
  it: ['Nessuna stella', 'Una stella', 'Due stelle', 'Tre stelle'],
}

/** End of a ride: the ticket slides in → stars → the stop's new stamp lands → km, chestnuts and notes → ➜. */
export function EndScreen({ result, ticket, levelUpText, playerName, onNext }: Props) {
  const [step, setStep] = useState(0)
  const guard = useTapGuard(step >= 4, 400)
  const { xp, stars, perfect } = result
  const newStamp = result.nodeDone || result.crownUp
  const stampsBefore = Math.max(0, result.crowns - (newStamp ? 1 : 0))
  // grown-ups ride along without stamps; brothers and sisters collect their own
  const showStamps = !!ticket.stamps && (!result.adult || result.crowns > 0)
  const lessonDays = useStore((s) => s.lessonDays)
  const showWeek = result.newDay && !result.adult

  useEffect(() => {
    sfx.complete()
    confetti({ particleCount: perfect ? 200 : 110, spread: 110, origin: { y: 0.45 }, disableForReducedMotion: true })
    const tm = setTimeout(() => setStep(1), 350)
    return () => clearTimeout(tm)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const ts: number[] = []
    const later = (fn: () => void, ms: number) => ts.push(window.setTimeout(fn, ms))
    if (step === 1) later(() => setStep(2), 450)
    if (step === 2) {
      for (let i = 0; i < stars; i++) later(() => sfx.tap(), 180 + i * 260)
      const msg = perfect ? t('Alles richtig!', 'Tutto giusto!') : stars >= 1 ? t('Geschafft!', 'Fatto!') : t('Das üben wir nochmal.', 'La rifacciamo insieme.')
      void speak(`${tr(STAR_WORD)[stars]}! ${msg}`)
      later(() => setStep(3), 350 + stars * 260)
    }
    if (step === 3) {
      if (showStamps && newStamp) later(() => sfx.stamp(), 120)
      later(() => setStep(4), showStamps && newStamp ? 650 : 200)
    }
    if (step === 4 && showWeek) {
      // first ride today: today's paw lands on the week card
      later(() => sfx.stamp(), 250)
      const n = result.daysPlayed
      void speak(n === 1 ? t('Deine erste Pfote auf der Wochenkarte!', 'La tua prima zampa sulla settimana!') : t(`Pfote drauf! Schon ${daysText(n)}.`, `Zampa! Già ${daysText(n)}.`), undefined, { interrupt: false })
    }
    return () => ts.forEach(clearTimeout)
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  const notes: string[] = []
  if (result.adult) notes.push(t(`🚋 ${xp} km für ${playerName} beim Familien-Ausflug`, `🚋 ${xp} km per ${playerName} nella gita di famiglia`))
  if (result.unitPassed) notes.push(t('🏁 Linie geschafft! Die Überraschung wartet.', '🏁 Linea completata! La sorpresa ti aspetta.'))
  else if (result.nodeDone && ticket.nextStop) notes.push(t(`🚏 Nächster Halt: ${ticket.nextStop}`, `🚏 Prossima fermata: ${ticket.nextStop}`))
  if (result.legendary) notes.push(t('⭐ Profi! Alle drei Stempel!', '⭐ Campione! Tutti e tre i timbri!'))
  else if (result.crownUp) notes.push(t(`🎫 Stempel ${result.crowns} geschafft!`, `🎫 Timbro ${result.crowns} conquistato!`))
  if (result.levelUp && levelUpText) notes.push(levelUpText)
  if (result.milestone) notes.push(t(`🎉 ${daysText(result.milestone)}! +10 🌰 und ein Sticker`, `🎉 ${daysText(result.milestone)}! +10 🌰 e un adesivo`))
  if (result.goalReached) notes.push(t('🎯 Tagesziel erreicht!', '🎯 Obiettivo del giorno raggiunto!'))
  if (perfect && !result.adult) notes.push(t('✨ Alles beim ersten Mal richtig!', '✨ Tutto giusto al primo colpo!'))

  const vars = { ['--c' as string]: ticket.color, ['--t' as string]: tint(ticket.color, 0.86) } as React.CSSProperties
  return (
    <div className="end">
      <div className="end-top">
        <Mascot mood={stars >= 1 ? 'cheer' : 'think'} size={showWeek ? 64 : 96} />
        <h1 className="end-title">{perfect ? t('Perfekt!', 'Perfetto!') : stars >= 1 ? t('Gut gefahren!', 'Bel viaggio!') : t('Gut gekämpft!', 'Ben fatto!')}</h1>
      </div>

      <div className={'ticket' + (step >= 1 ? ' in' : '')} style={vars}>
        <div className="ticket-head">
          <span>🎫 {t('Fahrschein', 'Biglietto')}</span>
          {ticket.line && (
            <span className="ticket-line">
              {t('Linie', 'Linea')} {ticket.line}
            </span>
          )}
        </div>
        <div className="ticket-body">
          <span className="stop-emoji">{ticket.emoji}</span>
          <span className="ticket-title">{ticket.title}</span>
        </div>
        <div className="ticket-stars" aria-label={tr(STAR_WORD)[stars]}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={'big-star' + (step >= 2 && i < stars ? ' on' : '')} style={{ animationDelay: `${0.18 + i * 0.26}s` }}>
              ⭐
            </span>
          ))}
        </div>
        {showStamps && (
          <div className="ticket-stamps">
            <Stamps n={step >= 3 ? result.crowns : stampsBefore} color={ticket.color} size={34} landing={step >= 3 && newStamp ? result.crowns - 1 : undefined} />
          </div>
        )}
        <div className="ticket-foot">
          <span className={'xp-chip' + (step >= 4 ? ' in' : '')}>🚋 +{xp} km</span>
          {result.gems > 0 && <span className={'xp-chip gem' + (step >= 4 ? ' in' : '')}>🌰 +{result.gems}</span>}
        </div>
      </div>

      {showWeek && step >= 1 && <WeekCard lessonDays={lessonDays} days={step >= 4 ? result.daysPlayed : result.daysPlayed - 1} holdToday={step < 4} landToday={step >= 4} />}

      {step >= 4 && (
        <div className="end-notes">
          {notes.map((n, i) => (
            <div key={n} className="end-note" style={{ animationDelay: `${i * 0.12}s` }}>
              {n}
            </div>
          ))}
        </div>
      )}

      <footer className="lesson-tray">
        <div className="tray-inner">
          <button className={'next-btn' + (step >= 4 ? ' pulse' : '')} onClick={guard(() => (step >= 4 ? onNext() : setStep(4)))} aria-label={t('Weiter', 'Avanti')}>
            ➜
          </button>
        </div>
      </footer>
    </div>
  )
}
