import type { Round } from '../components/ChoiceGame'
import { deAcc, deIndef, deOblique, itDef, itDefPl, itDel, itIndef, join, NOUNS, type Noun } from '../data/school/nouns'
import { getLang, t } from '../lib/i18n'
import { shuffle } from '../lib/util'
import { ReadWord } from '../components/SchoolArt'
import { textOption } from './options'
import { pickFocus, type Builder } from './types'

const GAP = '__'

/** Wrong plurals that sound possible: other endings on the same word. */
function wrongPlurals(x: Noun, it: boolean): string[] {
  if (it) {
    const stem = x.it.slice(0, -1)
    return [...new Set(['i', 'e', 'a', 'o'].map((v) => stem + v).concat(x.it + 's'))].filter((w) => w !== x.itPl)
  }
  const s = x.de
  const c = s.endsWith('e') ? [s + 's', s, s + 'r'] : /(el|er|en)$/.test(s) ? [s, s + 's', s + 'n'] : [s + 's', s + 'en', s + 'er', s + 'e', s]
  return c.filter((w) => w !== x.pl)
}

function round(x: Noun, level: number): Round {
  const it = getLang() === 'it'
  const word = it ? x.it : x.de
  const base = { item: x.de, columns: 3 }
  /** pick the right little word in front of `show` */
  const article = (prompt: string, answer: string, options: string[], show = word, before = ''): Round => ({
    ...base,
    prompt,
    visual: <ReadWord emoji={x.emoji}>{before}<b className="gap">{GAP}</b> {show}</ReadWord>,
    options: options.map((o) => textOption(o, o, `${before}${join(o, show)}`)),
    answer,
    columns: options.length === 4 ? 2 : options.length,
  })
  switch (level) {
    case 4:
      return it ? article('Quale articolo va bene?', itDef(x), ['il', 'la']) : article('Der, die oder das?', x.art, ['der', 'die', 'das'])
    case 5:
      return it ? article('Quale articolo va bene?', itDef(x), ['il', 'lo', 'la', "l'"]) : article('Ein oder eine?', deIndef(x), ['ein', 'eine'])
    case 6:
      if (it) return article('Un, uno, una o un’?', itIndef(x), ['un', 'uno', 'una', "un'"])
      return {
        ...base,
        prompt: 'Er, sie oder es?',
        visual: <ReadWord emoji={x.emoji}>{x.art} {word} = <b className="gap">{GAP}</b></ReadWord>,
        options: ['er', 'sie', 'es'].map((o) => textOption(o, o, o)),
        answer: { der: 'er', die: 'sie', das: 'es' }[x.art],
      }
    case 7:
    case 8: {
      if (it && level === 8) return article('Quale articolo va bene al plurale?', itDefPl(x), ['i', 'gli', 'le'], x.itPl)
      const pl = it ? x.itPl : x.pl
      return {
        ...base,
        prompt: it ? `Uno: ${word}. E due?` : `Eins: ${word}. Und zwei?`,
        say: it ? `${join(itIndef(x), word)}. E due?` : `${deIndef(x)} ${word}. Und zwei?`,
        visual: <ReadWord emoji={x.emoji + x.emoji}>{t('zwei', 'due')} <b className="gap">{GAP}</b></ReadWord>,
        // not read aloud: hearing the wrong forms would not help with writing them
        options: shuffle([pl, ...shuffle(wrongPlurals(x, it)).slice(0, 2)]).map((o) => ({ ...textOption(o, o), wide: false })),
        answer: pl,
      }
    }
    default:
      return it
        ? article('Del, dello, della o dell’?', itDel(x), ['del', 'dello', 'della', "dell'"])
        : article('Den, die oder das?', deAcc(x), ['den', 'die', 'das'], deOblique(x), 'Ich sehe ')
  }
}

/** Articles and plurals (German der/die/das, Italian il/lo/la/l' and their plurals). */
export const build: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const pool = NOUNS.filter((x) => {
    if (it && level === 4) return itDef(x) === 'il' || itDef(x) === 'la'
    if (it && level === 7) return x.it !== x.itPl
    if (!it && level === 8) return /[äöü]/i.test(x.pl) || x.pl === x.de
    if (!it && level === 7) return x.pl !== x.de
    return true
  })
  const words = pickFocus(pool, count, (x) => x.de, focus)
  // Italian lo/l'/un' are rare words: make sure a round has some of them
  if (it && (level === 5 || level === 6 || level === 9)) {
    const special = shuffle(pool.filter((x) => !['il', 'la'].includes(itDef(x)) && !words.includes(x))).slice(0, Math.floor(count / 3))
    words.splice(words.length - special.length, special.length, ...special)
  }
  return shuffle(words).map((x) => round(x, level))
}
