// Estimating with everyday things. options: [number, unit]; the first one is right.
export type Estimate = { level: number; emoji: string; q: string; qIt: string; options: [number, string][] }

export const ESTIMATES: Estimate[] = [
  { level: 7, emoji: '✏️', q: 'Wie lang ist ein neuer Bleistift ungefähr?', qIt: 'Quanto è lunga più o meno una matita nuova?', options: [[17, 'cm'], [17, 'm'], [2, 'm']] },
  { level: 7, emoji: '🚌', q: 'Wie lang ist ein Bus ungefähr?', qIt: 'Quanto è lungo più o meno un autobus?', options: [[12, 'm'], [12, 'cm'], [1, 'm']] },
  { level: 7, emoji: '🐜', q: 'Wie lang ist eine Ameise ungefähr?', qIt: 'Quanto è lunga più o meno una formica?', options: [[1, 'cm'], [1, 'm'], [50, 'cm']] },
  { level: 7, emoji: '🚪', q: 'Wie hoch ist eine Tür ungefähr?', qIt: 'Quanto è alta più o meno una porta?', options: [[2, 'm'], [20, 'm'], [20, 'cm']] },
  { level: 7, emoji: '🧒', q: 'Wie groß ist ein Schulkind ungefähr?', qIt: 'Quanto è alto più o meno un bambino di scuola?', options: [[125, 'cm'], [25, 'cm'], [5, 'm']] },
  { level: 7, emoji: '🛏️', q: 'Wie lang ist ein Bett ungefähr?', qIt: 'Quanto è lungo più o meno un letto?', options: [[2, 'm'], [2, 'cm'], [10, 'm']] },
  { level: 7, emoji: '🦒', q: 'Wie hoch ist eine Giraffe ungefähr?', qIt: 'Quanto è alta più o meno una giraffa?', options: [[5, 'm'], [50, 'cm'], [50, 'm']] },
  { level: 7, emoji: '📱', q: 'Wie lang ist ein Handy ungefähr?', qIt: 'Quanto è lungo più o meno un cellulare?', options: [[15, 'cm'], [15, 'm'], [1, 'm']] },
  { level: 7, emoji: '🐭', q: 'Wie lang ist eine Maus ungefähr (ohne Schwanz)?', qIt: 'Quanto è lungo più o meno un topo (senza coda)?', options: [[9, 'cm'], [9, 'm'], [90, 'cm']] },
  { level: 7, emoji: '🚗', q: 'Wie lang ist ein Auto ungefähr?', qIt: 'Quanto è lunga più o meno una macchina?', options: [[4, 'm'], [40, 'cm'], [40, 'm']] },
  { level: 10, emoji: '🗼', q: 'Wie hoch ist der Berliner Fernsehturm?', qIt: 'Quanto è alta la torre della TV di Berlino?', options: [[368, 'm'], [36, 'm'], [368, 'cm']] },
  { level: 10, emoji: '🪙', q: 'Wie dick ist eine Ein-Euro-Münze ungefähr?', qIt: 'Quanto è spessa più o meno una moneta da un euro?', options: [[2, 'mm'], [2, 'cm'], [20, 'cm']] },
  { level: 10, emoji: '🚶', q: 'Wie weit gehst du in einer Stunde ungefähr?', qIt: "Quanta strada fai a piedi più o meno in un'ora?", options: [[4, 'km'], [4, 'm'], [400, 'km']] },
  { level: 10, emoji: '🚆', q: 'Wie weit ist es von Berlin nach München ungefähr?', qIt: 'Quanto è lontana più o meno Monaco da Berlino?', options: [[600, 'km'], [6, 'km'], [600, 'm']] },
  { level: 11, emoji: '🍎', q: 'Wie schwer ist ein Apfel ungefähr?', qIt: 'Quanto pesa più o meno una mela?', options: [[150, 'g'], [150, 'kg'], [1, 'g']] },
  { level: 11, emoji: '🐘', q: 'Wie schwer ist ein Elefant ungefähr?', qIt: 'Quanto pesa più o meno un elefante?', options: [[5, 't'], [5, 'kg'], [50, 'kg']] },
  { level: 11, emoji: '🐈', q: 'Wie schwer ist eine Katze ungefähr?', qIt: 'Quanto pesa più o meno un gatto?', options: [[4, 'kg'], [4, 'g'], [40, 'kg']] },
  { level: 11, emoji: '🍫', q: 'Wie schwer ist eine Tafel Schokolade?', qIt: 'Quanto pesa una tavoletta di cioccolato?', options: [[100, 'g'], [100, 'kg'], [1, 'g']] },
  { level: 11, emoji: '🚗', q: 'Wie schwer ist ein kleines Auto ungefähr?', qIt: 'Quanto pesa più o meno una macchina piccola?', options: [[1, 't'], [1, 'kg'], [100, 'kg']] },
  { level: 12, emoji: '🥛', q: 'Wie viel passt in ein Trinkglas?', qIt: 'Quanto contiene un bicchiere?', options: [[200, 'ml'], [200, 'l'], [2, 'ml']] },
  { level: 12, emoji: '🪣', q: 'Wie viel passt in einen Putzeimer?', qIt: 'Quanto contiene un secchio?', options: [[10, 'l'], [10, 'ml'], [1000, 'l']] },
  { level: 12, emoji: '🛁', q: 'Wie viel Wasser passt in eine Badewanne?', qIt: "Quant'acqua contiene una vasca da bagno?", options: [[150, 'l'], [150, 'ml'], [1, 'l']] },
  { level: 12, emoji: '🪥', q: 'Wie lange putzt du deine Zähne?', qIt: 'Per quanto tempo ti lavi i denti?', options: [[3, 'min'], [3, 's'], [3, 'h']] },
  { level: 12, emoji: '🏫', q: 'Wie lange dauert eine Schulstunde?', qIt: "Quanto dura un'ora di lezione in Germania?", options: [[45, 'min'], [45, 's'], [5, 'h']] },
]
