/** Berli's Wundertüte: a folded paper bag with a star sticker (drawn, so it is not a gift box or chest). */
export function PaperBag({ size = 48 }: { size?: number }) {
  // five-point star around (50, 68)
  const star = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 5 : 12
    const a = (Math.PI / 5) * i - Math.PI / 2
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(68 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 100 112" width={size} height={size * 1.12} aria-hidden className="paper-bag">
      <path d="M17 32 L83 32 L89 103 Q89 108 84 108 L16 108 Q11 108 11 103 Z" fill="#D9A066" stroke="#A8743F" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 40 L28 100 M70 40 L72 100" stroke="#C48A50" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M17 33 L17 17 L25 24 L33 15 L41 24 L50 15 L59 24 L67 15 L75 24 L83 17 L83 33 Z" fill="#C98F55" stroke="#A8743F" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="50" cy="68" r="18" fill="#F2A93B" stroke="#C9862A" strokeWidth="2" />
      <polygon points={star} fill="#fff" />
    </svg>
  )
}
