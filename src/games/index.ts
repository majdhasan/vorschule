import type { ComponentType } from 'react'
import type { GameProps } from '../components/ChoiceGame'
import { readableDark } from '../lib/util'
import { build as anlaute } from './Anlaute'
import { build as reime } from './Reime'
import { build as silben } from './Silben'
import { build as buchstaben } from './Buchstaben'
import Nachspuren from './Nachspuren'
import { build as zaehlen } from './Zaehlen'
import { build as mengen } from './Mengen'
import { build as rechnen } from './Rechnen'
import { build as muster } from './Muster'
import { build as formen } from './Formen'
import { build as uhr } from './Uhr'
import Memory from './Memory'
import { build as zeit } from './Zeit'
import { buildBerlin, buildNature, buildSchulweg } from './Quiz'
import { build as lesen } from './Lesen'
import { build as schreiben } from './Schreiben'
import { build as artikel } from './Artikel'
import { build as woerter } from './Woerter'
import { build as zahlen } from './Zahlen'
import { build as einmaleins } from './Einmaleins'
import { build as geld } from './Geld'
import { build as masse } from './Masse'
import { build as text } from './Textaufgaben'
import type { Builder } from './types'

export type Area = 'sprache' | 'zahlen' | 'denken' | 'welt'

export type Game = {
  id: string
  title: string
  titleIt: string
  emoji: string
  area: Area
  color: string
  skill: string // what it trains (for parents)
  skillIt: string
  /** question games: build rounds (also used for mixed tests and mistakes) */
  build?: Builder
  /** free-form games (Memory, Nachspuren) */
  component?: ComponentType<GameProps>
  /** darker shade of `color` that white text is readable on */
  dark: string
}

export const AREAS: Record<Area, { de: string; it: string; emoji: string }> = {
  sprache: { de: 'Sprache & Buchstaben', it: 'Lingua e lettere', emoji: '🔤' },
  zahlen: { de: 'Zahlen & Formen', it: 'Numeri e forme', emoji: '🔢' },
  denken: { de: 'Denken & Merken', it: 'Pensare e ricordare', emoji: '🧠' },
  welt: { de: 'Meine Welt', it: 'Il mio mondo', emoji: '🌍' },
}

