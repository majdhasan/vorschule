// Quiz questions for the school years: nature and science, Berlin and Germany.
import type { Quiz } from '../berlin'

type Opt = [label: string, it: string, emoji: string]
/** the first option is right; the game shuffles them */
const q = (de: string, it: string, options: [Opt, Opt, Opt], fact?: string, factIt?: string): Quiz => ({
  q: de, qIt: it, options: options.map(([label, i, emoji]) => ({ label, it: i, emoji })), answer: 0, fact, factIt,
})

const NATURE1: Quiz[] = [
  q('Welches Tier legt Eier?', 'Quale animale fa le uova?', [['Huhn', 'Gallina', '🐔'], ['Kuh', 'Mucca', '🐮'], ['Katze', 'Gatto', '🐱']]),
  q('Was brauchen Pflanzen zum Wachsen?', 'Di cosa hanno bisogno le piante per crescere?', [['Wasser und Licht', 'Acqua e luce', '💧'], ['Schokolade', 'Cioccolato', '🍫'], ['Musik', 'Musica', '🎵']]),
  q('Womit riechst du?', 'Con cosa senti gli odori?', [['Mit der Nase', 'Con il naso', '👃'], ['Mit den Ohren', 'Con le orecchie', '👂'], ['Mit den Händen', 'Con le mani', '✋']]),
  q('Was wird aus einer Raupe?', 'Cosa diventa un bruco?', [['Ein Schmetterling', 'Una farfalla', '🦋'], ['Ein Vogel', 'Un uccello', '🐦'], ['Ein Frosch', 'Una rana', '🐸']]),
  q('Welches Tier lebt im Wasser?', "Quale animale vive nell'acqua?", [['Fisch', 'Pesce', '🐟'], ['Igel', 'Riccio', '🦔'], ['Hase', 'Coniglio', '🐰']]),
  q('Wie viele Beine hat eine Spinne?', 'Quante zampe ha un ragno?', [['Acht', 'Otto', '8️⃣'], ['Sechs', 'Sei', '6️⃣'], ['Vier', 'Quattro', '4️⃣']], 'Spinnen haben acht Beine, Insekten haben sechs.', 'I ragni hanno otto zampe, gli insetti ne hanno sei.'),
  q('Was machen viele Bäume im Herbst?', "Cosa fanno molti alberi in autunno?", [['Sie verlieren Blätter', 'Perdono le foglie', '🍂'], ['Sie blühen', 'Fioriscono', '🌸'], ['Sie laufen weg', 'Scappano via', '🏃']]),
  q('Was ist gesund für die Zähne?', 'Cosa fa bene ai denti?', [['Zähne putzen', 'Lavarli bene', '🪥'], ['Viele Bonbons', 'Tante caramelle', '🍬'], ['Viel Limonade', 'Tanta limonata', '🥤']]),
  q('Aus welchem Tier kommt die Milch, die du trinkst?', 'Da quale animale viene il latte che bevi?', [['Kuh', 'Mucca', '🐮'], ['Huhn', 'Gallina', '🐔'], ['Hund', 'Cane', '🐶']]),
  q('Welches Tier schläft den ganzen Winter?', "Quale animale dorme tutto l'inverno?", [['Igel', 'Riccio', '🦔'], ['Hund', 'Cane', '🐶'], ['Kuh', 'Mucca', '🐮']]),
  q('Was passiert mit Eis in der Sonne?', 'Cosa succede al ghiaccio al sole?', [['Es schmilzt', 'Si scioglie', '💧'], ['Es wird größer', 'Diventa più grande', '📈'], ['Es wird grün', 'Diventa verde', '🟢']]),
  q('Welches Tier hat ein Haus auf dem Rücken?', 'Quale animale ha la casa sulla schiena?', [['Schnecke', 'Lumaca', '🐌'], ['Maus', 'Topo', '🐭'], ['Biene', 'Ape', '🐝']]),
  q('Was davon ist ein Gemüse?', 'Quale di questi è un ortaggio?', [['Karotte', 'Carota', '🥕'], ['Apfel', 'Mela', '🍎'], ['Brot', 'Pane', '🍞']]),
  q('Was leuchtet am Tag am Himmel?', 'Cosa brilla nel cielo di giorno?', [['Sonne', 'Sole', '☀️'], ['Mond', 'Luna', '🌙'], ['Lampe', 'Lampada', '💡']], 'Die Sonne ist ein Stern.', 'Il sole è una stella.'),
]

