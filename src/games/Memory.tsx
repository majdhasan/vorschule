import { useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import type { GameProps } from '../components/ChoiceGame'
import { Mascot } from '../components/Mascot'
import { LessonShell } from '../components/LessonShell'
import { speak } from '../lib/speech'
import { getLang, t } from '../lib/i18n'
import { OPPOSITES } from '../data/school/grammar'
import { gradeOfLevel, starsOf } from '../data/grades'
import { wordOf } from './types'
import { sfx } from '../lib/sfx'
import { WORDS } from '../data/words'
import { drawUnique, pickN, randInt, shuffle } from '../lib/util'

/** Two cards with the same `pair` belong together. Written words are read by the child, so they have no `say`. */
type Face = { pair: string; face: string; text?: boolean; say?: string; label: string }
type Card = Face & { id: number; flipped: boolean; matched: boolean }

function faces(level: number, pairs: number): Face[] {
  const grade = gradeOfLevel(level)
  if (grade === 2) return pickN(OPPOSITES[getLang()], pairs).flatMap((o) => o.map((w) => ({ pair: o[0], face: w, text: true, label: w })))
  if (grade === 3) {
    // every result only once, so each sum has exactly one partner
    const sums = drawUnique(pairs, () => [randInt(2, 9), randInt(2, 9)] as const, ([a, b]) => String(a * b), 200)
    return sums.flatMap(([a, b]) => [
      { pair: String(a * b), face: t(`${a} · ${b}`, `${a} × ${b}`), text: true, say: t(`${a} mal ${b}`, `${a} per ${b}`), label: t(`${a} mal ${b}`, `${a} per ${b}`) },
      { pair: String(a * b), face: String(a * b), text: true, say: String(a * b), label: String(a * b) },
    ])
  }
  const pool = grade === 1 ? WORDS.filter((w) => wordOf(w).length <= 6) : WORDS
  return pickN(pool, pairs).flatMap((w): Face[] => {
    const pic = { pair: w.de, face: w.emoji, say: wordOf(w), label: wordOf(w) }
    return [pic, grade === 1 ? { pair: w.de, face: wordOf(w), text: true, label: wordOf(w) } : pic]
  })
}

export default function Memory({ level, onFinish, onClose }: GameProps) {
  const pairs = [4, 6, 8][starsOf(level) - 1]
  const task = [t('Welche zwei Bilder sind gleich?', 'Quali due immagini sono uguali?'), t('Welches Wort passt zu welchem Bild?', 'Quale parola va con quale figura?'), t('Was ist das Gegenteil?', 'Qual è il contrario?'), t('Welche Aufgabe passt zu welchem Ergebnis?', 'Quale calcolo va con quale risultato?')][gradeOfLevel(level)]
  const cards0 = useMemo<Card[]>(() => {
    return shuffle(faces(level, pairs)).map((f, i) => ({ ...f, id: i, flipped: false, matched: false }))
  }, [level, pairs])
  const [cards, setCards] = useState(cards0)
  const [open, setOpen] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [lock, setLock] = useState(false)
  const [done, setDone] = useState(false)
  const timers = useRef<number[]>([])
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  useEffect(() => {
    const tm = window.setTimeout(() => speak(`${t('Finde die Paare!', 'Trova le coppie!')} ${task}`), 300)
    timers.current.push(tm)
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const flip = (i: number) => {
    if (lock || done || cards[i].flipped || cards[i].matched || open.length === 2) return
    sfx.tap()
    const next = cards.map((c, k) => (k === i ? { ...c, flipped: true } : c))
    setCards(next)
    const say = cards[i].say
    if (say) speak(say)
    const o = [...open, i]
    setOpen(o)
    if (o.length < 2) return
    const totalMoves = moves + 1
    setMoves(totalMoves)
    const [a, b] = o
    if (next[a].pair === next[b].pair) {
      const matched = next.map((c, k) => (k === a || k === b ? { ...c, matched: true } : c))
      setCards(matched)
      setOpen([])
      sfx.correct()
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 }, disableForReducedMotion: true })
      if (matched.every((c) => c.matched)) {
        setDone(true)
        // generous: up to 2.5 moves per pair still counts as perfect
        const ratio = Math.min(1, (pairs * 2.5) / totalMoves)
        // let Berli finish the praise before the ticket (leaving the lesson stops speech)
        void speak(t('Alle Paare gefunden! Super!', 'Hai trovato tutte le coppie! Bravo!')).then(
          () => alive.current && later(() => onFinish({ correct: Math.round(ratio * 10), total: 10, maxCombo: 0, missed: [], fixed: [] }), 400),
        )
      }
    } else {
      setLock(true)
      later(() => {
        setCards((cs) => cs.map((c, k) => (k === a || k === b ? { ...c, flipped: false } : c)))
        setOpen([])
        setLock(false)
      }, 1600)
    }
  }

  const matchedPairs = cards.filter((c) => c.matched).length / 2
  return (
    <LessonShell done={matchedPairs} total={pairs} onClose={onClose}>
      <div className="q">
        <div className="q-head">
          <Mascot mood={done ? 'cheer' : 'normal'} size={56} />
          <button className="bubble" onClick={() => speak(`${t('Finde die Paare!', 'Trova le coppie!')} ${task}`)}>
            <div className="bubble-de">{t('Finde die Paare!', 'Trova le coppie!')}{level > 3 && ` ${task}`}</div>
            <span className="bubble-speaker">🔊</span>
          </button>
        </div>
        <div className="memory" style={{ gridTemplateColumns: `repeat(4, 1fr)` }}>
          {cards.map((c, i) => (
            <button
              key={c.id}
              className={'card' + (c.flipped || c.matched ? ' open' : '') + (c.matched ? ' matched' : '')}
              onClick={() => flip(i)}
              aria-label={c.flipped || c.matched ? c.label : t('Karte', 'Carta')}
            >
              <span className="card-front">❓</span>
              <span className={'card-back' + (c.text ? ' txt' : '') + (c.text && c.face.length > 6 ? ' long' : '')}>{c.face}</span>
            </button>
          ))}
        </div>
      </div>
    </LessonShell>
  )
}
