export type AchStats = {
  xp: number
  bestStreak: number
  perfectTotal: number
  lessonsTotal: number
  crowns: number
  legendary: number
  chests: number
  spuren: number
  stickers: number
}

export type Achievement = { id: string; emoji: string; de: string; it: string; tiers: [number, number, number]; value: (s: AchStats) => number; unit: string; unitIt: string; /** spoken when one is left */ one: [string, string] }

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'xp', emoji: '🚋', de: 'Vielfahrer', it: 'Grande viaggiatore', tiers: [100, 500, 1500], value: (s) => s.xp, unit: 'km', unitIt: 'km', one: ['ein Kilometer', 'un chilometro'] },
  { id: 'streak', emoji: '🐾', de: 'Stammgast', it: 'Ospite fisso', tiers: [3, 7, 30], value: (s) => s.bestStreak, unit: 'Tage', unitIt: 'giorni', one: ['ein Tag', 'un giorno'] },
  { id: 'perfect', emoji: '💯', de: 'Perfektionist', it: 'Perfezionista', tiers: [1, 10, 25], value: (s) => s.perfectTotal, unit: 'perfekte Lektionen', unitIt: 'lezioni perfette', one: ['eine perfekte Lektion', 'una lezione perfetta'] },
  { id: 'lessons', emoji: '📚', de: 'Fleißig', it: 'Diligente', tiers: [10, 50, 150], value: (s) => s.lessonsTotal, unit: 'Lektionen', unitIt: 'lezioni', one: ['eine Lektion', 'una lezione'] },
  { id: 'crowns', emoji: '🎫', de: 'Stempelsammler', it: 'Collezionista di timbri', tiers: [5, 20, 60], value: (s) => s.crowns, unit: 'Stempel', unitIt: 'timbri', one: ['ein Stempel', 'un timbro'] },
  { id: 'legend', emoji: '⭐', de: 'Profi', it: 'Campione', tiers: [1, 5, 15], value: (s) => s.legendary, unit: 'Lektionen mit 3 Stempeln', unitIt: 'lezioni con 3 timbri', one: ['eine Lektion mit 3 Stempeln', 'una lezione con 3 timbri'] },
  { id: 'chests', emoji: '🎁', de: 'Tütenfinder', it: 'Cacciatore di sorprese', tiers: [1, 4, 8], value: (s) => s.chests, unit: 'Wundertüten', unitIt: 'sacchetti a sorpresa', one: ['eine Wundertüte', 'un sacchetto a sorpresa'] },
  { id: 'spuren', emoji: '✏️', de: 'Schreibprofi', it: 'Scrittore provetto', tiers: [3, 10, 25], value: (s) => s.spuren, unit: 'Nachspur-Runden', unitIt: 'esercizi di scrittura', one: ['eine Nachspur-Runde', 'un esercizio di scrittura'] },
  { id: 'stickers', emoji: '🏆', de: 'Stickerfan', it: 'Fan degli adesivi', tiers: [5, 15, 30], value: (s) => s.stickers, unit: 'Sticker', unitIt: 'adesivi', one: ['ein Sticker', 'un adesivo'] },
]

export const MEDALS = ['', '🥉', '🥈', '🥇']
export const MEDAL_GEMS = [0, 5, 10, 20]

export function tierOf(a: Achievement, s: AchStats) {
  const v = a.value(s)
  return a.tiers.filter((t) => v >= t).length
}
