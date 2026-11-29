// Word problems. Each template draws its own numbers (always 2 or more, so plurals are right)
// and returns the story, the question and the result in both languages.
import { pick, randInt } from '../../lib/util'

export type Problem = { emoji: string; text: [string, string]; ask: [string, string]; res: number; unit?: string }
type Make = () => Problem

/** total of two numbers within [lo, hi], both at least 2 */
function split(lo: number, hi: number): [number, number] {
  const total = randInt(lo, hi)
  const a = randInt(2, total - 2)
  return [a, total - a]
}
const names = () => pick([['Mia', 'Tom'], ['Leni', 'Ali'], ['Sofia', 'Emil'], ['Nora', 'Paul']] as const)

const add = (lo: number, hi: number): Make => () => {
  const [a, b] = split(lo, hi)
  const [x, y] = names()
  return pick<Problem>([
    { emoji: '🚂', text: [`Im Zug sitzen ${a} Kinder. Dann steigen ${b} Kinder ein.`, `Sul treno ci sono ${a} bambini. Poi salgono ${b} bambini.`], ask: ['Wie viele Kinder sind jetzt im Zug?', 'Quanti bambini ci sono ora sul treno?'], res: a + b },
    { emoji: '🌰', text: [`${x} sammelt ${a} Kastanien. ${y} sammelt ${b} Kastanien.`, `${x} raccoglie ${a} castagne. ${y} raccoglie ${b} castagne.`], ask: ['Wie viele Kastanien haben sie zusammen?', 'Quante castagne hanno insieme?'], res: a + b },
    { emoji: '🚲', text: [`Am Bahnhof stehen ${a} Fahrräder. Es kommen ${b} Fahrräder dazu.`, `Alla stazione ci sono ${a} biciclette. Ne arrivano altre ${b}.`], ask: ['Wie viele Fahrräder sind es jetzt?', 'Quante biciclette ci sono adesso?'], res: a + b },
    { emoji: '⭐', text: [`${x} hat ${a} Sticker. ${y} schenkt ${x} noch ${b} Sticker.`, `${x} ha ${a} adesivi. ${y} regala a ${x} altri ${b} adesivi.`], ask: [`Wie viele Sticker hat ${x} jetzt?`, `Quanti adesivi ha ora ${x}?`], res: a + b },
  ])
}

const take = (lo: number, hi: number): Make => () => {
  const [a, b] = split(lo, hi)
  const n = a + b
  return pick<Problem>([
    { emoji: '🍪', text: [`Für das Schulfest gibt es ${n} Kekse. ${a} Kekse werden gegessen.`, `Per la festa della scuola ci sono ${n} biscotti. Ne vengono mangiati ${a}.`], ask: ['Wie viele Kekse sind noch da?', 'Quanti biscotti restano?'], res: b },
    { emoji: '🎈', text: [`Auf dem Fest hängen ${n} Luftballons. ${a} Luftballons fliegen weg.`, `Alla festa ci sono ${n} palloncini. ${a} palloncini volano via.`], ask: ['Wie viele Luftballons sind noch da?', 'Quanti palloncini restano?'], res: b },
    { emoji: '🚆', text: [`Im Zug sitzen ${n} Leute. Am Bahnhof steigen ${a} Leute aus.`, `Sul treno ci sono ${n} persone. Alla stazione scendono ${a} persone.`], ask: ['Wie viele Leute sind noch im Zug?', 'Quante persone ci sono ancora sul treno?'], res: b },
    { emoji: '🐦', text: [`Auf dem Dach sitzen ${n} Vögel. ${a} Vögel fliegen weg.`, `Sul tetto ci sono ${n} uccelli. ${a} uccelli volano via.`], ask: ['Wie viele Vögel bleiben?', 'Quanti uccelli restano?'], res: b },
  ])
}

