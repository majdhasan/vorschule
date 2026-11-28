import { useEffect, useState, type ReactNode } from 'react'
import { useStore } from '../lib/store'
import { hasVoice, speak, stopSpeech } from '../lib/speech'
import { getLang, t } from '../lib/i18n'
import { Mascot } from './Mascot'
import { Sheet } from './Sheet'

type Props = {
  /** stops reached / stops on this ride */
  done: number
  total: number
  onClose: () => void
  children: ReactNode
  /** tool buttons along the bottom (tracing) */
  tools?: ReactNode
  /** short message next to the round ➜ button */
  note?: ReactNode
  onNext?: () => void
  nextPulse?: boolean
  /** called with true while the quit sheet is open, false when the ride goes on */
  onPause?: (paused: boolean) => void
  className?: string
}

/** A ride: home button + stop track on top, the game in the middle, optional tray at the bottom. */
export function LessonShell({ done, total, onClose, children, tools, note, onNext, nextPulse, onPause, className }: Props) {
  const sound = useStore((s) => s.sound)
  const [ask, setAsk] = useState(false)
  const [noVoice, setNoVoice] = useState(false)
  useEffect(() => {
    const tm = setTimeout(() => setNoVoice(typeof speechSynthesis === 'undefined' || !hasVoice(getLang())), 1500)
    return () => clearTimeout(tm)
  }, [])
  // leaving the lesson must silence anything still queued
  useEffect(() => () => stopSpeech(), [])

  const requestClose = () => {
    if (done <= 0) return onClose()
    setAsk(true)
    onPause?.(true)
    speak(t('Willst du wirklich aussteigen?', 'Vuoi davvero scendere?'))
  }
  const rideOn = () => {
    stopSpeech()
    setAsk(false)
    onPause?.(false)
  }

  return (
    <div className={'lesson ' + (className ?? '')}>
      <header className="lesson-head">
        <button className="icon-btn home-btn" onClick={requestClose} aria-label={t('Aussteigen', 'Scendi')}>
          🏠
        </button>
        <StopTrack done={done} total={total} />
      </header>
      {(!sound || noVoice) && (
        <div className="mute-banner" role="status">
          🔇 {!sound ? t('Ton ist aus – im Elternbereich einschalten', 'Audio spento – attivalo nell’area genitori') : t('Keine deutsche Stimme auf diesem Gerät gefunden', 'Nessuna voce italiana su questo dispositivo')}
        </div>
      )}
      <main className="lesson-body">{children}</main>
      {(tools || note || onNext) && (
        <footer className="lesson-tray">
          <div className="tray-inner">
            {tools}
            {note && <div className="tray-note-wrap">{note}</div>}
            {onNext && (
              <button className={'next-btn' + (nextPulse ? ' pulse' : '')} onClick={onNext} aria-label={t('Weiter', 'Avanti')}>
                ➜
              </button>
            )}
          </div>
        </footer>
      )}
      <Sheet open={ask} onClose={rideOn} light>
        <div className="quit">
          <Mascot mood="think" size={88} />
          <h2>{t('Wirklich aussteigen?', 'Vuoi scendere?')}</h2>
          <p className="muted">{t('Dann ist diese Fahrt zu Ende.', 'Allora questo viaggio finisce qui.')}</p>
          <button className="btn primary block" onClick={rideOn}>
            🚋 {t('Weiterfahren', 'Continua il viaggio')}
          </button>
          <button className="btn quiet-danger block" onClick={() => { stopSpeech(); onClose() }}>
            🏠 {t('Aussteigen', 'Scendi')}
          </button>
        </div>
      </Sheet>
    </div>
  )
}

/** The ride's progress: the tram moves along a short line of stops to the flag. */
export function StopTrack({ done, total }: { done: number; total: number }) {
  const p = total ? Math.max(0, Math.min(1, done / total)) : 0
  return (
    <div className="stop-track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={t(`Halt ${done} von ${total}`, `Fermata ${done} di ${total}`)}>
      <span className="st-rail">
        <span className="st-fill" style={{ width: `${p * 100}%` }} />
      </span>
      {total <= 14 &&
        Array.from({ length: total - 1 }, (_, i) => <i key={i} className={'st-dot' + (i < done ? ' on' : '')} style={{ left: `${((i + 1) / total) * 100}%` }} />)}
      <span className="st-goal" aria-hidden>
        🏁
      </span>
      <span className="st-tram" style={{ left: `${p * 100}%` }} aria-hidden>
        🚋
      </span>
    </div>
  )
}
