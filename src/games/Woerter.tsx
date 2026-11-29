import type { Round } from '../components/ChoiceGame'
import { AGREE_IT, CLASSES, COMPARE_DE, PAST, PERFECT, PRESENT, SENTENCES, type Gap } from '../data/school/grammar'
import { getLang, t } from '../lib/i18n'
import { coin, shuffle } from '../lib/util'
import { ReadWord, Story } from '../components/SchoolArt'
import { rowOption, textOption } from './options'
import { pickFocus, type Builder } from './types'

const GAP = '____'

function gap([sentence, base, right, wrong]: Gap, prompt: string): Round {
  const [before, after] = sentence.split('_')
  return {
    prompt,
    item: sentence,
    visual: (
      <Story>
        {before}
        <b className="gap">{GAP}</b>
        {after} <span className="muted">({base})</span>
      </Story>
    ),
    options: shuffle([right, ...wrong]).map((o) => rowOption(o, o)),
    answer: right,
    columns: 1,
  }
}

/** Grammar workshop: word classes, verb forms, comparison, past tenses, subject and verb. */
export const build: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const lang = it ? 'it' : 'de'
  if (level === 7) {
    const names = { n: t('Nomen', 'Nome'), v: t('Verb', 'Verbo'), a: t('Adjektiv', 'Aggettivo') }
    const pool = (['n', 'v', 'a'] as const).flatMap((k) => CLASSES[lang][k].map((w) => ({ w, k })))
    const words = pickFocus(pool, count, (x) => x.w, focus)
    return words.map(({ w, k }): Round => ({
      prompt: t('Welche Wortart ist das?', 'Che tipo di parola è?'),
      say: t(`Welche Wortart ist ${w}?`, `Che tipo di parola è ${w}?`),
      item: w,
      visual: <ReadWord>{w}</ReadWord>,
      options: (['n', 'v', 'a'] as const).map((x) => textOption(x, names[x], names[x])),
      answer: k,
      columns: 3,
      fact: t({ n: 'Nomen schreibt man groß.', v: 'Verben sagen, was man tut.', a: 'Adjektive sagen, wie etwas ist.' }[k], { n: 'I nomi indicano persone, animali e cose.', v: 'I verbi dicono cosa si fa.', a: 'Gli aggettivi dicono com’è una cosa.' }[k]),
    }))
  }
  if (level === 8) return pickFocus(PRESENT[lang], count, (x) => x[0], focus).map((x) => gap(x, t('Welche Form passt?', 'Quale forma va bene?')))
  if (level === 9 && it) return pickFocus(AGREE_IT, count, (x) => x[0], focus).map((x) => gap(x, 'Quale aggettivo va bene?'))
  if (level === 9) {
    return pickFocus(COMPARE_DE, count, (x) => x[0], focus).map(([a, b, c, wrongB, wrongC]): Round => {
      const second = coin()
      return {
        prompt: 'Wie geht es weiter?',
        say: second ? `${a}, und dann? Wie geht es weiter?` : `${a}, ${b}, und dann? Wie geht es weiter?`,
        item: a,
        visual: <Story>{second ? `${a} – ` : `${a} – ${b} – `}<b className="gap">{GAP}</b>{second ? ` – ${c}` : ''}</Story>,
        options: shuffle(second ? [b, ...wrongB] : [c, ...wrongC]).map((o) => rowOption(o, o)),
        answer: second ? b : c,
        columns: 1,
      }
    })
  }
  if (level === 10) {
    return pickFocus(PAST[lang], count, (x) => x[0], focus).map(([now, past, wrong]): Round => ({
      prompt: t('Welche Vergangenheit passt?', 'Quale passato va bene?'),
      item: now,
      visual: (
        <Story>
          {t(`Heute ${now} ich. Gestern `, `Oggi ${now}. Una volta `)}
          <b className="gap">{GAP}</b>
          {t(' ich.', '.')}
        </Story>
      ),
      options: shuffle([past, ...wrong]).map((o) => rowOption(o, o)),
      answer: past,
      columns: 1,
    }))
  }
  if (level === 11) return pickFocus(PERFECT[lang], count, (x) => x[0], focus).map((x) => gap(x, t('Welches Wort passt?', 'Quale parola va bene?')))
  return pickFocus(SENTENCES[lang], count, (x) => x[0], focus).map((parts): Round => {
    const subject = coin()
    const verb = parts[1]
    return {
      prompt: subject ? t(`Wer oder was ${verb} hier? Finde das Subjekt.`, `Chi ${verb}? Trova il soggetto.`) : t('Finde das Verb im Satz.', 'Trova il verbo nella frase.'),
      item: parts[0],
      visual: <Story>{parts.join(' ')}.</Story>,
      options: shuffle(parts.map((x, i) => rowOption(String(i), x))),
      answer: subject ? '0' : '1',
      columns: 1,
    }
  })
}
