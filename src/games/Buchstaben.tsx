import type { Round } from '../components/ChoiceGame'
import { ALPHABET, ALPHABET_IT } from '../data/words'
import { getLang, IT_LETTER } from '../lib/i18n'
import { coin, drawUnique, pick, pickN, shuffle } from '../lib/util'
import { NOUNS } from '../data/school/nouns'
import { rowOption } from './options'
import { pickFocus, type Builder } from './types'

const EASY = 'AEIOMLSNTRBPKDFHUW'.split('')
const EASY_IT = 'AEIOUMLSNTRPCDFB'.split('')

/** 1. and 2. Klasse: the order of the alphabet, first letters, then words. */
const abc: Builder = (level, { focus, count = 6 }) => {
  const it = getLang() === 'it'
  const ABC = it ? ALPHABET_IT : ALPHABET
  const nm = (l: string) => (it ? IT_LETTER[l] : l)
  if (level <= 6) {
    // item "M>" = after M, "M<" = before M, "M-" = between M and the letter after next
    const kinds = level === 4 ? ['>'] : level === 5 ? ['<', '>'] : ['-', '<']
    const draw = (i: number) => focus?.[i] ?? `${pick(ABC.slice(1, -2))}${pick(kinds)}`
    return drawUnique(count, draw, (x) => x).map((item): Round => {
      const [l, kind] = [item[0], item[1]]
      const i = ABC.indexOf(l)
      const answer = kind === '<' ? ABC[i - 1] : ABC[i + 1]
      const near = [ABC[i - 2], ABC[i - 1], ABC[i + 1], ABC[i + 2], ABC[i + 3]].filter((x) => x && x !== answer && !(kind === '-' && x === ABC[i + 2]))
      const opts = shuffle([answer, ...pickN(near, 3)])
      const row = kind === '<' ? ['?', l] : kind === '>' ? [l, '?'] : [l, '?', ABC[i + 2]]
      return {
        prompt: kind === '-'
          ? (it ? `Quale lettera sta tra ${l} e ${ABC[i + 2]}?` : `Welcher Buchstabe steht zwischen ${l} und ${ABC[i + 2]}?`)
          : it
            ? `Quale lettera viene ${kind === '>' ? 'dopo la' : 'prima della'} ${l}?`
            : `Welcher Buchstabe kommt im ABC ${kind === '>' ? 'nach' : 'vor'} ${l}?`,
        say: kind === '-'
          ? (it ? `Quale lettera sta tra ${nm(l)} e ${nm(ABC[i + 2])}?` : `Welcher Buchstabe steht zwischen ${l} und ${ABC[i + 2]}?`)
          : it
            ? `Quale lettera viene ${kind === '>' ? 'dopo la' : 'prima della'} ${nm(l)}?`
            : `Welcher Buchstabe kommt im A B C ${kind === '>' ? 'nach' : 'vor'} ${l}?`,
        item,
        visual: <div className="abc-row">{row.map((x, k) => <span key={k} className={x === '?' ? 'q' : ''}>{x}</span>)}</div>,
        options: opts.map((o) => ({ key: o, node: <span className="letter-opt">{o}</span>, say: nm(o) })),
        answer,
        columns: 2,
      }
    })
  }
  // words: 7 = different first letters, 8 = same first letter, 9 = which list is in order
  const fold = (w: string) => w.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
  const words = [...new Set(NOUNS.map((n) => (it ? n.it : n.de)))].filter((w) => w.length <= 10)
  const sorted = (a: string[]) => [...a].sort((x, y) => (fold(x) < fold(y) ? -1 : 1))
  const three = () => {
    const first = pick(words)
    const same = words.filter((w) => w !== first && fold(w)[0] === fold(first)[0])
    if (level >= 8 && same.length >= 2) return shuffle([first, ...pickN(same, 2)])
    const other: string[] = [first]
    for (const w of shuffle(words)) if (other.length < 3 && !other.some((o) => fold(o)[0] === fold(w)[0])) other.push(w)
    return shuffle(other)
  }
  const draw = () => {
    for (let k = 0; k < 60; k++) {
      const x = three()
      if (level < 8 || fold(x[0])[0] === fold(x[1])[0] || (level === 9 && coin())) return x
    }
    return three()
  }
  return drawUnique(count, draw, (x) => sorted(x).join()).map((x): Round => {
    const s = sorted(x)
    if (level === 9) {
      const list = (a: string[]) => a.join(' – ')
      const wrong = shuffle([[s[1], s[0], s[2]], [s[0], s[2], s[1]], [s[2], s[1], s[0]], [s[1], s[2], s[0]]]).slice(0, 2)
      return {
        prompt: it ? 'Quali parole sono in ordine alfabetico?' : 'Welche Wörter sind nach dem ABC geordnet?',
        options: shuffle([s, ...wrong]).map((a) => rowOption(list(a), list(a))),
        answer: list(s),
        columns: 1,
      }
    }
    return {
      prompt: it ? 'Quale parola viene prima nel dizionario?' : 'Welches Wort steht im Wörterbuch zuerst?',
      options: x.map((w) => rowOption(w, w, w)),
      answer: s[0],
      columns: 1,
    }
  })
}

