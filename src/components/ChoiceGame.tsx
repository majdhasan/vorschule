import { useEffect, useRef, useState, type ReactNode } from 'react'
import confetti from 'canvas-confetti'
import { praise, retry, speak, speechEnabled, stopSpeech } from '../lib/speech'
import { t } from '../lib/i18n'
import { sfx } from '../lib/sfx'
import type { Src } from '../lib/store'
import { useTapGuard } from '../hooks/useTapGuard'
import { LessonShell } from './LessonShell'
import { Mascot, type Mood } from './Mascot'

// All texts are already in the app language: builders run with it set.
export type Option = { key: string; node: ReactNode; say?: string; wide?: boolean }
export type Round = {
  prompt: string
  visual?: ReactNode
  options: Option[]
  answer: string
  fact?: string
  columns?: number
  /** spoken instead of `prompt` when it differs (letter sounds, pauses) */
  say?: string
  /** Read all options aloud after the prompt (text-only answers). */
  readOptions?: boolean
  /** Item key the builder can regenerate this question from (word, letter, …). */
  item?: string
  /** Origin of the question, for "Fehler üben". */
  src?: Src
}

export type LessonOutcome = {
  correct: number
  total: number
  maxCombo: number
  missed: Src[]
  fixed: Src[]
}

export type GameProps = {
  level: number
  childName: string
  onFinish: (o: LessonOutcome) => void
  onClose: () => void
}

type Props = { rounds: Round[]; onFinish: (o: LessonOutcome) => void; onClose: () => void; listenOnly?: boolean }

/** How many wrong picks on one question before the answer is revealed. */
const MAX_TRIES = 2
const COMBO_STEPS = [3, 5, 8]

type Status = 'ask' | 'correct' | 'reveal'

/**
 * Multiple choice: tap a card to choose it (Berli names it), then confirm with the ✓ that
 * appears on that card (or tap the card again). Right → stamp + praise, then on by itself.
 */
