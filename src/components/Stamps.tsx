import { t } from '../lib/i18n'

/** A stop's 0–3 ticket stamps. `landing` animates that stamp onto the ticket. */
export function Stamps({ n, color, size = 20, landing }: { n: number; color: string; size?: number; landing?: number }) {
  return (
    <span className="stamps" role="img" aria-label={t(`${n} von 3 Stempeln`, `${n} timbri su 3`)} style={{ ['--c' as string]: color, ['--s' as string]: `${size}px` } as React.CSSProperties}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={'stamp' + (i < n ? ' on' : '') + (landing === i ? ' land' : '')}>
          {i < n ? '✓' : ''}
        </span>
      ))}
    </span>
  )
}
