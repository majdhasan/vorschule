import type { Round } from '../components/ChoiceGame'
import { drawUnique, pick, randInt, shuffle } from '../lib/util'
import { t } from '../lib/i18n'
import { Blocks, Equation, Frame20, NumberLine } from '../components/SchoolArt'
import { numberOptions, textOption, withWrong } from './options'
import type { Builder } from './types'

// item = "kind:number[:second number]"
type Draw = () => string
const DRAW: Record<number, Draw> = {
  4: () => `f:${randInt(6, 20)}`,
  5: () => `${pick(['n', 'v'])}:${randInt(2, 19)}`,
  6: () => {
    const n = randInt(5, 20)
    return `z:${n}:${randInt(Math.max(1, n - 10), Math.min(10, n - 1))}`
  },
  7: () => `b:${randInt(21, 99)}`,
  8: () => {
    const kind = pick(['n', 'v', 'zn'])
    return `${kind}:${kind === 'zn' ? randInt(1, 8) * 10 + randInt(1, 9) : pick([randInt(21, 98), randInt(2, 9) * 10, randInt(2, 8) * 10 + 9])}`
  },
  9: () => `l:${randInt(1, 19) * 5}`,
  10: () => `b:${pick([randInt(101, 999), randInt(1, 9) * 100 + randInt(1, 9), randInt(1, 9) * 100 + randInt(1, 9) * 10])}`,
  11: () => `${pick(['rz', 'rh'])}:${randInt(11, 98) * 10 + pick([1, 2, 3, 4, 6, 7, 8, 9])}`,
  12: () => `s:${randInt(1, 9)}${pick([0, randInt(1, 9)])}${randInt(0, 9)}`,
}

/** a voice would read "1 Zehner" as "eins Zehner" */
const digit = (n: number, word: string) => (n === 1 ? `einen ${word}` : `${n} ${word}`)

function round(item: string, level: number): Round {
  const [kind, ns, ms] = item.split(':')
  const n = Number(ns)
  const base = { item, columns: 2 }
  switch (kind) {
    case 'f':
      return { ...base, prompt: t('Wie viele Punkte sind das? Schau geschickt!', 'Quanti punti sono? Guarda bene le file!'), visual: <Frame20 a={n} />, options: numberOptions(withWrong(n, 4, [1, 2, 5], 0, 20)), answer: ns }
    case 'b':
      return {
        ...base,
        prompt: n > 99 ? t('Hunderter, Zehner, Einer: Welche Zahl ist das?', 'Centinaia, decine e unità: che numero è?') : t('Zehner und Einer: Welche Zahl ist das?', 'Decine e unità: che numero è?'),
        visual: <Blocks n={n} />,
        options: numberOptions(withWrong(n, 4, n > 99 ? [10, 100, 1, 90] : [1, 10, 9, 11], 1, n > 99 ? 999 : 99)),
        answer: ns,
      }
    case 'n':
    case 'v': {
      const res = kind === 'n' ? n + 1 : n - 1
      return {
        ...base,
        prompt: kind === 'n' ? t(`Welche Zahl kommt gleich nach ${n}?`, `Quale numero viene subito dopo ${n}?`) : t(`Welche Zahl kommt gleich vor ${n}?`, `Quale numero viene subito prima di ${n}?`),
        visual: <Equation text={kind === 'n' ? `${n} ?` : `? ${n}`} />,
        options: numberOptions(withWrong(res, 4, level <= 6 ? [2, 3, 4] : [2, 10, 11, 9], 0, level <= 6 ? 20 : 100)),
        answer: String(res),
      }
    }
    case 'z': {
      const m = Number(ms)
      return {
        ...base,
        prompt: t(`${n} ist ${m} und wie viel noch?`, `${n} è ${m} e quanto ancora?`),
        visual: (
          <div className="num-house" aria-hidden>
            <span className="roof">{n}</span>
            <span>{m}</span>
            <span className="math-q">?</span>
          </div>
        ),
        options: numberOptions(withWrong(n - m, 4, [1, 2, 3], 0, 20)),
        answer: String(n - m),
      }
    }
    case 'zn': {
      const lo = Math.floor(n / 10) * 10
      const pair = (x: number) => t(`${x} und ${x + 10}`, `${x} e ${x + 10}`)
      return {
        ...base,
        prompt: t(`Zwischen welchen Zehnern liegt ${n}?`, `Tra quali decine si trova ${n}?`),
        visual: <Equation text={String(n)} />,
        options: withWrong(lo, 3, [10, 20], 0, 90).map((x) => textOption(String(x), pair(x), pair(x))),
        answer: String(lo),
        columns: 1,
      }
    }
    case 'l':
      return { ...base, prompt: t('Auf welche Zahl zeigt der Pfeil?', 'Quale numero indica la freccia?'), visual: <NumberLine n={n} />, options: numberOptions(withWrong(n, 4, [10, 20, 30, 15], 0, 100)), answer: ns }
    case 'rz':
    case 'rh': {
      const step = kind === 'rz' ? 10 : 100
      const res = Math.round(n / step) * step
      return {
        ...base,
        prompt: kind === 'rz' ? t(`Runde ${n} auf Zehner.`, `Arrotonda ${n} alle decine.`) : t(`Runde ${n} auf Hunderter.`, `Arrotonda ${n} alle centinaia.`),
        visual: <Equation text={`${n} ≈ ?`} />,
        options: numberOptions(withWrong(res, 4, kind === 'rz' ? [10, 20, 100] : [100, 10, 50], 0, 1000)),
        answer: String(res),
        fact: t('Ab der Fünf runden wir auf.', 'Dal cinque in su si arrotonda per eccesso.'),
      }
    }
    default: {
      // digits: hundreds, tens, ones
      const [h, z, e] = ns.split('').map(Number)
      const wrong = [`${h}${e}${z}`, `${z || e || h}${h}${e}`, `${e || h}${z}${h}`, `${h}${z}${(e + 1) % 10}`, `${h}${(z + 1) % 10}${e}`].map(Number)
      const opts = [...new Set([n, ...shuffle(wrong.filter((x) => x !== n && x > 99))])].slice(0, 4)
      return {
        ...base,
        prompt: t(`Welche Zahl hat ${digit(h, 'Hunderter')}, ${digit(z, 'Zehner')} und ${digit(e, 'Einer')}?`, `Quale numero ha ${h === 1 ? 'un centinaio' : `${h} centinaia`}, ${z === 1 ? 'una decina' : `${z} decine`} e ${e === 1 ? "un'unità" : `${e} unità`}?`),
        visual: <div className="hze" aria-hidden>{[[t('H', 'h'), h], [t('Z', 'da'), z], [t('E', 'u'), e]].map(([l, d]) => <span key={l}><small>{l}</small>{d}</span>)}</div>,
        options: numberOptions(shuffle(opts)),
        answer: String(n),
      }
    }
  }
}

/** Number sense: quantities, neighbours, place value, the number line and rounding. */
export const build: Builder = (level, { focus, count = 6 }) => drawUnique(count, (i) => focus?.[i] ?? DRAW[level](), (x) => x).map((x) => round(x, level))
