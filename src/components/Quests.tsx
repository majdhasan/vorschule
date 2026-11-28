import { useEffect, useState } from 'react'
import { todaysQuests, useStore } from '../lib/store'
import { t } from '../lib/i18n'

/** Berli's note for today: three tasks on school notebook paper, each gets a stamp when done. */
export function QuestList({ animate = false, big = false }: { animate?: boolean; big?: boolean }) {
  const s = useStore()
  const quests = todaysQuests(s)
  const [go, setGo] = useState(!animate)
  useEffect(() => {
    if (!animate) return
    const tm = setTimeout(() => setGo(true), 150)
    return () => clearTimeout(tm)
  }, [animate])
  return (
    <div className={'note' + (big ? ' big' : '')}>
      {quests.map(({ q, v, done }) => (
        <div key={q.id} className={'note-item' + (done ? ' done' : '')}>
          <span className="note-emoji">{q.emoji}</span>
          <span className="note-main">
            <span className="note-title">{t(q.de, q.it)}</span>
            <span className="note-line" aria-hidden>
              <span style={{ width: go ? `${Math.min(1, v / q.target) * 100}%` : '0%' }} />
            </span>
          </span>
          <span className="note-num">
            {Math.min(v, q.target)}/{q.target}
          </span>
          <span className={'note-stamp' + (done ? ' on' : '')} role="img" aria-label={done ? t('geschafft', 'fatta') : t('offen', 'da fare')}>
            {done ? '✓' : ''}
          </span>
        </div>
      ))}
    </div>
  )
}