const compare = (lo: number, hi: number): Make => () => {
  const [a, b] = split(lo, hi)
  const [x, y] = names()
  return pick<Problem>([
    { emoji: '🔮', text: [`${x} hat ${a} Murmeln. ${y} hat ${b} Murmeln mehr als ${x}.`, `${x} ha ${a} biglie. ${y} ha ${b} biglie più di ${x}.`], ask: [`Wie viele Murmeln hat ${y}?`, `Quante biglie ha ${y}?`], res: a + b },
    { emoji: '📏', text: [`Das rote Band ist ${a + b} Zentimeter lang. Das blaue Band ist ${b} Zentimeter kürzer.`, `Il nastro rosso è lungo ${a + b} centimetri. Il nastro blu è ${b} centimetri più corto.`], ask: ['Wie lang ist das blaue Band?', 'Quanto è lungo il nastro blu?'], res: a, unit: 'cm' },
    { emoji: '📚', text: [`${x} hat ${a + b} Seiten gelesen. ${y} hat ${a} Seiten gelesen.`, `${x} ha letto ${a + b} pagine. ${y} ha letto ${a} pagine.`], ask: [`Wie viele Seiten hat ${x} mehr gelesen?`, `Quante pagine in più ha letto ${x}?`], res: b },
    { emoji: '🧺', text: [`Die Klasse hat ${a} Äpfel gesammelt. Es sollen ${a + b} Äpfel werden.`, `La classe ha raccolto ${a} mele. Devono diventare ${a + b} mele.`], ask: ['Wie viele Äpfel fehlen noch?', 'Quante mele mancano ancora?'], res: b },
  ])
}

const times: Make = () => {
  const a = randInt(2, 9)
  const b = pick([2, 5, 10])
  return pick<Problem>([
    { emoji: '🍎', text: [`${a} Kinder haben je ${b} Äpfel.`, `${a} bambini hanno ${b} mele ciascuno.`], ask: ['Wie viele Äpfel sind das zusammen?', 'Quante mele sono in tutto?'], res: a * b },
    { emoji: '📦', text: [`In jeder Schachtel sind ${b} Stifte. Es gibt ${a} Schachteln.`, `In ogni scatola ci sono ${b} matite. Ci sono ${a} scatole.`], ask: ['Wie viele Stifte sind das?', 'Quante matite sono?'], res: a * b },
    { emoji: '🌷', text: [`In jeder Vase stehen ${b} Tulpen. Es gibt ${a} Vasen.`, `In ogni vaso ci sono ${b} tulipani. Ci sono ${a} vasi.`], ask: ['Wie viele Tulpen sind es?', 'Quanti tulipani sono?'], res: a * b },
    { emoji: '💶', text: [`Eine Fahrkarte kostet ${b} Euro. Papa kauft ${a} Fahrkarten.`, `Un biglietto costa ${b} euro. Papà compra ${a} biglietti.`], ask: ['Wie viel Euro bezahlt er?', 'Quanti euro paga?'], res: a * b, unit: '€' },
  ])
}

const share: Make = () => {
  const a = randInt(2, 10)
  const b = pick([2, 3, 4, 5, 10])
  return pick<Problem>([
    { emoji: '🍪', text: [`${a * b} Kekse werden an ${b} Kinder verteilt. Alle bekommen gleich viele.`, `${a * b} biscotti vengono divisi tra ${b} bambini. Tutti ne ricevono lo stesso numero.`], ask: ['Wie viele Kekse bekommt jedes Kind?', 'Quanti biscotti riceve ogni bambino?'], res: a },
    { emoji: '⚽', text: [`${a * b} Kinder bilden ${b} gleich große Gruppen.`, `${a * b} bambini formano ${b} gruppi uguali.`], ask: ['Wie viele Kinder sind in jeder Gruppe?', 'Quanti bambini ci sono in ogni gruppo?'], res: a },
    { emoji: '🥚', text: [`Oma packt ${a * b} Eier in Schachteln. In jede Schachtel passen ${b} Eier.`, `La nonna mette ${a * b} uova nelle scatole. In ogni scatola ci stanno ${b} uova.`], ask: ['Wie viele Schachteln braucht sie?', 'Di quante scatole ha bisogno?'], res: a },
  ])
}