const NATURE2: Quiz[] = [
  q('Welches Tier ist ein Säugetier?', 'Quale animale è un mammifero?', [['Delfin', 'Delfino', '🐬'], ['Hai', 'Squalo', '🦈'], ['Frosch', 'Rana', '🐸']], 'Delfine atmen Luft und säugen ihre Jungen.', "I delfini respirano l'aria e allattano i piccoli."),
  q('Wie viele Beine hat ein Insekt?', 'Quante zampe ha un insetto?', [['Sechs', 'Sei', '6️⃣'], ['Acht', 'Otto', '8️⃣'], ['Vier', 'Quattro', '4️⃣']]),
  q('Was wird aus Wasser, wenn es kocht?', "Cosa diventa l'acqua quando bolle?", [['Dampf', 'Vapore', '♨️'], ['Eis', 'Ghiaccio', '🧊'], ['Sand', 'Sabbia', '🏖️']]),
  q('Bei wie viel Grad gefriert Wasser?', "A quanti gradi gela l'acqua?", [['Bei null Grad', 'A zero gradi', '🧊'], ['Bei zwanzig Grad', 'A venti gradi', '🌤️'], ['Bei hundert Grad', 'A cento gradi', '♨️']]),
  q('Was schwimmt auf dem Wasser?', "Cosa galleggia sull'acqua?", [['Ein Holzstück', 'Un pezzo di legno', '🪵'], ['Ein Stein', 'Un sasso', '🪨'], ['Ein Schlüssel', 'Una chiave', '🔑']]),
  q('Welches Organ pumpt das Blut durch den Körper?', 'Quale organo pompa il sangue nel corpo?', [['Das Herz', 'Il cuore', '❤️'], ['Der Magen', 'Lo stomaco', '🫃'], ['Das Ohr', "L'orecchio", '👂']]),
  q('Womit atmen Fische?', 'Con cosa respirano i pesci?', [['Mit Kiemen', 'Con le branchie', '🐟'], ['Mit der Nase', 'Con il naso', '👃'], ['Mit den Flossen', 'Con le pinne', '🌊']]),
  q('Welcher Teil der Pflanze ist meistens in der Erde?', 'Quale parte della pianta è di solito sotto terra?', [['Die Wurzel', 'La radice', '🥕'], ['Die Blüte', 'Il fiore', '🌸'], ['Das Blatt', 'La foglia', '🍃']]),
  q('Welcher Vogel kann nicht fliegen?', 'Quale uccello non sa volare?', [['Pinguin', 'Pinguino', '🐧'], ['Eule', 'Gufo', '🦉'], ['Ente', 'Anatra', '🦆']]),
  q('Wohin gehört eine leere Zeitung?', 'Dove si butta un vecchio giornale?', [['In die Papiertonne', 'Nella carta', '📰'], ['In die Biotonne', "Nell'umido", '🍌'], ['In den Wald', 'Nel bosco', '🌲']]),
  q('Was trägt ein kluges Kind auf dem Fahrrad?', 'Cosa indossa un bambino attento in bicicletta?', [['Einen Helm', 'Un casco', '⛑️'], ['Eine Krone', 'Una corona', '👑'], ['Einen Hut', 'Un cappello', '🎩']]),
  q('Woraus macht man Mehl?', 'Da cosa si ricava la farina?', [['Aus Getreide', 'Dai cereali', '🌾'], ['Aus Milch', 'Dal latte', '🥛'], ['Aus Sand', 'Dalla sabbia', '🏖️']]),
  q('Welches Tier hat Federn?', 'Quale animale ha le piume?', [['Eule', 'Gufo', '🦉'], ['Fledermaus', 'Pipistrello', '🦇'], ['Biene', 'Ape', '🐝']], 'Fledermäuse haben Fell, sie sind Säugetiere.', 'I pipistrelli hanno il pelo: sono mammiferi.'),
  q('Warum ist es nachts dunkel?', 'Perché di notte è buio?', [['Die Erde dreht sich', 'La Terra gira', '🌍'], ['Die Sonne schläft', 'Il sole dorme', '😴'], ['Wolken sind davor', 'Ci sono le nuvole', '☁️']], 'Unsere Seite der Erde zeigt dann von der Sonne weg.', 'La nostra parte della Terra è girata dalla parte opposta al sole.'),
]

