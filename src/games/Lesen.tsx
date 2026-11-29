import type { Round } from '../components/ChoiceGame'
import { CLOZE_DE, CLOZE_IT, TEXTS, TRUE_FALSE, type Text } from '../data/school/reading'
import { WORDS, type Word } from '../data/words'
import { getLang, t } from '../lib/i18n'
import { pickN, shuffle } from '../lib/util'
import { ReadWord, Story } from '../components/SchoolArt'
import { picOption, rowOption, textOption } from './options'
import { pickFocus, wordOf, type Builder } from './types'

/** Words a beginner can sound out: short and without letter groups that sound different. */
const EASY_DE = /^(?!.*(sch|ch|ck|tz|ie|ei|eu|au|äu|qu|ph|st|sp|pf|th|[vyxß]))[a-zäöü]{2,5}$/i
const EASY_IT = /^(?!.*(ch|gh|gn|gl|sc|qu|c[ei]|g[ei]|(.)\2))[a-z]{3,5}$/i
/** pictures whose word is not certain enough to be read and matched */
const UNCLEAR = new Set(['Tasse', 'Wurm', 'Hemd', 'Nuss', 'Lupe', 'Kamera', 'Lampe'])

/** Wrong answers that start like the word, so the first letter alone doesn't give it away. */
function similar(pool: Word[], w: Word, n: number) {
  const first = wordOf(w)[0].toLowerCase()
  const same = pickN(pool, n, (x) => x === w || wordOf(x)[0].toLowerCase() !== first)
  return [...same, ...pickN(pool, n, (x) => x === w || same.includes(x))].slice(0, n)
}

function word(w: Word, pool: Word[], level: number): Round {
  const n = level === 4 ? 2 : 3
  const opts = shuffle([w, ...similar(pool, w, n)])
  if (level === 6) {
    return {
      prompt: t('Welches Wort passt zum Bild?', 'Quale parola va con la figura?'),
      item: w.de,
      visual: <div className="word-card"><span className="word-emoji">{w.emoji}</span></div>,
      options: opts.slice().map((o) => textOption(o.de, wordOf(o))).map((o) => ({ ...o, wide: false })),
      answer: w.de,
      columns: 2,
    }
  }
  return {
    prompt: t('Lies das Wort. Welches Bild passt?', 'Leggi la parola. Quale figura va bene?'),
    item: w.de,
    visual: <ReadWord>{wordOf(w)}</ReadWord>,
    options: opts.map((o) => picOption(o.de, o.emoji, wordOf(o))),
    answer: w.de,
    columns: n === 2 ? 3 : 2,
  }
}

const question = (x: Text, i: number): Round => ({
  prompt: t(...x.qs[i].q),
  say: `${t('Lies den Text.', 'Leggi il testo.')} ${t(...x.qs[i].q)}`,
  item: `${x.id}:${i}`,
  visual: <Story title={`${x.emoji} ${t(...x.title)}`}>{t(...x.text)}</Story>,
  options: shuffle(x.qs[i].a.map((a, k) => rowOption(String(k), t(...a)))),
  answer: '0',
  columns: 1,
})

/** Reading: words, then sentences, then texts. Berli never reads the target aloud. */
export const build: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  if (level <= 6) {
    const known = WORDS.filter((w) => !UNCLEAR.has(w.de) && !wordOf(w).includes(' '))
    const easy = known.filter((w) => (it ? EASY_IT : EASY_DE).test(wordOf(w)))
    const pool = level === 4 ? easy : known.filter((w) => wordOf(w).length <= 9)
    return pickFocus(pool, count, (w) => w.de, focus).map((w) => word(w, pool, level))
  }
  if (level === 7) {
    return pickFocus(TRUE_FALSE, count, (x) => x.de, focus).map((x): Round => ({
      prompt: t('Lies den Satz. Stimmt das?', 'Leggi la frase. È vero?'),
      item: x.de,
      visual: <Story>{t(x.de, x.it)}</Story>,
      options: [
        { key: 'ja', node: <span className="text-opt">👍 {t('Ja', 'Sì')}</span>, say: t('Ja', 'Sì') },
        { key: 'nein', node: <span className="text-opt">👎 {t('Nein', 'No')}</span>, say: t('Nein', 'No') },
      ],
      answer: x.ok ? 'ja' : 'nein',
      columns: 2,
    }))
  }
  if (level === 8) {
    return pickFocus(it ? CLOZE_IT : CLOZE_DE, count, (x) => x[0], focus).map(([sentence, right, wrong]): Round => {
      const [before, after] = sentence.split('_')
      return {
        prompt: t('Lies den Satz. Welches Wort fehlt?', 'Leggi la frase. Quale parola manca?'),
        item: sentence,
        visual: (
          <Story>
            {before}
            <b className="gap">____</b>
            {after}
          </Story>
        ),
        options: shuffle([right, ...wrong]).map((o) => rowOption(o, o)),
        answer: right,
        columns: 1,
      }
    })
  }
  const pool = TEXTS.filter((x) => x.level === level)
  const focused = (focus ?? []).flatMap((f) => {
    const x = TEXTS.find((y) => y.id === f.split(':')[0])
    return x ? [question(x, Number(f.split(':')[1]))] : []
  })
  // all questions about one text come one after the other
  const fresh = shuffle(pool).flatMap((x) => x.qs.map((_, i) => ({ x, i })))
  return [...focused, ...fresh.filter((q) => !focused.some((r) => r.item === `${q.x.id}:${q.i}`)).map((q) => question(q.x, q.i))].slice(0, count)
}
