// Reading: sentences and short texts. German and Italian are written separately where the language
// matters; everything here is read by the child, Berli only reads the question.

/** "Can that be true?" */
export const TRUE_FALSE: { de: string; it: string; ok: boolean }[] = [
  { de: 'Ein Fisch kann schwimmen.', it: 'Un pesce sa nuotare.', ok: true },
  { de: 'Ein Stein ist weich.', it: 'Un sasso è morbido.', ok: false },
  { de: 'Im Winter ist es kalt.', it: "D'inverno fa freddo.", ok: true },
  { de: 'Kühe legen Eier.', it: 'Le mucche fanno le uova.', ok: false },
  { de: 'Am Tag scheint die Sonne.', it: 'Di giorno splende il sole.', ok: true },
  { de: 'Ein Elefant ist kleiner als eine Maus.', it: 'Un elefante è più piccolo di un topo.', ok: false },
  { de: 'Mit der Schere kann man schneiden.', it: 'Con le forbici si può tagliare.', ok: true },
  { de: 'Schnee ist heiß.', it: 'La neve è calda.', ok: false },
  { de: 'Eine Woche hat sieben Tage.', it: 'Una settimana ha sette giorni.', ok: true },
  { de: 'Ein Auto hat vier Räder.', it: 'Una macchina ha quattro ruote.', ok: true },
  { de: 'Bienen machen Honig.', it: 'Le api fanno il miele.', ok: true },
  { de: 'Katzen können bellen.', it: 'I gatti sanno abbaiare.', ok: false },
  { de: 'Im Regen wird man nass.', it: 'Sotto la pioggia ci si bagna.', ok: true },
  { de: 'Bäume können laufen.', it: 'Gli alberi sanno correre.', ok: false },
  { de: 'Eis schmilzt in der Sonne.', it: 'Il gelato si scioglie al sole.', ok: true },
  { de: 'Eine reife Banane ist blau.', it: 'Una banana matura è blu.', ok: false },
  { de: 'Mit den Ohren hören wir.', it: 'Con le orecchie sentiamo.', ok: true },
  { de: 'Ein Hund hat sechs Beine.', it: 'Un cane ha sei zampe.', ok: false },
  { de: 'Vögel haben Federn.', it: 'Gli uccelli hanno le piume.', ok: true },
  { de: 'Der Mond ist viereckig.', it: 'La luna è quadrata.', ok: false },
  { de: 'In der Nacht ist es dunkel.', it: 'Di notte è buio.', ok: true },
  { de: 'Ein Fahrrad fährt mit Milch.', it: 'Una bicicletta va a latte.', ok: false },
]