const NATURE3: Quiz[] = [
  q('Wie heißt der Planet, auf dem wir leben?', 'Come si chiama il pianeta su cui viviamo?', [['Erde', 'Terra', '🌍'], ['Mars', 'Marte', '🔴'], ['Saturn', 'Saturno', '🪐']]),
  q('Wie lange braucht die Erde einmal um die Sonne?', 'Quanto ci mette la Terra a girare intorno al sole?', [['Ein Jahr', 'Un anno', '📅'], ['Einen Tag', 'Un giorno', '🌞'], ['Einen Monat', 'Un mese', '🌙']]),
  q('Welches Material leitet Strom gut?', 'Quale materiale conduce bene la corrente?', [['Kupfer', 'Rame', '🪙'], ['Holz', 'Legno', '🪵'], ['Gummi', 'Gomma', '🩴']]),
  q('Was zieht ein Magnet an?', 'Cosa attira una calamita?', [['Einen Eisennagel', 'Un chiodo di ferro', '🔩'], ['Einen Holzstift', 'Una matita di legno', '✏️'], ['Ein Blatt Papier', 'Un foglio di carta', '📄']]),
  q('Wie heißt der Weg des Wassers: Verdunstung, Wolken, Regen?', "Come si chiama il percorso dell'acqua: evaporazione, nuvole, pioggia?", [['Wasserkreislauf', "Ciclo dell'acqua", '💧'], ['Wasserleitung', 'Tubo dell’acqua', '🚰'], ['Wasserfall', 'Cascata', '🏞️']]),
  q('Welches Tier frisst nur Pflanzen?', 'Quale animale mangia solo piante?', [['Reh', 'Capriolo', '🦌'], ['Wolf', 'Lupo', '🐺'], ['Eule', 'Gufo', '🦉']], 'Tiere, die nur Pflanzen fressen, heißen Pflanzenfresser.', 'Gli animali che mangiano solo piante si chiamano erbivori.'),
  q('Was nehmen grüne Blätter aus der Luft auf?', "Cosa prendono dall'aria le foglie verdi?", [['Kohlendioxid', 'Anidride carbonica', '🍃'], ['Staub', 'Polvere', '💨'], ['Zucker', 'Zucchero', '🍬']], 'Pflanzen machen daraus mit Licht und Wasser ihre Nahrung.', 'Con luce e acqua le piante ne fanno il loro nutrimento.'),
  q('Welche Himmelsrichtung ist dort, wo die Sonne aufgeht?', 'In quale direzione sorge il sole?', [['Osten', 'Est', '🌅'], ['Westen', 'Ovest', '🌇'], ['Norden', 'Nord', '🧭']]),
  q('Wozu hat der Mensch Knochen?', 'A cosa servono le ossa?', [['Sie stützen den Körper', 'Sostengono il corpo', '🦴'], ['Sie verdauen das Essen', 'Digeriscono il cibo', '🍎'], ['Sie hören Töne', 'Sentono i suoni', '👂']]),
  q('Welche Energie kommt aus der Natur und geht nicht aus?', 'Quale energia viene dalla natura e non finisce mai?', [['Windkraft', 'Vento', '🌬️'], ['Kohle', 'Carbone', '🪨'], ['Benzin', 'Benzina', '⛽']]),
  q('Was macht ein Frosch als Kaulquappe?', 'Cosa fa la rana quando è un girino?', [['Er lebt im Wasser', "Vive nell'acqua", '🌊'], ['Er fliegt', 'Vola', '🐦'], ['Er lebt im Baum', "Vive sull'albero", '🌳']]),
  q('Welches Tier ist ein Reptil?', 'Quale animale è un rettile?', [['Schlange', 'Serpente', '🐍'], ['Frosch', 'Rana', '🐸'], ['Maus', 'Topo', '🐭']]),
  q('Der Lkw biegt rechts ab. Wo ist es für Radfahrer gefährlich?', 'Il camion gira a destra. Dove è pericoloso per chi va in bici?', [['Rechts neben dem Lkw', 'A destra del camion', '🚛'], ['Weit hinter dem Lkw', 'Molto dietro al camion', '🚲'], ['Auf dem Spielplatz', 'Al parco giochi', '🛝']], 'Das nennt man den toten Winkel. Dort sieht dich der Fahrer nicht.', 'Si chiama angolo cieco: lì l’autista non ti vede.'),
  q('Was braucht ein Feuer zum Brennen?', 'Di cosa ha bisogno il fuoco per bruciare?', [['Luft', 'Aria', '💨'], ['Wasser', 'Acqua', '💧'], ['Schnee', 'Neve', '❄️']], 'Ohne Sauerstoff aus der Luft geht ein Feuer aus.', "Senza l'ossigeno dell'aria il fuoco si spegne."),
]

