import type { Round } from '../components/ChoiceGame'
import { PROBLEMS } from '../data/school/problems'
import { t } from '../lib/i18n'
import { drawUnique } from '../lib/util'
import { Story } from '../components/SchoolArt'
import { numberOptions, withWrong } from './options'
import type { Builder } from './types'

/** Word problems: the story stays on screen and is read aloud, so reading speed doesn't decide. */
export const build: Builder = (level, { count = 6 }) =>
  drawUnique(count, () => PROBLEMS[level](), (p) => p.text[0].replace(/\d+|Mia|Tom|Leni|Ali|Sofia|Emil|Nora|Paul/g, '')).map((p): Round => {
    const [text, ask] = [t(...p.text), t(...p.ask)]
    const unit = p.unit ? ` ${p.unit}` : ''
    const steps = p.res > 100 ? [10, 100, 1, 20] : p.res > 20 ? [1, 10, 2, 5] : [1, 2, 3]
    return {
      prompt: ask,
      say: `${text} ${ask}`,
      visual: <Story title={p.emoji}>{text}</Story>,
      options: numberOptions(withWrong(p.res, 4, steps, 1), (n) => `${n}${unit}`, String),
      answer: String(p.res),
      columns: 2,
    }
  })
