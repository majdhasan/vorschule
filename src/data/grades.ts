// School stages. Every stage owns three levels: Vorschule 1-3, 1. Klasse 4-6,
// 2. Klasse 7-9, 3. Klasse 10-12. Children see them as one to three stars.
export type Grade = 0 | 1 | 2 | 3

export const LEVELS_PER_GRADE = 3

export const firstLevel = (g: Grade) => g * LEVELS_PER_GRADE + 1
export const lastLevel = (g: Grade) => g * LEVELS_PER_GRADE + LEVELS_PER_GRADE
export const gradeOfLevel = (level: number) => Math.floor((level - 1) / LEVELS_PER_GRADE) as Grade
/** 1-3, whatever the stage */
export const starsOf = (level: number) => ((level - 1) % LEVELS_PER_GRADE) + 1
export const clampLevel = (level: number, g: Grade) => Math.min(lastLevel(g), Math.max(firstLevel(g), level))
export const isGrade = (x: unknown): x is Grade => x === 0 || x === 1 || x === 2 || x === 3

/** label/say/hint are [German, Italian] */
export type GradeInfo = { id: Grade; badge: string; label: [string, string]; say: [string, string]; hint: [string, string] }

export const GRADES: GradeInfo[] = [
  { id: 0, badge: '🧸', label: ['Vorschule', "Scuola dell'infanzia"], say: ['Vorschule', "Scuola dell'infanzia"], hint: ['5 bis 6 Jahre', '5–6 anni'] },
  { id: 1, badge: '1', label: ['1. Klasse', 'Prima elementare'], say: ['Erste Klasse', 'Prima elementare'], hint: ['6 bis 7 Jahre', '6–7 anni'] },
  { id: 2, badge: '2', label: ['2. Klasse', 'Seconda elementare'], say: ['Zweite Klasse', 'Seconda elementare'], hint: ['7 bis 8 Jahre', '7–8 anni'] },
  { id: 3, badge: '3', label: ['3. Klasse', 'Terza elementare'], say: ['Dritte Klasse', 'Terza elementare'], hint: ['8 bis 9 Jahre', '8–9 anni'] },
]

export const gradeInfo = (g: Grade) => GRADES[g]
