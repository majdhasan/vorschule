import type { Unit } from '../data/path'
import { speak } from '../lib/speech'
import { count, t } from '../lib/i18n'

type Props = { unit: Unit; number: number; done: number; total: number; reached: boolean }

/** Destination sign at the top of each line; stays in view while scrolling through it. */
export function LineSign({ unit, number, done, total, reached }: Props) {
  const left = total - done
  const finished = left <= 0
  const say = () =>
    speak(
      finished
        ? t(`Linie ${number} geschafft! Endstation ${unit.place}.`, `Linea ${number} completata! Capolinea: ${unit.placeIt}.`)
        : !reached
          ? t(`Linie ${number} Richtung ${unit.place}. Erst die Linie davor!`, `Linea ${number} direzione ${unit.placeIt}. Prima la linea precedente!`)
          : t(`Linie ${number} Richtung ${unit.place}. Noch ${count(left, ['ein Halt', 'una fermata'], ['Halte', 'fermate'])}.`, `Linea ${number} direzione ${unit.placeIt}. Ancora ${count(left, ['ein Halt', 'una fermata'], ['Halte', 'fermate'])}.`),
    )
  return (
    <button className={'line-sign' + (reached ? '' : ' locked')} onClick={say} aria-label={t(`Linie ${number} Richtung ${unit.place}`, `Linea ${number} direzione ${unit.placeIt}`)}>
      <span className="line-badge">{number}</span>
      <span className="line-text">
        <span className="line-kicker">{t(unit.title, unit.titleIt)}</span>
        <span className="line-dest">
          {unit.placeEmoji} {t(unit.place, unit.placeIt)}
        </span>
      </span>
      <span className="line-count">{finished ? '✓' : `${done}/${total}`}</span>
    </button>
  )
}
