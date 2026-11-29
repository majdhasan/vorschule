import type { Round } from '../components/ChoiceGame'
import { RHYME_GROUPS, RHYME_GROUPS_IT } from '../data/words'
import { getLang } from '../lib/i18n'
import { pick, pickN, shuffle } from '../lib/util'
import { textOption } from './options'
import type { Builder } from './types'

/** 1. Klasse: the answers are written words the child reads (6 = find the one that does not rhyme). */
const reading: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const GROUPS = it ? RHYME_GROUPS_IT : RHYME_GROUPS
  const usable = level === 6 ? GROUPS.filter((g) => g.length >= 3) : GROUPS
  const focused = [...new Set((focus ?? []).map((f) => usable.find((g) => g.some((w) => w.word === f))).filter((g) => !!g))]
  const groups = [...focused, ...pickN(usable, count, (g) => focused.includes(g))].slice(0, count)
  return groups.map((g): Round => {
    const others = GROUPS.filter((x) => x !== g).flat()
    if (level === 6) {
      const odd = pick(others)
      return {
        prompt: it ? 'Quale parola non fa rima con le altre?' : 'Welches Wort reimt sich nicht?',
        item: g[0].word,
        options: shuffle([...shuffle(g).slice(0, 3), odd]).map((o) => ({ ...textOption(o.word, o.word), wide: false })),
        answer: odd.word,
        columns: 2,
      }
    }
    // a word from the mistakes list stays the one that is asked for
    const target = g.find((w) => focus?.includes(w.word)) ?? pick(g)
    const correct = pick(g.filter((w) => w !== target))
    const opts = shuffle([correct, ...pickN(others, level === 4 ? 2 : 3, (w) => w.word === target.word || w.word === correct.word)])
    return {
      prompt: it ? `Cosa fa rima con «${target.word}»? Leggi!` : `Was reimt sich auf „${target.word}“? Lies!`,
      say: it ? `Cosa fa rima con ${target.word}? Leggi le parole.` : `Was reimt sich auf ${target.word}? Lies die Wörter.`,
      item: target.word,
      visual: (
        <div className="word-card">
          <span className="word-emoji">{target.emoji}</span>
          <span className="word-text">{target.word}</span>
        </div>
      ),
      options: opts.map((o) => ({ ...textOption(o.word, o.word), wide: false })),
      answer: correct.word,
      columns: level === 4 ? 3 : 2,
    }
  })
}

const preschool: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const GROUPS = it ? RHYME_GROUPS_IT : RHYME_GROUPS
  const focused = (focus ?? []).map((f) => GROUPS.find((g) => g.some((w) => w.word === f))).filter((g) => !!g)
  const groups = [...focused, ...pickN(GROUPS, count, (g) => focused.includes(g))].slice(0, count)
  return groups.map((g, gi): Round => {
    const fw = focus?.find((f) => g.some((w) => w.word === f))
    const target = fw ? g.find((w) => w.word === fw)! : shuffle(g)[0]
    const correct = pick(g.filter((w) => w.word !== target.word))
    const others = GROUPS.filter((x) => x !== g).flat()
    const nOpts = level === 1 ? 3 : 4
    const opts = shuffle([correct, ...pickN(others, nOpts - 1, (w) => w.word === target.word || w.word === correct.word)])
    return {
      prompt: it ? `Cosa fa rima con «${target.word}»?` : `Was reimt sich auf „${target.word}“?`,
      say: it ? `Cosa fa rima con ${target.word}?` : `Was reimt sich auf ${target.word}?`,
      readOptions: true,
      item: target.word,
      visual: (
        <div className="word-card" key={gi}>
          <span className="word-emoji">{target.emoji}</span>
          <span className="word-text">{target.word}</span>
        </div>
      ),
      options: opts.map((o) => ({
        key: o.word,
        node: (
          <span className="pic-opt">
            <span className="emoji-opt">{o.emoji}</span>
            {level < 3 && <span className="pic-label">{o.word}</span>}
          </span>
        ),
        say: o.word,
      })),
      answer: correct.word,
      columns: nOpts === 3 ? 3 : 2,
    }
  })
}

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : reading)(level, ctx)
