// Pictures for the school games: number frames, blocks, rulers, figures, texts.
import type { ReactNode } from 'react'
import { POLY } from '../data/school/shapes'
import { Shape } from './Shape'

/** A text to read: a short story, a word problem or a single sentence. */
export const Story = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className={'story' + (String(children).length > 150 ? ' long' : '')}>
    {title && <b className="story-title">{title}</b>}
    <span>{children}</span>
  </div>
)

export const ReadWord = ({ children, emoji }: { children: ReactNode; emoji?: string }) => (
  <div className="read-word">
    {emoji && <span className="word-emoji small">{emoji}</span>}
    <span className="read-text">{children}</span>
  </div>
)

/** A sum in big type; "?" marks what is asked for. */
export const Equation = ({ text, children }: { text: string; children?: ReactNode }) => (
  <div className="math">
    <div className={'math-eq' + (text.length > 10 ? ' long' : '')}>
      {text.split(' ').map((x, i) => (
        <span key={i} className={x === '?' ? 'math-q' : /^\d/.test(x) ? '' : 'math-op'}>
          {x}
        </span>
      ))}
    </div>
    {children}
  </div>
)

/** Sum written in columns, as in the third school year. */
export const Column = ({ a, b, op }: { a: number; b: number; op: string }) => (
  <div className="math">
    <div className="math-col">
      <span>{a}</span>
      <span>
        <span className="math-op">{op}</span> {b}
      </span>
      <span className="math-col-line" />
      <span className="math-q">?</span>
    </div>
  </div>
)

/** Frame of twenty dots in two rows of ten (a gap after five). */
export const Frame20 = ({ a, b = 0, minus = false }: { a: number; b?: number; minus?: boolean }) => (
  <div className="frame20" aria-hidden>
    {[0, 1].map((row) => (
      <div key={row} className="frame20-row">
        {Array.from({ length: 10 }, (_, c) => {
          const i = row * 10 + c
          const cls = minus ? (i < a - b ? ' a' : i < a ? ' a crossed' : '') : i < a ? ' a' : i < a + b ? ' b' : ''
          return <i key={c} className={'f20' + cls} />
        })}
      </div>
    ))}
  </div>
)

/** Hundreds (squares), tens (bars) and ones (cubes). */
export function Blocks({ n }: { n: number }) {
  const h = Math.floor(n / 100)
  const z = Math.floor(n / 10) % 10
  const e = n % 10
  const u = h ? 6 : 10
  return (
    <div className="blocks" style={{ ['--u' as string]: `${u}px` } as React.CSSProperties} aria-hidden>
      {h > 0 && <div className="blocks-group">{Array.from({ length: h }, (_, i) => <i key={i} className="blk h" />)}</div>}
      {z > 0 && <div className="blocks-group">{Array.from({ length: z }, (_, i) => <i key={i} className="blk z" />)}</div>}
      {e > 0 && <div className="blocks-group ones">{Array.from({ length: e }, (_, i) => <i key={i} className="blk e" />)}</div>}
    </div>
  )
}

/** Number line from 0 to 100 with an arrow at n. */
export function NumberLine({ n }: { n: number }) {
  const x = (v: number) => 14 + v * 3
  return (
    <svg className="numline" viewBox="0 0 328 92" aria-hidden>
      <line x1={x(0)} y1={56} x2={x(100)} y2={56} stroke="#635d6b" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={x(i * 10)} y1={i % 5 ? 48 : 43} x2={x(i * 10)} y2={i % 5 ? 64 : 69} stroke="#635d6b" strokeWidth={i % 5 ? 2 : 3} />
      ))}
      {[0, 50, 100].map((v) => (
        <text key={v} x={x(v)} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill="#635d6b" fontFamily="Andika, sans-serif">
          {v}
        </text>
      ))}
      <path d={`M${x(n)} 52 l-9 -16 h5 v-24 h8 v24 h5 z`} fill="#b5442c" />
    </svg>
  )
}