/** Sentence with a gap: [sentence, right word, two wrong words] */
export const CLOZE_DE: [string, string, [string, string]][] = [
  ['Der Hund _ laut.', 'bellt', ['miaut', 'fliegt']], ['Ich putze meine _.', 'Zähne', ['Wolken', 'Berge']], ['Im Herbst fallen die _ vom Baum.', 'Blätter', ['Fische', 'Steine']],
  ['Der Vogel baut ein _.', 'Nest', ['Auto', 'Bett']], ['Wir gehen um acht Uhr in die _.', 'Schule', ['Suppe', 'Tasche']], ['Das Baby _ in der Wiege.', 'schläft', ['bellt', 'fährt']],
  ['Der Zug hält am _.', 'Bahnhof', ['Kuchen', 'Himmel']], ['Oma backt einen _.', 'Kuchen', ['Stuhl', 'Regen']], ['Im Sommer ist es _.', 'warm', ['eckig', 'leise']],
  ['Die Katze trinkt _.', 'Wasser', ['Sand', 'Papier']], ['Ich schreibe mit dem _.', 'Stift', ['Löffel', 'Schuh']], ['Der Elefant hat einen langen _.', 'Rüssel', ['Flügel', 'Hut']],
  ['Wenn es regnet, brauche ich einen _.', 'Schirm', ['Schlitten', 'Ball']], ['Der Bäcker verkauft _.', 'Brot', ['Reifen', 'Socken']],
]
export const CLOZE_IT: [string, string, [string, string]][] = [
  ['Il cane _ forte.', 'abbaia', ['miagola', 'vola']], ['Mi lavo i _.', 'denti', ['monti', 'fogli']], ["In autunno cadono le _ dall'albero.", 'foglie', ['torte', 'ruote']],
  ["L'uccello costruisce un _.", 'nido', ['letto', 'treno']], ['Alle otto andiamo a _.', 'scuola', ['zuppa', 'borsa']], ['Il bebè _ nella culla.', 'dorme', ['abbaia', 'guida']],
  ['Il treno si ferma in _.', 'stazione', ['torta', 'cielo']], ['La nonna prepara una _.', 'torta', ['sedia', 'pioggia']], ["D'estate fa _.", 'caldo', ['quadrato', 'zitto']],
  ["Il gatto beve l'_.", 'acqua', ['ala', 'erba']], ['Scrivo con la _.', 'matita', ['forchetta', 'scarpa']], ["L'elefante ha una lunga _.", 'proboscide', ['piuma', 'ruota']],
  ["Quando piove prendo l'_.", 'ombrello', ['albero', 'orologio']], ['Il panettiere vende il _.', 'pane', ['sapone', 'sasso']],
]

/** A short text with questions; options[0] is right. Texts are [German, Italian]. */
export type Text = { id: string; level: number; emoji: string; title: [string, string]; text: [string, string]; qs: { q: [string, string]; a: [string, string][] }[] }