/** by school year (index 0 = Vorschule has no science game) */
export const NATURE: Quiz[][] = [NATURE1, NATURE1, NATURE2, NATURE3]

export const MORE_BERLIN: Quiz[] = [
  q('Wie viele Bezirke hat Berlin?', 'Quanti distretti ha Berlino?', [['Zwölf', 'Dodici', '🏙️'], ['Drei', 'Tre', '3️⃣'], ['Fünfzig', 'Cinquanta', '🔢']]),
  q('Was stand früher zwischen Ost-Berlin und West-Berlin?', 'Cosa divideva una volta Berlino Est e Berlino Ovest?', [['Die Mauer', 'Il Muro', '🧱'], ['Ein Wald', 'Un bosco', '🌲'], ['Ein Berg', 'Una montagna', '⛰️']], 'Die Mauer fiel im Jahr 1989.', 'Il Muro è caduto nel 1989.'),
  q('In welchem Gebäude tagt der Bundestag?', 'In quale edificio si riunisce il parlamento tedesco?', [['Im Reichstagsgebäude', 'Nel Reichstag', '🏛️'], ['Im Zoo', 'Allo zoo', '🦁'], ['Im Fernsehturm', 'Nella torre della TV', '🗼']], 'Oben auf dem Gebäude ist eine Kuppel aus Glas.', "In cima all'edificio c'è una cupola di vetro."),
  q('Welcher Fluss mündet in Spandau in die Havel?', 'Quale fiume si getta nella Havel a Spandau?', [['Spree', 'Sprea', '🌊'], ['Elbe', 'Elba', '🚢'], ['Donau', 'Danubio', '🛶']]),
  q('Welcher See ist der größte in Berlin?', 'Qual è il lago più grande di Berlino?', [['Müggelsee', 'Müggelsee', '🛶'], ['Wannsee', 'Wannsee', '🏖️'], ['Weißer See', 'Weißer See', '🦢']]),
  q('Was zeigt die Weltzeituhr am Alexanderplatz?', "Cosa mostra l'orologio di Alexanderplatz?", [['Uhrzeiten auf der Welt', 'Le ore nel mondo', '🌍'], ['Das Wetter', 'Il tempo che fa', '🌦️'], ['Die Busse', 'Gli autobus', '🚌']]),
  q('Welches Bundesland liegt rund um Berlin?', 'Quale regione circonda Berlino?', [['Brandenburg', 'Brandeburgo', '🌲'], ['Bayern', 'Baviera', '🏔️'], ['Hessen', 'Assia', '🏙️']], 'Berlin ist eine Stadt und zugleich ein Bundesland.', 'Berlino è una città e allo stesso tempo una regione.'),
  q('Wie heißt die Hauptstadt von Brandenburg?', 'Come si chiama la capitale del Brandeburgo?', [['Potsdam', 'Potsdam', '🏰'], ['Dresden', 'Dresda', '🎭'], ['Hamburg', 'Amburgo', '⚓']]),
  q('Was findest du auf der Museumsinsel?', "Cosa c'è sull'Isola dei musei?", [['Fünf Museen', 'Cinque musei', '🏺'], ['Einen Strand', 'Una spiaggia', '🏖️'], ['Einen Flughafen', 'Un aeroporto', '✈️']]),
  q('Welcher Laternenumzug ist im November?', 'A novembre i bambini in Germania fanno una festa con le lanterne. Quale?', [['Sankt Martin', 'San Martino', '🏮'], ['Ostern', 'Pasqua', '🐣'], ['Karneval', 'Carnevale', '🎭']]),
]