/** Dots in rows: a rows of b. */
export const DotArray = ({ rows, cols }: { rows: number; cols: number }) => (
  <div className="dot-array" aria-hidden>
    {Array.from({ length: rows }, (_, r) => (
      <div key={r}>{Array.from({ length: cols }, (_, c) => <i key={c} />)}</div>
    ))}
  </div>
)

/** A ruler with a pencil on it: how many centimetres? */
export function Ruler({ cm }: { cm: number }) {
  const x = (v: number) => 14 + v * 25
  return (
    <svg className="numline" viewBox="0 0 330 110" aria-hidden>
      <rect x={x(0)} y={14} width={cm * 25 - 14} height={20} rx={4} fill="#f2a93b" />
      <path d={`M${x(cm) - 14} 14 L${x(cm)} 24 L${x(cm) - 14} 34 Z`} fill="#8d5524" />
      <rect x={2} y={44} width={326} height={56} rx={8} fill="#fdefd6" stroke="#c9862a" strokeWidth={2} />
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i}>
          <line x1={x(i)} y1={44} x2={x(i)} y2={66} stroke="#2b2733" strokeWidth={2} />
          {i < 12 && <line x1={x(i + 0.5)} y1={44} x2={x(i + 0.5)} y2={56} stroke="#2b2733" strokeWidth={1.2} />}
          <text x={x(i)} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill="#2b2733" fontFamily="Andika, sans-serif">
            {i}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function Poly({ id, size = 90 }: { id: string; size?: number }) {
  const p = POLY.find((x) => x.id === id)!
  if (id === 'kreis' || id === 'quadrat' || id === 'rechteck' || id === 'dreieck') return <Shape shape={id} color="#1d6fd1" size={size} />
  const pts = Array.from({ length: p.n }, (_, i) => {
    const a = (i / p.n) * 2 * Math.PI - Math.PI / 2
    return `${50 + 44 * Math.cos(a)},${52 + 44 * Math.sin(a)}`
  })
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <polygon points={pts.join(' ')} fill="#1d6fd1" stroke="rgba(0,0,0,0.15)" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  )
}

/** A rectangle (with a corner cut out when cut > 0) on squared paper. */
export function Squares({ w, h, cut = 0 }: { w: number; h: number; cut?: number }) {
  const u = 26
  const on = (x: number, y: number) => !(x >= w - cut && y < cut)
  return (
    <svg width={Math.min(320, (w + 1) * u)} viewBox={`${-u / 2} ${-u / 2} ${(w + 1) * u} ${(h + 1) * u}`} aria-hidden>
      {Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => on(x, y) && <rect key={`${x}-${y}`} x={x * u} y={y * u} width={u} height={u} fill="#fce7c3" stroke="#c9862a" strokeWidth={1.5} />))}
    </svg>
  )
}

/** A rectangle with its side lengths written next to it. */
export function Sides({ w, h, unit }: { w: number; h: number; unit: string }) {
  const k = 150 / Math.max(w, h)
  const [pw, ph] = [w * k, h * k]
  return (
    <svg width={pw + 90} height={ph + 46} viewBox={`0 0 ${pw + 90} ${ph + 46}`} aria-hidden>
      <rect x={10} y={8} width={pw} height={ph} fill="#dceaf7" stroke="#1f5f99" strokeWidth={4} strokeLinejoin="round" />
      <text x={10 + pw / 2} y={ph + 36} textAnchor="middle" fontSize={22} fontWeight={700} fill="#2b2733" fontFamily="Andika, sans-serif">{`${w} ${unit}`}</text>
      <text x={pw + 20} y={ph / 2 + 16} fontSize={22} fontWeight={700} fill="#2b2733" fontFamily="Andika, sans-serif">{`${h} ${unit}`}</text>
    </svg>
  )
}

/** how a figure's triangle looks here: all sides equal, so it has three axes */
export const AxisShape = ({ id }: { id: string }) =>
  id === 'herz' ? <Shape shape="herz" color="#e63946" size={140} /> : id === 'dreieck' ? (
    <svg width={140} height={140} viewBox="0 0 100 100" aria-hidden>
      <polygon points="50,10 94,86 6,86" fill="#1d6fd1" stroke="rgba(0,0,0,0.15)" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  ) : <Poly id={id} size={140} />