const RAW: Omit<Game, 'dark'>[] = [
  { id: 'anlaute', title: 'Anlaute', titleIt: 'Suoni iniziali', emoji: '🔤', area: 'sprache', color: '#ffb703', skill: 'Phonologische Bewusstheit: Anfangslaute hören und Buchstaben zuordnen', skillIt: 'Consapevolezza fonologica: sentire la prima lettera e riconoscerla', build: anlaute },
  { id: 'reime', title: 'Reime', titleIt: 'Rime', emoji: '🎵', area: 'sprache', color: '#ff7b9c', skill: 'Reime erkennen – wichtig fürs Lesenlernen', skillIt: 'Riconoscere le rime – importante per imparare a leggere', build: reime },
  { id: 'silben', title: 'Silben klatschen', titleIt: 'Sillabe', emoji: '👏', area: 'sprache', color: '#8ecae6', skill: 'Wörter in Silben gliedern', skillIt: 'Dividere le parole in sillabe', build: silben },
  { id: 'buchstaben', title: 'Buchstaben', titleIt: 'Lettere', emoji: '🔎', area: 'sprache', color: '#a7c957', skill: 'Groß- und Kleinbuchstaben, später das ABC', skillIt: 'Maiuscole e minuscole, poi l’ordine alfabetico', build: buchstaben },
  { id: 'spuren', title: 'Nachspuren', titleIt: 'Ripassare', emoji: '✏️', area: 'sprache', color: '#cdb4db', skill: 'Feinmotorik: Buchstaben und Zahlen nachfahren', skillIt: 'Motricità fine: ripassare lettere e numeri', component: Nachspuren },
  { id: 'zaehlen', title: 'Zählen', titleIt: 'Contare', emoji: '🔢', area: 'zahlen', color: '#219ebc', skill: 'Mengen zählen und Zahlen zuordnen (bis 20)', skillIt: 'Contare quantità e abbinare i numeri (fino a 20)', build: zaehlen },
  { id: 'mengen', title: 'Mehr oder weniger', titleIt: 'Più o meno', emoji: '⚖️', area: 'zahlen', color: '#fb8500', skill: 'Mengen und Zahlen vergleichen', skillIt: 'Confrontare quantità e numeri', build: mengen },
  { id: 'rechnen', title: 'Plus und Minus', titleIt: 'Più e meno', emoji: '➕', area: 'zahlen', color: '#e63946', skill: 'Plus und Minus: bis 10 mit Punkten, später bis 20, 100 und 1000', skillIt: 'Più e meno: fino a 10 con i pallini, poi fino a 20, 100 e 1000', build: rechnen },
  { id: 'formen', title: 'Formen & Farben', titleIt: 'Forme e colori', emoji: '🔷', area: 'zahlen', color: '#8e44ad', skill: 'Formen und Farben, später Körper, Fläche und Umfang', skillIt: 'Forme e colori, poi solidi, area e perimetro', build: formen },
  { id: 'uhr', title: 'Uhrzeit', titleIt: "L'ora", emoji: '🕐', area: 'zahlen', color: '#2a9d4b', skill: 'Die Uhr lesen: volle Stunden, später halbe, Viertel und Minuten', skillIt: 'Leggere l’orologio: ore intere, poi mezze ore, quarti e minuti', build: uhr },
  { id: 'muster', title: 'Muster', titleIt: 'Sequenze', emoji: '🧩', area: 'denken', color: '#ff9f1c', skill: 'Logik: Muster erkennen und fortsetzen', skillIt: 'Logica: riconoscere e continuare una sequenza', build: muster },
  { id: 'memory', title: 'Memory', titleIt: 'Memory', emoji: '🃏', area: 'denken', color: '#06d6a0', skill: 'Konzentration und Merkfähigkeit', skillIt: 'Concentrazione e memoria', component: Memory },
  { id: 'zeit', title: 'Tage & Jahreszeiten', titleIt: 'Giorni e stagioni', emoji: '📅', area: 'welt', color: '#4cc9f0', skill: 'Wochentage, Monate, Jahreszeiten, Tagesablauf', skillIt: 'Giorni, mesi, stagioni, la giornata', build: zeit },
  { id: 'berlin', title: 'Mein Berlin', titleIt: 'La mia Berlino', emoji: '🐻', area: 'welt', color: '#e63946', skill: 'Heimatkunde: Berlin kennenlernen', skillIt: 'Conoscere Berlino, la propria città', build: buildBerlin },
  { id: 'schulweg', title: 'Schulweg & Schule', titleIt: 'A scuola', emoji: '🚦', area: 'welt', color: '#3a86ff', skill: 'Verkehrssicherheit, Schulregeln, Selbstständigkeit', skillIt: 'Sicurezza stradale, regole della scuola, autonomia', build: buildSchulweg },
  // school years
  { id: 'lesen', title: 'Lesen', titleIt: 'Leggere', emoji: '📖', area: 'sprache', color: '#219ebc', skill: 'Wörter, Sätze und Texte selbst lesen und verstehen', skillIt: 'Leggere da soli parole, frasi e testi', build: lesen },
  { id: 'schreiben', title: 'Richtig schreiben', titleIt: 'Ortografia', emoji: '🖋️', area: 'sprache', color: '#e63946', skill: 'Rechtschreibung Schritt für Schritt', skillIt: 'Ortografia passo dopo passo', build: schreiben },
  { id: 'artikel', title: 'Der, die, das', titleIt: 'Articoli', emoji: '🏷️', area: 'sprache', color: '#06d6a0', skill: 'Artikel, Einzahl und Mehrzahl', skillIt: 'Articoli, singolare e plurale', build: artikel },
  { id: 'woerter', title: 'Wörter-Werkstatt', titleIt: 'Officina delle parole', emoji: '🧰', area: 'sprache', color: '#8e44ad', skill: 'Wortarten, Verbformen, Zeiten und Satzteile', skillIt: 'Parti del discorso, verbi, tempi e frasi', build: woerter },
  { id: 'zahlen', title: 'Zahlen', titleIt: 'Numeri', emoji: '🧱', area: 'zahlen', color: '#3a86ff', skill: 'Zahlen verstehen: Mengen, Nachbarn, Stellenwerte, Runden', skillIt: 'Capire i numeri: quantità, vicini, valore delle cifre, arrotondare', build: zahlen },
  { id: 'einmaleins', title: 'Einmaleins', titleIt: 'Tabelline', emoji: '✖️', area: 'zahlen', color: '#fb8500', skill: 'Malnehmen und Teilen', skillIt: 'Moltiplicare e dividere', build: einmaleins },
  { id: 'geld', title: 'Geld', titleIt: 'Soldi', emoji: '💶', area: 'zahlen', color: '#2a9d4b', skill: 'Münzen und Scheine zählen, Preise, Rückgeld', skillIt: 'Contare monete e banconote, prezzi, resto', build: geld },
  { id: 'masse', title: 'Messen', titleIt: 'Misure', emoji: '📏', area: 'zahlen', color: '#ffb703', skill: 'Längen, Gewichte, Liter und Zeit messen und umrechnen', skillIt: 'Misurare e convertire lunghezze, pesi, litri e tempo', build: masse },
  { id: 'text', title: 'Rechengeschichten', titleIt: 'Problemi', emoji: '🛒', area: 'denken', color: '#f4723b', skill: 'Sachaufgaben verstehen und lösen', skillIt: 'Capire e risolvere problemi', build: text },
  { id: 'sach', title: 'Natur & Wissen', titleIt: 'Natura e scienze', emoji: '🔬', area: 'welt', color: '#06a77d', skill: 'Sachunterricht: Tiere, Pflanzen, Körper, Wetter, Technik', skillIt: 'Scienze: animali, piante, corpo, tempo, tecnica', build: buildNature },
]

export const GAMES: Game[] = RAW.map((g) => ({ ...g, dark: readableDark(g.color) }))

export const gameById = (id: string) => GAMES.find((g) => g.id === id)!
