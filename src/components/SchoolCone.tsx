import { useId } from 'react'

/** Berli's Schultüte: the surprise at the end of the last line (drawn, no emoji exists). */
export function SchoolCone({ size = 48 }: { size?: number }) {
  const clip = useId()
  const cone = 'M18 44 L82 44 L53 114 Q50 120 47 114 Z'
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} aria-hidden className="school-cone">
      <defs>
        <clipPath id={clip}>
          <path d={cone} />
        </clipPath>
      </defs>
      <path d="M24 46 C 20 24, 36 26, 40 8 C 47 20, 55 16, 60 4 C 64 22, 80 20, 76 46 Z" fill="#D9CBEF" stroke="#7B5EA7" strokeWidth="2.5" strokeLinejoin="round" />
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="40" width="100" height="80" fill="#F2A93B" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={-30 + i * 26} y="10" width="11" height="140" fill="#1F5F99" transform="rotate(28 50 80)" />
        ))}
        <circle cx="44" cy="70" r="4" fill="#fff" />
        <circle cx="60" cy="86" r="3" fill="#fff" />
      </g>
      <path d={cone} fill="none" stroke="#2B2733" strokeOpacity="0.3" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="14" y="38" width="72" height="11" rx="5.5" fill="#B5442C" />
      <path d="M50 42 C 38 28, 26 38, 37 47 Z M50 42 C 62 28, 74 38, 63 47 Z" fill="#B5442C" stroke="#8F3421" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="50" cy="43" r="4.5" fill="#8F3421" />
    </svg>
  )
}
