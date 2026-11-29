import { useState } from 'react'
import { AREAS, GAMES, type Area, type Game } from '../games'
import { gamesOf } from '../data/path'
import { firstLevel, starsOf } from '../data/grades'
import { capReached, player, practiceLevel, useStore } from '../lib/store'
import { speak } from '../lib/speech'
import { t, tr } from '../lib/i18n'
import { Sheet } from '../components/Sheet'
import { Mascot } from '../components/Mascot'
import type { Launch } from './GameScreen'

type Props = { onLesson: (l: Launch) => void }

const LEVEL_WORD = { de: ['', 'leicht', 'mittel', 'schwer'], it: ['', 'facile', 'medio', 'difficile'] }

export function Practice({ onLesson }: Props) {
  const s = useStore()
  const [sel, setSel] = useState<Game | null>(null)
  const [level, setLevel] = useState(1)
  const [listen, setListen] = useState(false)
  const capped = capReached(s)
  const { own, grade } = player(s)
  const stageGames = GAMES.filter((g) => gamesOf(grade).has(g.id))
  // a brother or sister has no saved practice level: they start at the first one of their stage
  const levelOf = (id: string) => (own ? firstLevel(grade) : practiceLevel(s.games, id, grade))
  const mistakes = own ? 0 : s.mistakes.filter((m) => GAMES.find((g) => g.id === m.g)?.build).length

  const open = (g: Game) => {
    setSel(g)
    setLevel(levelOf(g.id))
    setListen(false)
    speak(t(g.title, g.titleIt))
  }
  const chooseLevel = (l: number) => {
    setLevel(l)
    speak(`${t('Stufe', 'Livello')} ${starsOf(l)}: ${tr(LEVEL_WORD)[starsOf(l)]}`)
  }

  return (
    <div className="practice">
      <header className="page-head">
        <h1>🎠 {t('Spielplatz', 'Giochi')}</h1>
        <p className="muted">{t('Such dir ein Spiel aus – jede Runde bringt Berli ein Stück weiter.', 'Scegli un gioco – ogni partita porta Berli un po’ più lontano.')}</p>
      </header>

      {capped && (
        <div className="cap-banner">
          <Mascot mood="sleep" size={48} />
          <b>{t('Berli macht Pause – bis morgen!', 'Berli fa una pausa – a domani!')}</b>
        </div>
      )}

      <button
        className={'mistakes-card' + (mistakes ? '' : ' empty')}
        disabled={!mistakes || capped}
        onClick={() => onLesson({ kind: 'mistakes' })}
      >
        <span className="mistakes-emoji">🩹</span>
        <span className="mistakes-text">
          <b>{t('Fehler üben', 'Ripassa gli errori')}</b>
          <span className="muted">
            {mistakes
              ? t(`${Math.min(8, mistakes)} Fragen, die noch schwer waren`, `${Math.min(8, mistakes)} domande ancora difficili`)
              : t('Super – gerade keine Fehler zum Üben!', 'Bravo – nessun errore da ripassare!')}
          </span>
        </span>
        {mistakes > 0 && <span className="mistakes-count">{mistakes}</span>}
      </button>

      {(Object.keys(AREAS) as Area[]).map((area) => (
        <section key={area} className="area">
          <h2>
            {AREAS[area].emoji} {tr(AREAS[area])}
          </h2>
          <div className="grid">
            {stageGames.filter((g) => g.area === area).map((g) => {
              return (
                <button key={g.id} className="game-card" style={{ ['--c' as string]: g.color } as React.CSSProperties} onClick={() => open(g)}>
                  <span className="game-emoji">{g.emoji}</span>
                  <span className="game-title">{t(g.title, g.titleIt)}</span>
                  <span className="game-meta">{'⭐'.repeat(starsOf(levelOf(g.id)))}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}

      <Sheet open={!!sel} onClose={() => setSel(null)} color={sel?.color}>
        {sel && (
          <div className="node-sheet">
            <div className="node-sheet-title">
              {sel.emoji} {t(sel.title, sel.titleIt)}
            </div>
            <div className="level-chips" role="radiogroup" aria-label={t('Stufe', 'Livello')}>
              {[0, 1, 2].map((i) => firstLevel(grade) + i).map((l) => (
                <button key={l} role="radio" aria-checked={l === level} aria-label={`${t('Stufe', 'Livello')} ${starsOf(l)}`} className={'chip' + (l === level ? ' on' : '')} onClick={() => chooseLevel(l)}>
                  {'⭐'.repeat(starsOf(l))}
                </button>
              ))}
            </div>
            {/* listening only makes sense where everything is read aloud: the Vorschule games */}
            {sel.build && grade === 0 && (
              <button className={'listen-toggle' + (listen ? ' on' : '')} onClick={() => { setListen(!listen); speak(listen ? t('Mit Text', 'Con il testo') : t('Nur hören! Ohne Text.', 'Solo ascolto! Senza testo.')) }} aria-pressed={listen}>
                🎧 {t('Nur hören', 'Solo ascolto')} {listen ? '✓' : ''}
              </button>
            )}
            {capped ? (
              <button className="btn locked block" disabled>💤 {t("Morgen geht's weiter", 'Si continua domani')}</button>
            ) : (
              <button className="btn on-color block big" onClick={() => { setSel(null); onLesson({ kind: 'practice', gameId: sel.id, level, listen }) }}>
                ▶ {t('Spielen', 'Gioca')}
              </button>
            )}
          </div>
        )}
      </Sheet>
    </div>
  )
}
