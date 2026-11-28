import type { Ref } from 'react'
import type { PathNode, Unit } from '../data/path'
import { t } from '../lib/i18n'
import { stopTitle } from './stopTitle'
import { Mascot } from './Mascot'
import { PaperBag } from './PaperBag'
import { SchoolCone } from './SchoolCone'
import { Stamps } from './Stamps'

export type StopState = 'done' | 'current' | 'locked'

type Props = {
  node: PathNode
  unit: Unit
  state: StopState
  crowns: number
  capped: boolean
  deco?: string | null
  onOpen: () => void
  onStart: () => void
  ref?: Ref<HTMLLIElement>
}

/** One stop on a line: rail segment, marker and the stop card. */
export function Stop({ node, unit, state, crowns, capped, deco, onOpen, onStart, ref }: Props) {
  const { emoji, title } = stopTitle(node)
  const status = state === 'done' ? t(', geschafft', ', fatto') : state === 'locked' ? t(', gesperrt', ', bloccato') : ''
  return (
    <li ref={ref} className={'stop ' + state + (node.kind === 'review' ? ' review' : '')}>
      <span className="stop-marker" aria-hidden>
        {state === 'done' ? '✓' : state === 'current' ? '🚋' : ''}
      </span>
      <div className="stop-card">
        <button className="stop-info" onClick={onOpen} aria-label={title + status}>
          <span className="stop-emoji">{emoji}</span>
          <span className="stop-text">
            <span className="stop-title">{title}</span>
            {state === 'done' ? (
              <Stamps n={crowns} color={unit.color} />
            ) : state === 'locked' ? (
              <span className="stop-sub">🔒</span>
            ) : (
              <span className="stop-sub">{node.kind === 'review' ? t('Alle Spiele der Linie', 'Tutti i giochi della linea') : t('Hier steigst du ein', 'Si sale qui')}</span>
            )}
          </span>
          {deco && (
            <span className="stop-deco" aria-hidden>
              {deco}
            </span>
          )}
        </button>
        {state === 'current' && (
          <div className="stop-go">
            <Mascot mood={capped ? 'sleep' : 'wave'} size={44} />
            {capped ? (
              <button className="btn grow" disabled>
                💤 {t("Morgen geht's weiter", 'Si continua domani')}
              </button>
            ) : (
              <button className="btn primary grow big" onClick={onStart}>
                ▶ {node.kind === 'review' ? t('Quiz starten', 'Inizia il quiz') : t('Einsteigen!', 'Saliamo!')}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}

export function BagArt({ last, size = 40 }: { last: boolean; size?: number }) {
  return last ? <SchoolCone size={size} /> : <PaperBag size={size} />
}

type TerminusProps = { unit: Unit; last: boolean; state: StopState; onOpen: () => void; ref?: Ref<HTMLLIElement> }

/** The end of a line: the place it goes to, with the surprise bag (Schultüte on the last line). */
export function Terminus({ unit, last, state, onOpen, ref }: TerminusProps) {
  const bag = last ? t('Schultüte', 'Cono della scuola') : t('Wundertüte', 'Sacchetto a sorpresa')
  const place = t(unit.place, unit.placeIt)
  return (
    <li ref={ref} className={'stop terminus ' + state}>
      <span className="stop-marker" aria-hidden>
        {unit.placeEmoji}
      </span>
      <div className="stop-card">
        <button className="stop-info" onClick={onOpen} aria-label={`${t('Endstation', 'Capolinea')} ${place}, ${bag}${state === 'done' ? t(', geöffnet', ', aperto') : ''}`}>
          <span className="stop-text">
            <span className="stop-kicker">{t('Endstation', 'Capolinea')}</span>
            <span className="stop-title big">{place}</span>
            <span className="stop-sub">{state === 'done' ? t(`${bag} geöffnet`, `${bag}: aperto`) : bag}</span>
          </span>
          <span className="bag" style={{ fontSize: 40 }}>
            <span className="bag-art">
              <BagArt last={last} />
            </span>
            {state === 'done' && <span className="bag-check">✓</span>}
          </span>
        </button>
        {state === 'current' && (
          <div className="stop-go">
            <Mascot mood="cheer" size={44} />
            <button className="btn reward grow big" onClick={onOpen}>
              🎁 {t('Öffnen!', 'Apri!')}
            </button>
          </div>
        )}
      </div>
    </li>
  )
}
