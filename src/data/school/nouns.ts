// Nouns with article and plural, German and Italian.
export type Noun = { emoji: string; de: string; art: 'der' | 'die' | 'das'; pl: string; it: string; g: 'm' | 'f'; itPl: string }

const n = (emoji: string, art: Noun['art'], de: string, pl: string, g: Noun['g'], it: string, itPl: string): Noun => ({ emoji, de, art, pl, it, g, itPl })

export const NOUNS: Noun[] = [
  n('🍎', 'der', 'Apfel', 'Äpfel', 'f', 'mela', 'mele'),
  n('🌳', 'der', 'Baum', 'Bäume', 'm', 'albero', 'alberi'),
  n('🐶', 'der', 'Hund', 'Hunde', 'm', 'cane', 'cani'),
  n('🐱', 'die', 'Katze', 'Katzen', 'm', 'gatto', 'gatti'),
  n('🏠', 'das', 'Haus', 'Häuser', 'f', 'casa', 'case'),
  n('📖', 'das', 'Buch', 'Bücher', 'm', 'libro', 'libri'),
  n('🌸', 'die', 'Blume', 'Blumen', 'm', 'fiore', 'fiori'),
  n('🐟', 'der', 'Fisch', 'Fische', 'm', 'pesce', 'pesci'),
  n('🐸', 'der', 'Frosch', 'Frösche', 'f', 'rana', 'rane'),
  n('🐰', 'der', 'Hase', 'Hasen', 'm', 'coniglio', 'conigli'),
  n('🎩', 'der', 'Hut', 'Hüte', 'm', 'cappello', 'cappelli'),
  n('👃', 'die', 'Nase', 'Nasen', 'm', 'naso', 'nasi'),
  n('✋', 'die', 'Hand', 'Hände', 'f', 'mano', 'mani'),
  n('⚽', 'der', 'Ball', 'Bälle', 'f', 'palla', 'palle'),
  n('🚗', 'das', 'Auto', 'Autos', 'f', 'macchina', 'macchine'),
  n('🐻', 'der', 'Bär', 'Bären', 'm', 'orso', 'orsi'),
  n('🐘', 'der', 'Elefant', 'Elefanten', 'm', 'elefante', 'elefanti'),
  n('🦆', 'die', 'Ente', 'Enten', 'f', 'anatra', 'anatre'),
  n('⭐', 'der', 'Stern', 'Sterne', 'f', 'stella', 'stelle'),
  n('👟', 'der', 'Schuh', 'Schuhe', 'f', 'scarpa', 'scarpe'),
  n('🚢', 'das', 'Schiff', 'Schiffe', 'f', 'nave', 'navi'),
  n('🦓', 'das', 'Zebra', 'Zebras', 'f', 'zebra', 'zebre'),
  n('🎒', 'der', 'Rucksack', 'Rucksäcke', 'm', 'zaino', 'zaini'),
  n('🪞', 'der', 'Spiegel', 'Spiegel', 'm', 'specchio', 'specchi'),
  n('🏝️', 'die', 'Insel', 'Inseln', 'f', 'isola', 'isole'),
  n('⏰', 'die', 'Uhr', 'Uhren', 'm', 'orologio', 'orologi'),
  n('🐿️', 'das', 'Eichhörnchen', 'Eichhörnchen', 'm', 'scoiattolo', 'scoiattoli'),
  n('🚲', 'das', 'Fahrrad', 'Fahrräder', 'f', 'bicicletta', 'biciclette'),
  n('🐴', 'das', 'Pferd', 'Pferde', 'm', 'cavallo', 'cavalli'),
  n('🍓', 'die', 'Erdbeere', 'Erdbeeren', 'f', 'fragola', 'fragole'),
  n('🥕', 'die', 'Karotte', 'Karotten', 'f', 'carota', 'carote'),
  n('🐦', 'der', 'Vogel', 'Vögel', 'm', 'uccello', 'uccelli'),
  n('🚪', 'die', 'Tür', 'Türen', 'f', 'porta', 'porte'),
  n('🦷', 'der', 'Zahn', 'Zähne', 'm', 'dente', 'denti'),
  n('🚂', 'der', 'Zug', 'Züge', 'm', 'treno', 'treni'),
  n('👗', 'das', 'Kleid', 'Kleider', 'm', 'vestito', 'vestiti'),
  n('🐜', 'die', 'Ameise', 'Ameisen', 'f', 'formica', 'formiche'),
  n('🍄', 'der', 'Pilz', 'Pilze', 'm', 'fungo', 'funghi'),
  n('🔑', 'der', 'Schlüssel', 'Schlüssel', 'f', 'chiave', 'chiavi'),
  n('🪑', 'der', 'Stuhl', 'Stühle', 'f', 'sedia', 'sedie'),
  n('🛏️', 'das', 'Bett', 'Betten', 'm', 'letto', 'letti'),
  n('🧒', 'das', 'Kind', 'Kinder', 'm', 'bambino', 'bambini'),
  n('🐑', 'das', 'Schaf', 'Schafe', 'f', 'pecora', 'pecore'),
  n('🐔', 'das', 'Huhn', 'Hühner', 'f', 'gallina', 'galline'),
  n('👻', 'das', 'Gespenst', 'Gespenster', 'm', 'fantasma', 'fantasmi'),
  n('✏️', 'der', 'Stift', 'Stifte', 'f', 'matita', 'matite'),
  n('🥄', 'der', 'Löffel', 'Löffel', 'm', 'cucchiaio', 'cucchiai'),
  n('🎿', 'der', 'Ski', 'Ski', 'm', 'sci', 'sci'),
  n('🦈', 'der', 'Hai', 'Haie', 'm', 'squalo', 'squali'),
  n('🛷', 'der', 'Schlitten', 'Schlitten', 'f', 'slitta', 'slitte'),
]

const VOWEL = /^[aeiou]/i
/** words that take lo/gli/uno: s + consonant, z, gn, ps, x, y */
const LO = /^(s[bcdfgklmnpqrtvz]|z|gn|ps|x|y)/i

export const itDef = (x: Noun) => (VOWEL.test(x.it) ? "l'" : x.g === 'f' ? 'la' : LO.test(x.it) ? 'lo' : 'il')
export const itDefPl = (x: Noun) => (x.g === 'f' ? 'le' : VOWEL.test(x.itPl) || LO.test(x.itPl) ? 'gli' : 'i')
export const itIndef = (x: Noun) => (x.g === 'f' ? (VOWEL.test(x.it) ? "un'" : 'una') : LO.test(x.it) ? 'uno' : 'un')
export const itDel = (x: Noun) => ({ "l'": "dell'", la: 'della', lo: 'dello', il: 'del' })[itDef(x)]!
export const deIndef = (x: Noun) => (x.art === 'die' ? 'eine' : 'ein')
export const deAcc = (x: Noun) => (x.art === 'der' ? 'den' : x.art)
/** the noun after den/dem: a few masculine nouns add -n or -en there (den Hasen, dem Elefanten) */
export const deOblique = (x: Noun) => ({ Bär: 'Bären', Elefant: 'Elefanten', Hase: 'Hasen' })[x.de] ?? x.de
/** article + word, without a space after an apostrophe */
export const join = (art: string, word: string) => (art.endsWith("'") ? art + word : `${art} ${word}`)
