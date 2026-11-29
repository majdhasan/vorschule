import { lineNumber, type PathNode, type Unit } from '../data/path'
import { starsOf } from '../data/grades'
import { nodePlayLevel, pathStatus, type NodeProgress } from '../lib/store'
import { t } from '../lib/i18n'
import type { Launch } from '../screens/GameScreen'
import { Sheet } from './Sheet'
import { Stamps } from './Stamps'
import { BagArt } from './Stop'
import { stopTitle } from './stopTitle'

export type StopSel = { node: PathNode; unit: Unit; index: number }

type Props = { sel: StopSel | null; nodes: Record<string, NodeProgress>; status: ReturnType<typeof pathStatus>; capped: boolean; onClose: () => void; onStart: (l: Launch) => void }

/** Details for a stop: what is played there, its stamps and the big start button. */
export function StopSheet({ sel, nodes, status, capped, onClose, onStart }: Props) {
  if (!sel) return null
  const { node, unit } = sel
  const unlocked = status.isUnlocked(sel.index)
  const number = lineNumber(unit)
  const vars = { ['--c' as string]: unit.color } as React.CSSProperties

  if (node.kind === 'chest') {
    const last = !!unit.cone
    return (
      <Sheet open onClose={onClose} light>
        <div className="stop-sheet" style={vars}>
          <div className="stop-sheet-head">
            <span className="stop-sheet-art">
              <BagArt last={last} size={56} />
            </span>
            <div>
              <div className="stop-sheet-kicker">
                {t('Endstation', 'Capolinea')} {t(unit.place, unit.placeIt)}
              </div>
              <h2 className="stop-sheet-title">{last ? t('Schultüte', 'Cono della scuola') : t('Wundertüte', 'Sacchetto a sorpresa')}</h2>
            </div>
          </div>
          <p>{t('Schaffe alle Halte und das große Quiz dieser Linie, dann darfst du sie öffnen!', 'Completa tutte le fermate e il grande quiz di questa linea, poi potrai aprirlo!')}</p>
          <button className="btn block" disabled>
            🔒 {t('Noch zu', 'Ancora chiuso')}
          </button>
        </div>
      </Sheet>
    )
  }

  const prog = nodes[node.id]
  const level = nodePlayLevel(node, prog)
  const crowns = prog?.crowns ?? 0
  const { emoji, title } = stopTitle(node)
  const action = !prog?.done
    ? node.kind === 'review'
      ? t('Quiz starten', 'Inizia il quiz')
      : t('Einsteigen!', 'Saliamo!')
    : crowns < 3
      ? t(`Stempel ${crowns + 1} holen`, `Prendi il timbro ${crowns + 1}`)
      : t('Nochmal fahren', 'Rifai il giro')
  return (
    <Sheet open onClose={onClose} light>
      <div className="stop-sheet" style={vars}>
        <div className="stop-sheet-head">
          <span className="stop-emoji">{emoji}</span>
          <div>
            <div className="stop-sheet-kicker">
              {t('Linie', 'Linea')} {number} · <span aria-label={t(`Stufe ${starsOf(level)}`, `Livello ${starsOf(level)}`)}>{'⭐'.repeat(starsOf(level))}</span>
            </div>
            <h2 className="stop-sheet-title">{title}</h2>
          </div>
        </div>
        {node.kind === 'review' && <p>{t('Alle Spiele dieser Linie gemischt. Schaffst du das Quiz, geht die Wundertüte auf!', 'Tutti i giochi di questa linea mescolati. Se superi il quiz, il sacchetto a sorpresa si apre!')}</p>}
        {prog?.done && (
          <div className="stamp-row">
            <Stamps n={crowns} color={unit.color} size={36} />
            {crowns >= 3 ? <span className="legend-tag">⭐ {t('Profi!', 'Campione!')}</span> : <span className="muted">{t('Fahr nochmal für den nächsten Stempel!', 'Rifai il giro per il prossimo timbro!')}</span>}
          </div>
        )}
        {!unlocked ? (
          <>
            <p className="muted">{t('Erst die Halte davor!', 'Prima le fermate precedenti!')}</p>
            <button className="btn block" disabled>
              🔒 {t('Noch gesperrt', 'Ancora bloccato')}
            </button>
          </>
        ) : capped ? (
          <button className="btn block" disabled>
            💤 {t("Morgen geht's weiter", 'Si continua domani')}
          </button>
        ) : (
          <button className="btn primary block big" onClick={() => onStart({ kind: 'node', nodeId: node.id, gameId: node.kind === 'review' ? 'review' : node.game, level })}>
            ▶ {action}
          </button>
        )}
      </div>
    </Sheet>
  )
}
