export type SolidId = 'kugel' | 'wuerfel' | 'quader' | 'zylinder' | 'kegel' | 'pyramide'

const C = { top: '#8db6dd', front: '#4f8fcf', side: '#1f5f99', line: 'rgba(0,0,0,0.25)' }

/** Solids drawn from slightly above. */
export function Solid({ id, size = 90 }: { id: SolidId; size?: number }) {
  const s = { stroke: C.line, strokeWidth: 2, strokeLinejoin: 'round' as const }
  const art = {
    kugel: (
      <>
        <circle cx={50} cy={50} r={40} fill={C.front} {...s} />
        <ellipse cx={37} cy={34} rx={12} ry={8} fill="#fff" opacity={0.45} transform="rotate(-30 37 34)" />
        <ellipse cx={50} cy={50} rx={40} ry={11} fill="none" stroke={C.side} strokeWidth={2} strokeDasharray="4 4" />
      </>
    ),
    wuerfel: (
      <>
        <polygon points="12,34 34,14 88,14 66,34" fill={C.top} {...s} />
        <polygon points="66,34 88,14 88,68 66,88" fill={C.side} {...s} />
        <rect x={12} y={34} width={54} height={54} fill={C.front} {...s} />
      </>
    ),
    quader: (
      <>
        <polygon points="4,44 22,28 96,28 78,44" fill={C.top} {...s} />
        <polygon points="78,44 96,28 96,62 78,78" fill={C.side} {...s} />
        <rect x={4} y={44} width={74} height={34} fill={C.front} {...s} />
      </>
    ),
    zylinder: (
      <>
        <path d="M22 22 V78 A28 10 0 0 0 78 78 V22 Z" fill={C.front} {...s} />
        <ellipse cx={50} cy={22} rx={28} ry={10} fill={C.top} {...s} />
      </>
    ),
    kegel: <path d="M50 8 L16 80 A34 11 0 0 0 84 80 Z" fill={C.front} {...s} />,
    pyramide: (
      <>
        <polygon points="50,10 8,80 62,92" fill={C.front} {...s} />
        <polygon points="50,10 62,92 94,70" fill={C.side} {...s} />
      </>
    ),
  }[id]
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      {art}
    </svg>
  )
}