const twoSteps: Make = () => {
  const a = randInt(3, 8)
  const b = randInt(4, 9)
  const c = randInt(2, 9)
  return pick<Problem>([
    { emoji: '🍬', text: [`Mia kauft ${a} Tüten mit je ${b} Bonbons. ${c} Bonbons isst sie auf.`, `Mia compra ${a} sacchetti con ${b} caramelle ciascuno. Ne mangia ${c}.`], ask: ['Wie viele Bonbons sind noch da?', 'Quante caramelle restano?'], res: a * b - c },
    { emoji: '🪑', text: [`Im Saal stehen ${a} Reihen mit je ${b} Stühlen. Es kommen ${c} Stühle dazu.`, `Nella sala ci sono ${a} file di ${b} sedie. Si aggiungono ${c} sedie.`], ask: ['Wie viele Stühle sind es jetzt?', 'Quante sedie ci sono adesso?'], res: a * b + c },
    { emoji: '🎟️', text: [`Ein Kind zahlt ${b} Euro, ein Erwachsener zahlt ${b + c} Euro. Es kommen ${a} Kinder und ein Erwachsener.`, `Un bambino paga ${b} euro, un adulto paga ${b + c} euro. Arrivano ${a} bambini e un adulto.`], ask: ['Wie viel Euro kostet das zusammen?', 'Quanti euro costa in tutto?'], res: a * b + b + c, unit: '€' },
    { emoji: '📖', text: [`Ein Buch hat ${a * b + c * 10} Seiten. Tom liest ${a} Tage lang je ${b} Seiten.`, `Un libro ha ${a * b + c * 10} pagine. Tom legge ${b} pagine al giorno per ${a} giorni.`], ask: ['Wie viele Seiten fehlen noch?', 'Quante pagine mancano ancora?'], res: c * 10 },
  ])
}

const tricky: Make = () => {
  const a = randInt(3, 9)
  const b = randInt(4, 9)
  return pick<Problem>([
    { emoji: '🚲', text: [`Familie Yilmaz fährt am Vormittag ${a * 2} Kilometer Rad und am Nachmittag doppelt so weit.`, `La famiglia Yilmaz fa ${a * 2} chilometri in bici al mattino e il doppio al pomeriggio.`], ask: ['Wie viele Kilometer sind das zusammen?', 'Quanti chilometri sono in tutto?'], res: a * 6, unit: 'km' },
    { emoji: '💶', text: [`Leni spart jede Woche ${a} Euro. Sie möchte ein Spiel für ${a * b} Euro kaufen.`, `Leni risparmia ${a} euro alla settimana. Vuole comprare un gioco da ${a * b} euro.`], ask: ['Wie viele Wochen muss sie sparen?', 'Per quante settimane deve risparmiare?'], res: b },
    { emoji: '🌱', text: [`Im Garten wachsen ${a} Reihen mit je ${b} Salaten. Die Hälfte von ${a * b * 2} Samen ist aufgegangen.`, `Nell'orto crescono ${a} file di ${b} insalate. È spuntata la metà di ${a * b * 2} semi.`], ask: ['Wie viele Samen sind nicht aufgegangen?', 'Quanti semi non sono spuntati?'], res: a * b },
    { emoji: '🏊', text: [`Ali schwimmt jeden Tag ${a * 10} Meter. Er schwimmt ${b} Tage.`, `Ali nuota ${a * 10} metri al giorno. Nuota per ${b} giorni.`], ask: ['Wie viele Meter sind das zusammen?', 'Quanti metri sono in tutto?'], res: a * 10 * b, unit: 'm' },
  ])
}

const mix = (...m: Make[]): Make => () => pick(m)()

export const PROBLEMS: Record<number, Make> = {
  4: mix(add(5, 10), take(5, 10)),
  5: mix(add(11, 20), take(11, 20)),
  6: compare(8, 20),
  7: mix(add(30, 100), take(30, 100), compare(30, 100)),
  8: times,
  9: share,
  10: mix(add(200, 1000), take(200, 1000), compare(200, 1000)),
  11: twoSteps,
  12: tricky,
}