export const TEXTS: Text[] = [
  // ---------- 2. Klasse: three sentences ----------
  {
    id: 'hund', level: 9, emoji: '🐶', title: ['Mias Hund', 'Il cane di Mia'],
    text: ['Mia hat einen kleinen Hund. Er heißt Flecki. Flecki spielt gern mit dem roten Ball.', 'Mia ha un cane piccolo. Si chiama Macchia. Macchia gioca volentieri con la palla rossa.'],
    qs: [
      { q: ['Wie heißt der Hund?', 'Come si chiama il cane?'], a: [['Flecki', 'Macchia'], ['Mia', 'Mia'], ['Ball', 'Palla']] },
      { q: ['Womit spielt der Hund?', 'Con cosa gioca il cane?'], a: [['mit dem Ball', 'con la palla'], ['mit der Katze', 'con il gatto'], ['mit dem Schuh', 'con la scarpa']] },
    ],
  },
  {
    id: 'park', level: 9, emoji: '🌳', title: ['Im Park', 'Al parco'],
    text: ['Ali und Tom gehen in den Park. Ali klettert auf einen Baum. Tom schaut den Enten zu.', 'Ali e Tom vanno al parco. Ali si arrampica su un albero. Tom guarda le anatre.'],
    qs: [
      { q: ['Wer klettert auf den Baum?', "Chi si arrampica sull'albero?"], a: [['Ali', 'Ali'], ['Tom', 'Tom'], ['die Ente', "l'anatra"]] },
      { q: ['Was macht Tom?', 'Cosa fa Tom?'], a: [['Er schaut den Enten zu.', 'Guarda le anatre.'], ['Er isst ein Eis.', 'Mangia un gelato.'], ['Er schläft.', 'Dorme.']] },
    ],
  },
  {
    id: 'regen', level: 9, emoji: '🌧️', title: ['Regentag', 'Un giorno di pioggia'],
    text: ['Es regnet. Lea zieht ihre gelben Stiefel an. Dann springt sie in eine große Pfütze.', 'Piove. Lea si mette gli stivali gialli. Poi salta in una grande pozzanghera.'],
    qs: [
      { q: ['Welche Farbe haben die Stiefel?', 'Di che colore sono gli stivali?'], a: [['gelb', 'gialli'], ['rot', 'rossi'], ['blau', 'blu']] },
      { q: ['Wohin springt Lea?', 'Dove salta Lea?'], a: [['in eine Pfütze', 'in una pozzanghera'], ['ins Bett', 'nel letto'], ['in den See', 'nel lago']] },
    ],
  },
  {
    id: 'brot', level: 9, emoji: '🥪', title: ['Frühstück', 'La colazione'],
    text: ['Am Morgen isst Emil ein Brot mit Käse. Seine Schwester isst Müsli. Beide trinken Milch.', 'La mattina Emil mangia pane e formaggio. Sua sorella mangia i cereali. Tutti e due bevono il latte.'],
    qs: [
      { q: ['Was isst Emil?', 'Cosa mangia Emil?'], a: [['Brot mit Käse', 'pane e formaggio'], ['Müsli', 'cereali'], ['einen Apfel', 'una mela']] },
      { q: ['Was trinken beide?', 'Cosa bevono tutti e due?'], a: [['Milch', 'latte'], ['Saft', 'succo'], ['Tee', 'tè']] },
    ],
  },
  {
    id: 'zug', level: 9, emoji: '🚂', title: ['Oma kommt', 'Arriva la nonna'],
    text: ['Oma fährt mit dem Zug zu Nora. Der Zug kommt um drei Uhr an. Nora wartet am Bahnhof mit Blumen.', 'La nonna va da Nora in treno. Il treno arriva alle tre. Nora aspetta alla stazione con i fiori.'],
    qs: [
      { q: ['Wer kommt zu Besuch?', 'Chi arriva in visita?'], a: [['Oma', 'la nonna'], ['Opa', 'il nonno'], ['Nora', 'Nora']] },
      { q: ['Wo wartet Nora?', 'Dove aspetta Nora?'], a: [['am Bahnhof', 'alla stazione'], ['zu Hause', 'a casa'], ['in der Schule', 'a scuola']] },
    ],
  },
  // ---------- 3. Klasse: find it in the text ----------
  {
    id: 'flohmarkt', level: 10, emoji: '🧸', title: ['Auf dem Flohmarkt', 'Al mercatino'],
    text: [
      'Am Sonntag gehen Leni und ihr Vater auf den Flohmarkt. Leni möchte ihre alten Spiele verkaufen. Zuerst kommt lange niemand. Dann kauft ein Junge ihr Puzzle für zwei Euro. Am Ende hat Leni elf Euro verdient. Davon kauft sie sich ein Buch über Wale.',
      'Domenica Leni e suo padre vanno al mercatino. Leni vuole vendere i suoi vecchi giochi. All’inizio non viene nessuno. Poi un bambino compra il suo puzzle per due euro. Alla fine Leni ha guadagnato undici euro. Con questi soldi si compra un libro sulle balene.',
    ],
    qs: [
      { q: ['Wann gehen sie auf den Flohmarkt?', 'Quando vanno al mercatino?'], a: [['am Sonntag', 'domenica'], ['am Samstag', 'sabato'], ['am Montag', 'lunedì']] },
      { q: ['Was kauft der Junge?', 'Cosa compra il bambino?'], a: [['ein Puzzle', 'un puzzle'], ['ein Buch', 'un libro'], ['einen Ball', 'una palla']] },
      { q: ['Wie viel Geld hat Leni verdient?', 'Quanto ha guadagnato Leni?'], a: [['elf Euro', 'undici euro'], ['zwei Euro', 'due euro'], ['zwölf Euro', 'dodici euro']] },
    ],
  },
  {
    id: 'zelt', level: 10, emoji: '⛺', title: ['Die Nacht im Zelt', 'La notte in tenda'],
    text: [
      'Paul und Emil schlafen zum ersten Mal im Garten. Sie bauen ein grünes Zelt auf und nehmen zwei Taschenlampen mit. In der Nacht raschelt es im Gebüsch. Paul bekommt Angst. Emil leuchtet mit der Lampe nach draußen. Da sitzt ein Igel und frisst einen Apfel.',
      'Paul ed Emil dormono per la prima volta in giardino. Montano una tenda verde e prendono due torce. Di notte si sente un rumore tra i cespugli. Paul ha paura. Emil fa luce fuori con la torcia. C’è un riccio che mangia una mela.',
    ],
    qs: [
      { q: ['Welche Farbe hat das Zelt?', 'Di che colore è la tenda?'], a: [['grün', 'verde'], ['blau', 'blu'], ['gelb', 'gialla']] },
      { q: ['Wer bekommt Angst?', 'Chi ha paura?'], a: [['Paul', 'Paul'], ['Emil', 'Emil'], ['der Igel', 'il riccio']] },
      { q: ['Was frisst der Igel?', 'Cosa mangia il riccio?'], a: [['einen Apfel', 'una mela'], ['einen Wurm', 'un verme'], ['ein Brot', 'un pane']] },
    ],
  },
  {
    id: 'kuchen', level: 10, emoji: '🎂', title: ['Der Geburtstagskuchen', 'La torta di compleanno'],
    text: [
      'Morgen wird Mama vierzig Jahre alt. Sofia und Papa backen heimlich einen Schokoladenkuchen. Sofia rührt den Teig, Papa stellt den Ofen an. Nach einer Stunde riecht das ganze Haus gut. Sie verstecken den Kuchen im Keller. Nur die Katze hat alles gesehen.',
      'Domani la mamma compie quarant’anni. Sofia e papà preparano di nascosto una torta al cioccolato. Sofia mescola l’impasto, papà accende il forno. Dopo un’ora tutta la casa profuma. Nascondono la torta in cantina. Solo la gatta ha visto tutto.',
    ],
    qs: [
      { q: ['Für wen ist der Kuchen?', 'Per chi è la torta?'], a: [['für Mama', 'per la mamma'], ['für Papa', 'per papà'], ['für Sofia', 'per Sofia']] },
      { q: ['Was macht Sofia?', 'Cosa fa Sofia?'], a: [['Sie rührt den Teig.', 'Mescola l’impasto.'], ['Sie stellt den Ofen an.', 'Accende il forno.'], ['Sie schläft im Keller.', 'Dorme in cantina.']] },
      { q: ['Wo verstecken sie den Kuchen?', 'Dove nascondono la torta?'], a: [['im Keller', 'in cantina'], ['im Garten', 'in giardino'], ['unter dem Bett', 'sotto il letto']] },
    ],
  },
  // ---------- 3. Klasse: read between the lines ----------
  {
    id: 'handschuh', level: 11, emoji: '🧤', title: ['Der verlorene Handschuh', 'Il guanto perso'],
    text: [
      'Nora kommt nach Hause. Ihre Nase ist rot, und auf ihrer Mütze liegen weiße Flocken. Sie zieht einen Handschuh aus und sucht den anderen. „Oh nein!“, ruft sie. Da klingelt es. Vor der Tür steht Ali und hält etwas Blaues aus Wolle in der Hand.',
      'Nora torna a casa. Ha il naso rosso e sul berretto ci sono dei fiocchi bianchi. Si toglie un guanto e cerca l’altro. «Oh no!», esclama. In quel momento suonano. Alla porta c’è Ali con qualcosa di lana blu in mano.',
    ],
    qs: [
      { q: ['Welche Jahreszeit ist es?', 'Che stagione è?'], a: [['Winter', 'inverno'], ['Sommer', 'estate'], ['Frühling', 'primavera']] },
      { q: ['Was hält Ali in der Hand?', 'Cosa tiene in mano Ali?'], a: [['Noras Handschuh', 'il guanto di Nora'], ['einen Schneeball', 'una palla di neve'], ['eine Mütze', 'un berretto']] },
      { q: ['Warum ruft Nora „Oh nein!“?', 'Perché Nora esclama «Oh no!»?'], a: [['Ihr fehlt etwas.', 'Le manca qualcosa.'], ['Ihr ist zu warm.', 'Ha troppo caldo.'], ['Sie hat Hunger.', 'Ha fame.']] },
    ],
  },
  {
    id: 'theater', level: 11, emoji: '🎭', title: ['Der große Auftritt', 'Il grande spettacolo'],
    text: [
      'Toms Hände zittern. Hinter dem Vorhang hört er viele Stimmen. Er sagt leise noch einmal seinen Satz: „Ich bin der König!“ Dann geht das Licht an. Tom holt tief Luft und geht los. Später klatschen alle, und Tom strahlt über das ganze Gesicht.',
      'A Tom tremano le mani. Dietro il sipario sente tante voci. Ripete piano la sua frase: «Io sono il re!» Poi si accende la luce. Tom fa un respiro profondo e va. Più tardi tutti applaudono e Tom ha un sorriso grandissimo.',
    ],
    qs: [
      { q: ['Wo ist Tom?', 'Dove si trova Tom?'], a: [['auf einer Bühne', 'a teatro'], ['im Schwimmbad', 'in piscina'], ['im Supermarkt', 'al supermercato']] },
      { q: ['Wie fühlt sich Tom am Anfang?', 'Come si sente Tom all’inizio?'], a: [['aufgeregt', 'agitato'], ['müde', 'stanco'], ['wütend', 'arrabbiato']] },
      { q: ['Wie fühlt sich Tom am Ende?', 'Come si sente Tom alla fine?'], a: [['stolz', 'orgoglioso'], ['traurig', 'triste'], ['hungrig', 'affamato']] },
    ],
  },
  {
    id: 'kiste', level: 11, emoji: '📦', title: ['Die Kiste im Flur', 'La scatola nel corridoio'],
    text: [
      'Im Flur steht eine Kiste mit Löchern im Deckel. Auf einmal bewegt sie sich ein bisschen. Emil hört ein leises Miauen. Papa lächelt und legt den Finger auf den Mund. „Erst nach dem Kerzenauspusten!“, sagt er. Emil kann kaum still sitzen.',
      'Nel corridoio c’è una scatola con dei buchi nel coperchio. All’improvviso si muove un po’. Emil sente un miagolio leggero. Papà sorride e mette un dito sulla bocca. «Solo dopo aver spento le candeline!», dice. Emil non riesce a stare fermo.',
    ],
    qs: [
      { q: ['Was ist in der Kiste?', 'Cosa c’è nella scatola?'], a: [['eine Katze', 'un gattino'], ['ein Ball', 'una palla'], ['ein Kuchen', 'una torta']] },
      { q: ['Welcher Tag ist heute?', 'Che giorno è oggi?'], a: [['Emils Geburtstag', 'il compleanno di Emil'], ['der erste Schultag', 'il primo giorno di scuola'], ['Papas Urlaub', 'la vacanza di papà']] },
      { q: ['Wozu sind die Löcher im Deckel?', 'A cosa servono i buchi nel coperchio?'], a: [['zum Atmen', 'per respirare'], ['zum Tragen', 'per portarla'], ['zum Bauen', 'per costruire']] },
    ],
  },
  // ---------- 3. Klasse: factual texts ----------
  {
    id: 'igel', level: 12, emoji: '🦔', title: ['Der Igel', 'Il riccio'],
    text: [
      'Der Igel ist ein Säugetier. Auf seinem Rücken hat er etwa siebentausend Stacheln. Bei Gefahr rollt er sich zu einer Kugel zusammen. Igel sind in der Nacht wach. Sie fressen Käfer, Würmer und Schnecken. Im Winter schlafen sie in einem Nest aus Laub.',
      'Il riccio è un mammifero. Sulla schiena ha circa settemila aculei. In caso di pericolo si chiude a palla. I ricci sono svegli di notte. Mangiano coleotteri, vermi e lumache. D’inverno dormono in un nido di foglie.',
    ],
    qs: [
      { q: ['Was macht der Igel bei Gefahr?', 'Cosa fa il riccio in caso di pericolo?'], a: [['Er rollt sich zusammen.', 'Si chiude a palla.'], ['Er fliegt weg.', 'Vola via.'], ['Er bellt laut.', 'Abbaia forte.']] },
      { q: ['Wann ist der Igel wach?', 'Quando è sveglio il riccio?'], a: [['in der Nacht', 'di notte'], ['am Mittag', 'a mezzogiorno'], ['nur im Winter', 'solo d’inverno']] },
      { q: ['Woraus ist sein Winternest?', 'Di cosa è fatto il suo nido invernale?'], a: [['aus Laub', 'di foglie'], ['aus Steinen', 'di sassi'], ['aus Schnee', 'di neve']] },
    ],
  },
  {
    id: 'bienen', level: 12, emoji: '🐝', title: ['Die Honigbiene', 'L’ape'],
    text: [
      'Honigbienen leben in einem großen Volk. Nur die Königin legt Eier. Die Arbeiterinnen sammeln Nektar und Blütenstaub. Wenn sie eine gute Wiese gefunden haben, tanzen sie im Stock. So zeigen sie den anderen den Weg. Aus dem Nektar entsteht Honig.',
      'Le api vivono in una grande colonia. Solo la regina depone le uova. Le operaie raccolgono nettare e polline. Quando trovano un buon prato, danzano nell’alveare. Così mostrano la strada alle altre. Dal nettare si forma il miele.',
    ],
    qs: [
      { q: ['Wer legt die Eier?', 'Chi depone le uova?'], a: [['die Königin', 'la regina'], ['die Arbeiterinnen', 'le operaie'], ['alle Bienen', 'tutte le api']] },
      { q: ['Wie zeigen Bienen den Weg?', 'Come mostrano la strada le api?'], a: [['Sie tanzen.', 'Danzano.'], ['Sie singen.', 'Cantano.'], ['Sie malen.', 'Disegnano.']] },
      { q: ['Woraus entsteht Honig?', 'Da cosa si forma il miele?'], a: [['aus Nektar', 'dal nettare'], ['aus Wasser', 'dall’acqua'], ['aus Eiern', 'dalle uova']] },
    ],
  },
  {
    id: 'spree', level: 12, emoji: '🛶', title: ['Die Spree', 'La Sprea'],
    text: [
      'Die Spree ist ein Fluss. Sie entspringt im Südosten von Sachsen und fließt durch den Spreewald. Dort teilt sie sich in viele kleine Arme. Danach fließt sie mitten durch Berlin. In Spandau mündet sie in die Havel. Insgesamt ist sie etwa 400 Kilometer lang.',
      'La Sprea è un fiume. Nasce nel sud-est della Sassonia e attraversa lo Spreewald. Lì si divide in tanti piccoli bracci. Poi passa in mezzo a Berlino. A Spandau si getta nel fiume Havel. In tutto è lunga circa 400 chilometri.',
    ],
    qs: [
      { q: ['Was ist die Spree?', 'Cos’è la Sprea?'], a: [['ein Fluss', 'un fiume'], ['ein Berg', 'un monte'], ['eine Straße', 'una strada']] },
      { q: ['Wohin mündet die Spree?', 'Dove si getta la Sprea?'], a: [['in die Havel', 'nella Havel'], ['in die Nordsee', 'nel Mare del Nord'], ['in den Rhein', 'nel Reno']] },
      { q: ['Wie lang ist die Spree ungefähr?', 'Quanto è lunga circa la Sprea?'], a: [['400 Kilometer', '400 chilometri'], ['40 Kilometer', '40 chilometri'], ['400 Meter', '400 metri']] },
    ],
  },
]
