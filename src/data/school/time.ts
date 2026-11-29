export const MONTHS = [
  { de: 'Januar', it: 'gennaio', emoji: '⛄' }, { de: 'Februar', it: 'febbraio', emoji: '🎭' }, { de: 'März', it: 'marzo', emoji: '🌱' },
  { de: 'April', it: 'aprile', emoji: '🌧️' }, { de: 'Mai', it: 'maggio', emoji: '🌷' }, { de: 'Juni', it: 'giugno', emoji: '🍓' },
  { de: 'Juli', it: 'luglio', emoji: '🏖️' }, { de: 'August', it: 'agosto', emoji: '☀️' }, { de: 'September', it: 'settembre', emoji: '🍎' },
  { de: 'Oktober', it: 'ottobre', emoji: '🍂' }, { de: 'November', it: 'novembre', emoji: '🌫️' }, { de: 'Dezember', it: 'dicembre', emoji: '🎄' },
]

/** a[0] is right */
export type TimeFact = { level: number; q: string; qIt: string; a: [string, string][] }

export const TIME_FACTS: TimeFact[] = [
  { level: 6, q: 'Wie viele Tage hat eine Woche?', qIt: 'Quanti giorni ha una settimana?', a: [['7', '7'], ['5', '5'], ['10', '10']] },
  { level: 6, q: 'Wie viele Monate hat ein Jahr?', qIt: 'Quanti mesi ha un anno?', a: [['12', '12'], ['10', '10'], ['7', '7']] },
  { level: 6, q: 'Wie viele Jahreszeiten gibt es?', qIt: 'Quante stagioni ci sono?', a: [['4', '4'], ['2', '2'], ['12', '12']] },
  { level: 6, q: 'In welchem Monat ist Weihnachten?', qIt: 'In quale mese è Natale?', a: [['Dezember', 'Dicembre'], ['Mai', 'Maggio'], ['August', 'Agosto']] },
  { level: 7, q: 'Wie viele Stunden hat ein Tag?', qIt: 'Quante ore ha un giorno?', a: [['24', '24'], ['12', '12'], ['60', '60']] },
  { level: 7, q: 'Wie viele Minuten hat eine Stunde?', qIt: "Quanti minuti ha un'ora?", a: [['60', '60'], ['24', '24'], ['100', '100']] },
  { level: 7, q: 'Wie viele Tage hat das Wochenende?', qIt: 'Quanti giorni ha il fine settimana?', a: [['2', '2'], ['5', '5'], ['7', '7']] },
  { level: 7, q: 'In welchem Monat beginnt das neue Jahr?', qIt: "In quale mese comincia il nuovo anno?", a: [['Januar', 'Gennaio'], ['Dezember', 'Dicembre'], ['März', 'Marzo']] },
  { level: 8, q: 'Wie viele Sekunden hat eine Minute?', qIt: 'Quanti secondi ha un minuto?', a: [['60', '60'], ['100', '100'], ['24', '24']] },
  { level: 8, q: 'Wie viele Minuten hat eine halbe Stunde?', qIt: "Quanti minuti ha mezz'ora?", a: [['30', '30'], ['15', '15'], ['50', '50']] },
  { level: 8, q: 'Wie viele Minuten hat eine Viertelstunde?', qIt: "Quanti minuti ha un quarto d'ora?", a: [['15', '15'], ['25', '25'], ['4', '4']] },
  { level: 8, q: 'Wie viele Tage sind zwei Wochen?', qIt: 'Quanti giorni sono due settimane?', a: [['14', '14'], ['12', '12'], ['20', '20']] },
  { level: 9, q: 'Wie viele Tage hat ein normales Jahr?', qIt: 'Quanti giorni ha un anno normale?', a: [['365', '365'], ['300', '300'], ['100', '100']] },
  { level: 9, q: 'Welcher Monat ist der kürzeste?', qIt: 'Qual è il mese più corto?', a: [['Februar', 'Febbraio'], ['Juni', 'Giugno'], ['Dezember', 'Dicembre']] },
  { level: 9, q: 'Wie viele Tage hat der Monat Mai?', qIt: 'Quanti giorni ha il mese di maggio?', a: [['31', '31'], ['30', '30'], ['28', '28']] },
  { level: 9, q: 'Wie viele Minuten sind zwei Stunden?', qIt: 'Quanti minuti sono due ore?', a: [['120', '120'], ['200', '200'], ['60', '60']] },
]