export const GERMANY: Quiz[] = [
  q('Wie viele Bundesländer hat Deutschland?', 'Quante regioni (Bundesländer) ha la Germania?', [['Sechzehn', 'Sedici', '🗺️'], ['Zehn', 'Dieci', '🔟'], ['Zwanzig', 'Venti', '🔢']]),
  q('Welches ist das größte Bundesland?', 'Qual è la regione tedesca più grande?', [['Bayern', 'Baviera', '🏔️'], ['Berlin', 'Berlino', '🐻'], ['Bremen', 'Brema', '🎵']]),
  q('Welche Farben hat die deutsche Flagge?', 'Quali colori ha la bandiera tedesca?', [['Schwarz, Rot, Gold', 'Nero, rosso, oro', '🇩🇪'], ['Blau, Weiß, Rot', 'Blu, bianco, rosso', '🇫🇷'], ['Grün, Weiß, Rot', 'Verde, bianco, rosso', '🇮🇹']]),
  q('Wie heißt der höchste Berg Deutschlands?', 'Come si chiama la montagna più alta della Germania?', [['Zugspitze', 'Zugspitze', '🏔️'], ['Teufelsberg', 'Teufelsberg', '⛰️'], ['Brocken', 'Brocken', '🌲']], 'Die Zugspitze ist 2962 Meter hoch.', 'La Zugspitze è alta 2962 metri.'),
  q('Welcher Fluss fließt durch Hamburg?', 'Quale fiume attraversa Amburgo?', [['Elbe', 'Elba', '🚢'], ['Rhein', 'Reno', '🏰'], ['Spree', 'Sprea', '🛶']]),
  q('Welcher Fluss fließt durch Köln?', 'Quale fiume attraversa Colonia?', [['Rhein', 'Reno', '🏰'], ['Elbe', 'Elba', '🚢'], ['Donau', 'Danubio', '🛶']]),
  q('Welches Meer liegt im Nordosten von Deutschland?', 'Quale mare si trova a nord-est della Germania?', [['Ostsee', 'Mar Baltico', '🏖️'], ['Mittelmeer', 'Mar Mediterraneo', '🌊'], ['Schwarzes Meer', 'Mar Nero', '⚓']]),
  q('Welches Land grenzt an Deutschland?', 'Quale paese confina con la Germania?', [['Polen', 'Polonia', '🇵🇱'], ['Italien', 'Italia', '🇮🇹'], ['Spanien', 'Spagna', '🇪🇸']], 'Deutschland hat neun Nachbarländer.', 'La Germania ha nove paesi vicini.'),
  q('Auf welchem Kontinent liegt Deutschland?', 'In quale continente si trova la Germania?', [['Europa', 'Europa', '🌍'], ['Afrika', 'Africa', '🦁'], ['Asien', 'Asia', '🐼']]),
  q('Welche deutsche Insel ist die größte?', "Qual è l'isola tedesca più grande?", [['Rügen', 'Rügen', '🏝️'], ['Sylt', 'Sylt', '🏖️'], ['Pfaueninsel', 'Isola dei pavoni', '🦚']]),
  q('Wo ist auf einer Landkarte meistens Norden?', 'Dove si trova di solito il nord su una carta geografica?', [['Oben', 'In alto', '⬆️'], ['Unten', 'In basso', '⬇️'], ['Links', 'A sinistra', '⬅️']]),
  q('Aus welchem Land kommt die Pizza?', 'Da quale paese viene la pizza?', [['Italien', 'Italia', '🇮🇹'], ['Polen', 'Polonia', '🇵🇱'], ['Dänemark', 'Danimarca', '🇩🇰']]),
]