export function ChoiceGame({ rounds, onFinish, onClose, listenOnly }: Props) {
  // queue of round indices; a round whose answer had to be revealed comes back once at the end
  const [queue, setQueue] = useState<number[]>(() => rounds.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [status, setStatus] = useState<Status>('ask')
  const [wrongKeys, setWrongKeys] = useState<string[]>([])
  const [oops, setOops] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [nudge, setNudge] = useState(false)
  const [firstTryCorrect, setFirstTryCorrect] = useState(0)
  const [finished, setFinished] = useState<number[]>([])
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [toast, setToast] = useState<number | null>(null)
  const [speakingKey, setSpeakingKey] = useState<string | null>(null)
  const missed = useRef<Src[]>([])
  const fixed = useRef<Src[]>([])
  const requeued = useRef(new Set<number>())
  const phase = useRef<'question' | 'options' | 'idle'>('idle')
  const posRef = useRef(pos)
  posRef.current = pos
  const leftPos = useRef(-1) // the round we already moved on from (timer and tap must not both advance)
  const autoNext = useRef<number | undefined>(undefined)
  const oopsTimer = useRef<number | undefined>(undefined)
  const pending = useRef<Option | null>(null) // tapped while the question was still being read
  const selectedAt = useRef(0)
  const nudges = useRef(0)
  const roundIdx = queue[pos]
  const round = rounds[roundIdx]
  const isSecondPass = pos >= rounds.length
  const nextGuard = useTapGuard(`${pos}-${status}`)
  const optGuard = useTapGuard(pos, 400)

  const sayOption = (o: Option) => (o.say ? speak(o.say) : Promise.resolve(false))

  /** Question → (optionally) every option. */
  const runPrompt = async () => {
    phase.current = 'question'
    pending.current = null
    const ok = await speak(round.say ?? round.prompt)
    if (!ok) return
    if (pending.current) {
      phase.current = 'idle'
      void sayOption(pending.current)
      return
    }
    if (round.readOptions) {
      phase.current = 'options'
      for (let i = 0; i < round.options.length; i++) {
        const o = round.options[i]
        if (!o.say) continue
        setSpeakingKey(o.key)
        const last = i === round.options.length - 1
        const fine = await speak(round.options.length > 1 && last ? t(`oder ${o.say}?`, `oppure ${o.say}?`) : o.say, undefined, { interrupt: false })
        if (!fine) break
      }
      setSpeakingKey(null)
    }
    phase.current = 'idle'
  }

  useEffect(() => {
    setStatus('ask')
    setWrongKeys([])
    setOops(false)
    setSelected(null)
    setNudge(false)
    const tm = setTimeout(runPrompt, 350)
    return () => {
      clearTimeout(tm)
      setSpeakingKey(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos])

  useEffect(
    () => () => {
      clearTimeout(autoNext.current)
      clearTimeout(oopsTimer.current)
    },
    [],
  )

  // the 🔊 bubble repeats everything: question and, where they are read, the options
  const tapBubble = () => {
    setSpeakingKey(null)
    void runPrompt()
  }

  const finishRound = (idx: number) => setFinished((f) => (f.includes(idx) ? f : [...f, idx]))

  const next = () => {
    if (leftPos.current === pos) return
    leftPos.current = pos
    clearTimeout(autoNext.current)
    stopSpeech()
    if (pos + 1 >= queue.length) {
      onFinish({ correct: firstTryCorrect, total: rounds.length, maxCombo, missed: missed.current, fixed: fixed.current })
    } else {
      // same render as the new question, so its right answer never flashes green
      setStatus('ask')
      setWrongKeys([])
      setOops(false)
      setSelected(null)
      setNudge(false)
      setPos(pos + 1)
    }
  }
  // the auto-advance timer must call the newest `next` (fresh counts), not the one from the tap
  const nextRef = useRef(next)
  nextRef.current = next

  // A pre-reader may not know the ✓ yet: Berli explains it after a short wait (twice per ride at most).
  useEffect(() => {
    if (!selected || status !== 'ask') return
    const tm = setTimeout(() => {
      setNudge(true)
      if (nudges.current < 2) {
        nudges.current += 1
        speak(t('Passt das? Dann tippe auf den Haken!', 'Va bene? Allora tocca la spunta!'))
      }
    }, 3500)
    return () => clearTimeout(tm)
  }, [selected, status])

  /** First tap chooses a card, a tap on its ✓ (or on the chosen card again) confirms it. */
  const choose = (o: Option) => {
    if (status !== 'ask' || wrongKeys.includes(o.key)) return
    if (selected === o.key) {
      if (performance.now() - selectedAt.current > 500) void answer(o)
      return
    }
    sfx.tap()
    setSelected(o.key)
    selectedAt.current = performance.now()
    setNudge(false)
    setOops(false)
    if (phase.current === 'question') pending.current = o
    else {
      phase.current = 'idle'
      setSpeakingKey(null)
      void sayOption(o)
    }
  }

  const answer = async (o: Option) => {
    if (status !== 'ask' || wrongKeys.includes(o.key)) return
    setSelected(null)
    setNudge(false)
    stopSpeech()
    phase.current = 'idle'
    setSpeakingKey(null)
    const myPos = pos
    if (o.key === round.answer) {
      setStatus('correct')
      setOops(false)
      finishRound(roundIdx)
      sfx.correct()
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, scalar: 1, disableForReducedMotion: true })
      const firstTry = wrongKeys.length === 0 && !isSecondPass
      let c = 0
      if (firstTry) {
        setFirstTryCorrect((n) => n + 1)
        if (round.src) fixed.current.push(round.src)
        c = combo + 1
        setMaxCombo((m) => Math.max(m, c))
        if (COMBO_STEPS.includes(c)) {
          setToast(c)
          setTimeout(() => sfx.combo(), 250)
          setTimeout(() => setToast(null), 2200)
        }
      }
      setCombo(c)
      const ok = await praise(COMBO_STEPS.includes(c) ? c : 0).say()
      let spoke = ok
      if (ok && round.fact) spoke = await speak(round.fact, undefined, { interrupt: false })
      if (posRef.current !== myPos) return
      // go on by itself once Berli has finished talking; without a voice only when there is nothing to read
      const silent = !speechEnabled() || typeof speechSynthesis === 'undefined'
      if (spoke || (silent && !round.fact)) autoNext.current = window.setTimeout(() => posRef.current === myPos && nextRef.current(), spoke ? 900 : 1500)
      return
    }
    setCombo(0)
    sfx.wrong()
    const wrongNow = [...wrongKeys, o.key]
    setWrongKeys(wrongNow)
    if (round.src && !missed.current.includes(round.src)) missed.current.push(round.src)
    const remaining = round.options.length - wrongNow.length
    const giveUp = wrongNow.length >= MAX_TRIES || remaining <= 1
    if (!giveUp) {
      setOops(true)
      clearTimeout(oopsTimer.current)
      oopsTimer.current = window.setTimeout(() => setOops(false), 2500)
      await retry().say()
      return
    }
    setOops(false)
    setStatus('reveal')
    if (!requeued.current.has(roundIdx)) {
      requeued.current.add(roundIdx)
      setQueue((q) => [...q, roundIdx])
    } else {
      finishRound(roundIdx) // second pass: it won't come back again
    }
    const correct = round.options.find((x) => x.key === round.answer)
    if (correct?.say) await speak(t(`Richtig wäre: ${correct.say}`, `La risposta giusta è: ${correct.say}`))
    else await speak(t('Schau, das hier ist richtig.', 'Guarda, questa è quella giusta.'))
  }

  /** The "aussteigen?" sheet: hold the auto-advance; on "Weiterfahren" ask the question again. */
  const pause = (paused: boolean) => {
    if (paused) return clearTimeout(autoNext.current)
    if (status === 'ask') void runPrompt()
  }

  const cols = round.columns ?? (round.options.length <= 3 ? round.options.length : 2)
  const revealed = status !== 'ask'
  const mood: Mood = status === 'correct' ? (combo >= 3 ? 'cheer' : 'happy') : status === 'reveal' || oops ? 'think' : 'normal'

  const note =
    status === 'correct' ? (
      <div className="tray-note good">
        <b>✓ {t('Richtig!', 'Giusto!')}</b>
        {round.fact && <span>{round.fact}</span>}
      </div>
    ) : status === 'reveal' ? (
      <div className="tray-note look">
        <b>💡 {t('Das hier ist richtig!', 'Questa è quella giusta!')}</b>
      </div>
    ) : oops ? (
      <div className="tray-note again">
        <b>🔁 {t('Nochmal versuchen!', 'Riprova!')}</b>
      </div>
    ) : undefined

  return (
    <LessonShell
      done={finished.length}
      total={rounds.length}
      onClose={onClose}
      onPause={pause}
      note={note}
      onNext={revealed ? nextGuard(next) : undefined}
      nextPulse={status === 'reveal'}
      className={listenOnly ? 'listen-only' : ''}
    >
      <div className="q" key={pos}>
        <div className="q-head">
          <Mascot mood={mood} size={56} />
          {toast && (
            <div className="combo-toast" aria-live="polite">
              🐾 {toast} {t('hintereinander!', 'di fila!')}
            </div>
          )}
          <button className="bubble" onClick={tapBubble} aria-label={t('Nochmal anhören', 'Ascolta di nuovo')}>
            {listenOnly ? (
              <div className="bubble-de">🎧 {t('Hör gut zu!', 'Ascolta bene!')}</div>
            ) : (
              <div className="bubble-de">{round.prompt}</div>
            )}
            <span className="bubble-speaker">🔊</span>
          </button>
        </div>
        {round.visual && <div className="visual">{round.visual}</div>}
        <div className="options" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {round.options.map((o) => {
            const wasWrong = wrongKeys.includes(o.key)
            const cls =
              'opt' +
              (o.wide ? ' wide' : '') +
              (!revealed && selected === o.key ? ' selected' : '') +
              (revealed && o.key === round.answer ? ' right' : '') +
              (wasWrong ? ' wrong' : '') +
              (speakingKey === o.key ? ' speaking' : '')
            return (
              <button key={o.key} className={cls} onClick={optGuard(() => choose(o))} disabled={revealed || wasWrong} aria-label={o.say} aria-pressed={selected === o.key}>
                {o.node}
                {!revealed && selected === o.key && (
                  <span
                    className={'opt-confirm' + (nudge ? ' pulse' : '')}
                    role="button"
                    aria-label={t('Ja, das ist meine Antwort', 'Sì, questa è la mia risposta')}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (performance.now() - selectedAt.current > 250) void answer(o)
                    }}
                  >
                    ✓
                  </span>
                )}
                {o.wide && o.say && (
                  <span
                    className="opt-say"
                    role="button"
                    aria-label={t(`${o.say} anhören`, `Ascolta: ${o.say}`)}
                    onClick={(e) => {
                      e.stopPropagation()
                      phase.current = 'idle'
                      setSpeakingKey(null)
                      void sayOption(o)
                    }}
                  >
                    🔊
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </LessonShell>
  )
}
