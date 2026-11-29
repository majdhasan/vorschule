/** Schematic euro coins and notes: colour, size and number, nothing of the real artwork. */
const COIN: Record<number, { size: number; cls: string }> = {
  1: { size: 44, cls: 'copper' }, 2: { size: 48, cls: 'copper' }, 5: { size: 52, cls: 'copper' },
  10: { size: 50, cls: 'gold' }, 20: { size: 55, cls: 'gold' }, 50: { size: 60, cls: 'gold' },
  100: { size: 58, cls: 'one' }, 200: { size: 64, cls: 'two' },
}

export function Coin({ cents }: { cents: number }) {
  const c = COIN[cents]
  return (
    <span className={'coin ' + c.cls} style={{ width: c.size, height: c.size }} aria-hidden>
      <span>
        {cents >= 100 ? cents / 100 : cents}
        <small>{cents >= 100 ? '€' : 'ct'}</small>
      </span>
    </span>
  )
}

export function Note({ cents }: { cents: number }) {
  return (
    <span className={`banknote n${cents / 100}`} aria-hidden>
      {cents / 100} <small>€</small>
    </span>
  )
}

/** A pile of money, notes first, biggest first. */
export function Money({ parts }: { parts: number[] }) {
  return (
    <div className="money">
      {[...parts].sort((a, b) => b - a).map((c, i) => (c >= 500 ? <Note key={i} cents={c} /> : <Coin key={i} cents={c} />))}
    </div>
  )
}
