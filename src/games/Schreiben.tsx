import type { Round } from '../components/ChoiceGame'
import { SPELLING_DE, SPELLING_IT } from '../data/school/spelling'
import { getLang, t } from '../lib/i18n'
import { shuffle } from '../lib/util'
import { ReadWord } from '../components/SchoolArt'
import { rowOption, textOption } from './options'
import { pickFocus, type Builder } from './types'

/** Spelling: the word is spoken and shown with a gap; the pieces are read by the child, not by Berli. */
export const build: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const pool = (it ? SPELLING_IT : SPELLING_DE)[level]
  return pickFocus(pool, count, (x) => x[3], focus).map(([gap, right, wrong, word, emoji, fact]): Round => {
    const sentence = gap.includes(' ')
    const opts = shuffle([right, ...wrong])
    const say = it ? (sentence ? `Cosa manca? ${word}` : `Come si scrive ${word}?`) : `Wie schreibt man ${word}?`
    if (!gap) {
      return {
        prompt: t('Welches Wort ist richtig geschrieben?', 'Quale parola è scritta bene?'),
        say,
        item: word,
        visual: <div className="word-card"><span className="word-emoji">{emoji}</span></div>,
        options: opts.map((o) => rowOption(o, o)),
        answer: right,
        fact,
        columns: 1,
      }
    }
    const [before, after] = gap.split('_')
    return {
      prompt: sentence ? t('Was fehlt?', 'Cosa manca?') : t('Welche Buchstaben fehlen?', 'Quali lettere mancano?'),
      say,
      item: word,
      visual: (
        <ReadWord emoji={emoji}>
          {before}
          <b className="gap">_</b>
          {after}
        </ReadWord>
      ),
      // only the beginners' vowels are named; everything else is read
      options: opts.map((o) => textOption(o, o, level === 4 ? (it ? o : o.toUpperCase()) : undefined)),
      answer: right,
      fact,
      columns: opts.length,
    }
  })
}
