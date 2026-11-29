// Shared answer cards for the school games.
import type { Option } from '../components/ChoiceGame'
import { shuffle } from '../lib/util'

/** The answer plus n-1 plausible wrong numbers (answer ± one of the steps), all different, within [min, max]. */
export function withWrong(answer: number, n: number, steps: number[], min = 0, max = Infinity): number[] {
  const ok = (x: number) => x !== answer && x >= min && x <= max
  const pool = [...new Set(steps.flatMap((s) => [answer + s, answer - s]).filter(ok))]
  const out = [answer, ...shuffle(pool).slice(0, n - 1)]
  for (let k = 1; out.length < n && k < 100; k++) for (const x of [answer + k, answer - k]) if (out.length < n && ok(x) && !out.includes(x)) out.push(x)
  return shuffle(out)
}

/** Number cards. `say` may differ from the digits (units, letters). */
export const numberOptions = (values: number[], show: (n: number) => string = String, say: (n: number) => string = show): Option[] =>
  values.map((v) => ({ key: String(v), node: <span className={'num-opt' + (show(v).length > 2 ? ' small' : '')}>{show(v)}</span>, say: say(v) }))

/** A text-only card. Without `say` the child has to read it. */
export const textOption = (key: string, label: string, say?: string): Option => ({ key, node: <span className={'text-opt' + (label.length > 14 ? ' long' : label.length > 7 ? ' mid' : '')}>{label}</span>, say, wide: label.length > 14 })

/** Full-width text cards below each other (sentences). */
export const rowOption = (key: string, label: string, say?: string): Option => ({ key, node: <span className="row-label">{label}</span>, say, wide: true })

export const picOption = (key: string, emoji: string, say?: string): Option => ({ key, node: <span className="emoji-opt">{emoji}</span>, say })
