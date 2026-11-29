import type { Grade } from '../data/grades'
import type { Lang } from '../lib/i18n'

type Tip = [title: string, text: string]

/** What school in Berlin expects, per stage: [German, Italian] lists for the parents' area. */
const TIPS: Record<Grade, Record<Lang, Tip[]>> = {
  0: {
    de: [
      ['Sprache', 'Reime erkennen, Silben klatschen, Anlaute hören, den eigenen Namen schreiben.'],
      ['Mathe', 'Bis 10 (besser 20) zählen, Mengen vergleichen, Formen benennen, einfache Muster.'],
      ['Motorik', 'Stift richtig halten, nachspuren, schneiden – hier hilft „Nachspuren“ und echtes Malen auf Papier.'],
      ['Selbstständigkeit', 'Schulweg üben, Schulranzen packen, Hand heben, bis 112 wissen.'],
      ['Mehrsprachig?', 'Die Sprache der App lässt sich oben jederzeit umstellen. Jeden Tag 10 Minuten reichen.'],
    ],
    it: [
      ['Lingua', 'riconoscere le rime, battere le sillabe, sentire la prima lettera, scrivere il proprio nome.'],
      ['Matematica', 'contare fino a 10 (meglio 20), confrontare quantità, nominare le forme, sequenze semplici.'],
      ['Motricità', 'tenere bene la matita, ripassare, ritagliare – aiutano „Ripassare“ e disegnare su carta.'],
      ['Autonomia', 'provare la strada per la scuola, preparare lo zaino, alzare la mano, conoscere il 112.'],
      ['Bilingue?', "La scuola a Berlino è in tedesco: la lingua dell'app si cambia qui sopra in ogni momento. Bastano 10 minuti al giorno."],
    ],
  },
  1: {
    de: [
      ['Deutsch', 'Alle Buchstaben, Wörter und kurze Sätze lesen, lautgetreu schreiben, Artikel.'],
      ['Mathe', 'Zahlen bis 20, Zahlen zerlegen, Plus und Minus auch über den Zehner, volle und halbe Stunden, Geld bis 20 Euro.'],
      ['Sachunterricht', 'Tiere und Pflanzen, der Körper, Jahreszeiten und Monate, sicher im Verkehr.'],
      ['Tipp', 'Lass dein Kind jeden Tag ein paar Zeilen laut vorlesen. Beim Lesen liest Berli absichtlich nicht vor.'],
    ],
    it: [
      ['Italiano', 'tutte le lettere, leggere parole e frasi brevi, suoni duri e dolci, articoli.'],
      ['Matematica', 'numeri fino a 20, scomporre i numeri, più e meno anche oltre il dieci, ore intere e mezze ore, soldi fino a 20 euro.'],
      ['Scienze', 'animali e piante, il corpo, stagioni e mesi, sicurezza stradale.'],
      ['Consiglio', 'fai leggere ad alta voce qualche riga ogni giorno. Negli esercizi di lettura Berli apposta non legge il testo.'],
    ],
  },
  2: {
    de: [
      ['Deutsch', 'Texte lesen und verstehen, Nomen großschreiben, ie/ei, doppelte Konsonanten, Wörter verlängern, Nomen, Verben und Adjektive.'],
      ['Mathe', 'Zahlen bis 100, Plus und Minus mit zwei Stellen, Einmaleins mit 1, 2, 5 und 10, Meter und Zentimeter, Geld und Rückgeld, Uhr mit Viertelstunden.'],
      ['Sachunterricht', 'Wasser, Wetter, Tiere, Fahrrad und Verkehr, Berlin.'],
      ['Tipp', 'Das Einmaleins sitzt am besten mit kurzen, häufigen Runden.'],
    ],
    it: [
      ['Italiano', 'leggere e capire testi, doppie, cu/qu/cqu, mb e mp, nomi, verbi e aggettivi.'],
      ['Matematica', 'numeri fino a 100, più e meno con due cifre, tabelline, metri e centimetri, soldi e resto, quarti d’ora.'],
      ['Scienze', 'acqua, tempo, animali, bicicletta e traffico, Berlino.'],
      ['Consiglio', 'le tabelline si imparano meglio con esercizi brevi e frequenti.'],
    ],
  },
  3: {
    de: [
      ['Deutsch', 'Längere Texte lesen und zwischen den Zeilen verstehen, ck/tz, s/ss/ß, Zeitformen, Subjekt und Verb.'],
      ['Mathe', 'Zahlen bis 1000, schriftlich Plus und Minus, das ganze Einmaleins und Teilen, Kommazahlen beim Geld, Kilometer, Kilogramm und Liter, Umfang und Fläche.'],
      ['Sachunterricht', 'Deutschland und Himmelsrichtungen, Wasserkreislauf, Strom und Magnete, toter Winkel.'],
      ['Tipp', 'Textaufgaben zuerst in eigenen Worten nacherzählen lassen, dann rechnen.'],
    ],
    it: [
      ['Italiano', 'leggere testi più lunghi e capire cosa non è detto, h del verbo avere, accenti e apostrofi, tempi verbali, soggetto e verbo.'],
      ['Matematica', 'numeri fino a 1000, più e meno in colonna, tutte le tabelline e la divisione, euro con la virgola, chilometri, chili e litri, perimetro e area.'],
      ['Scienze', "la Germania e i punti cardinali, il ciclo dell'acqua, corrente e calamite, angolo cieco."],
      ['Consiglio', 'prima fai raccontare il problema con parole proprie, poi si calcola.'],
    ],
  },
}

export function SchoolTips({ grade, lang }: { grade: Grade; lang: Lang }) {
  return (
    <ul className="tips">
      {TIPS[grade][lang].map(([title, text]) => (
        <li key={title}>
          <b>{title}:</b> {text}
        </li>
      ))}
    </ul>
  )
}