const preschool: Builder = (level, { childName, focus, count = 6 }) => {
  const it = getLang() === 'it'
  const ABC = it ? ALPHABET_IT : ALPHABET
  // German voices read a lone letter as its name; Italian ones need it spelled out
  const nm = (l: string) => (it ? IT_LETTER[l] : l)
  const nameLetters = Array.from(new Set(childName.toUpperCase().replace(/[^A-Z]/g, '').split(''))).filter((l) => ABC.includes(l))
  const pool = level === 1 ? Array.from(new Set([...nameLetters, ...(it ? EASY_IT : EASY)])) : ABC
  const targets = pickFocus(pool, count, (x) => x, focus)
  return targets.map((L): Round => {
    const l = L.toLowerCase()
    if (level === 1) {
      const opts = shuffle([L, ...pickN(pool, 2, (x) => x === L)])
      return {
        prompt: it ? `Questa è la ${L} maiuscola. Trova la ${l} minuscola!` : `Das ist das große ${L}. Finde das kleine ${l}!`,
        say: it ? `Questa è la ${nm(L)} maiuscola. Trova la ${nm(L)} minuscola.` : `Das ist das große ${L}. Finde das kleine ${L}.`,
        item: L,
        visual: <div className="big-letter">{L}</div>,
        options: opts.map((o) => ({ key: o, node: <span className="letter-opt">{o.toLowerCase()}</span>, say: nm(o) })),
        answer: L,
        columns: 3,
      }
    }
    const opts = shuffle([L, ...pickN(ABC, 3, (x) => x === L)])
    if (level === 2) {
      // audio only: the glyph is not shown, so it can't be solved by shape matching
      return {
        prompt: it ? 'Ascolta bene: quale lettera cerco?' : 'Hör gut zu: Welchen Buchstaben suche ich?',
        say: it ? `Trova la ${nm(L)}.` : `Finde das ${L}.`,
        item: L,
        visual: <div className="listen-card">👂 🔊</div>,
        options: opts.map((o) => ({ key: o, node: <span className="letter-opt">{o}</span>, say: nm(o) })),
        answer: L,
        columns: 2,
      }
    }
    return {
      prompt: it ? `Questa è la ${l} minuscola. Dov'è la ${L} maiuscola?` : `Das ist das kleine ${l}. Wo ist das große ${L}?`,
      say: it ? `Questa è la ${nm(L)} minuscola. Dov'è la ${nm(L)} maiuscola?` : `Das ist das kleine ${L}. Wo ist das große ${L}?`,
      item: L,
      visual: <div className="big-letter">{l}</div>,
      options: opts.map((o) => ({ key: o, node: <span className="letter-opt">{o}</span>, say: nm(o) })),
      answer: L,
      columns: 2,
    }
  })
}

export const build: Builder = (level, ctx) => (level <= 3 ? preschool : abc)(level, ctx)
