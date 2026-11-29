// Grammar for 2nd and 3rd grade, separate per language.

/** word class: n = Nomen/nome, v = Verb/verbo, a = Adjektiv/aggettivo */
export const CLASSES: { de: Record<'n' | 'v' | 'a', string[]>; it: Record<'n' | 'v' | 'a', string[]> } = {
  de: {
    n: ['Hund', 'Schule', 'Baum', 'Freundin', 'Regen', 'Tisch', 'Insel', 'Zug', 'Käse', 'Spiel'],
    v: ['laufen', 'singen', 'schlafen', 'malen', 'essen', 'springen', 'lachen', 'schreiben', 'bauen', 'fliegen'],
    a: ['groß', 'lustig', 'schnell', 'kalt', 'rot', 'müde', 'leise', 'rund', 'süß', 'mutig'],
  },
  it: {
    n: ['cane', 'scuola', 'albero', 'amica', 'pioggia', 'tavolo', 'isola', 'treno', 'formaggio', 'gioco'],
    v: ['correre', 'cantare', 'dormire', 'disegnare', 'mangiare', 'saltare', 'ridere', 'scrivere', 'costruire', 'volare'],
    a: ['grande', 'divertente', 'veloce', 'freddo', 'rosso', 'stanco', 'silenzioso', 'rotondo', 'dolce', 'coraggioso'],
  },
}

/** [sentence with a gap, base form, right, two wrong] */
export type Gap = [string, string, string, [string, string]]

/** verb forms in the present */
export const PRESENT: { de: Gap[]; it: Gap[] } = {
  de: [
    ['Du _ Ball.', 'spielen', 'spielst', ['spielt', 'spiele']], ['Er _ schnell.', 'laufen', 'läuft', ['lauft', 'laufe']], ['Wir _ Suppe.', 'essen', 'essen', ['isst', 'esse']],
    ['Ich _ Rad.', 'fahren', 'fahre', ['fährst', 'fahrt']], ['Du _ ein Buch.', 'lesen', 'liest', ['lest', 'lese']], ['Ihr _ ein Bild.', 'malen', 'malt', ['malen', 'male']],
    ['Mia _ im Bett.', 'schlafen', 'schläft', ['schlaft', 'schlafe']], ['Wir _ ein Lied.', 'singen', 'singen', ['singt', 'singst']], ['Du _ mir.', 'helfen', 'hilfst', ['helfst', 'hilft']],
    ['Tom _ den Ball.', 'werfen', 'wirft', ['werft', 'werfe']], ['Ihr _ Hunger.', 'haben', 'habt', ['hat', 'haben']], ['Ich _ müde.', 'sein', 'bin', ['bist', 'ist']],
    ['Du _ mir die Hand.', 'geben', 'gibst', ['gebst', 'gibt']], ['Er _ einen Vogel.', 'sehen', 'sieht', ['seht', 'sehe']],
  ],
  it: [
    ['Tu _ a palla.', 'giocare', 'giochi', ['gioca', 'gioco']], ['Io _ veloce.', 'correre', 'corro', ['corri', 'corre']], ['Noi _ la zuppa.', 'mangiare', 'mangiamo', ['mangiate', 'mangiano']],
    ['Loro _ nel letto.', 'dormire', 'dormono', ['dormiamo', 'dorme']], ['Lui _ un libro.', 'leggere', 'legge', ['leggo', 'leggi']], ['Voi _ una canzone.', 'cantare', 'cantate', ['cantiamo', 'cantano']],
    ['Io _ a scuola.', 'andare', 'vado', ['vai', 'va']], ['Tu _ fame.', 'avere', 'hai', ['ha', 'ho']], ['Lei _ stanca.', 'essere', 'è', ['sei', 'sono']],
    ['Noi _ i compiti.', 'fare', 'facciamo', ['fate', 'fanno']], ['Loro _ il latte.', 'bere', 'bevono', ['bevo', 'beviamo']], ['Voi _ una lettera.', 'scrivere', 'scrivete', ['scriviamo', 'scrivono']],
    ['Io _ la porta.', 'aprire', 'apro', ['apri', 'apre']], ['Tu _ un uccello.', 'vedere', 'vedi', ['vedo', 'vede']],
  ],
}

/** German: comparison [base, comparative, superlative, wrong comparatives, wrong superlatives] */
export const COMPARE_DE: [string, string, string, [string, string], [string, string]][] = [
  ['klein', 'kleiner', 'am kleinsten', ['mehr klein', 'kleinerer'], ['am kleinesten', 'am kleineren']],
  ['groß', 'größer', 'am größten', ['großer', 'mehr groß'], ['am großten', 'am größeren']],
  ['alt', 'älter', 'am ältesten', ['alter', 'mehr alt'], ['am altesten', 'am älteren']],
  ['gut', 'besser', 'am besten', ['guter', 'mehr gut'], ['am gutesten', 'am besseren']],
  ['viel', 'mehr', 'am meisten', ['vieler', 'mehrer'], ['am vielsten', 'am mehrsten']],
  ['warm', 'wärmer', 'am wärmsten', ['warmer', 'mehr warm'], ['am warmsten', 'am wärmeren']],
  ['kurz', 'kürzer', 'am kürzesten', ['kurzer', 'mehr kurz'], ['am kurzesten', 'am kürzeren']],
  ['schnell', 'schneller', 'am schnellsten', ['mehr schnell', 'schnellerer'], ['am schnelleren', 'am schnellersten']],
  ['hoch', 'höher', 'am höchsten', ['hocher', 'höcher'], ['am hochsten', 'am höhersten']],
  ['lang', 'länger', 'am längsten', ['langer', 'mehr lang'], ['am langsten', 'am längeren']],
  ['stark', 'stärker', 'am stärksten', ['starker', 'mehr stark'], ['am starksten', 'am stärkeren']],
  ['gern', 'lieber', 'am liebsten', ['gerner', 'mehr gern'], ['am gernsten', 'am lieberen']],
]

/** Italian: adjectives that agree with the noun */
export const AGREE_IT: Gap[] = [
  ['la macchina _', 'rosso', 'rossa', ['rosso', 'rosse']], ['i cani _', 'piccolo', 'piccoli', ['piccolo', 'piccole']], ['le mele _', 'verde', 'verdi', ['verde', 'verda']],
  ['il libro _', 'nuovo', 'nuovo', ['nuova', 'nuovi']], ['le stelle _', 'luminoso', 'luminose', ['luminosi', 'luminosa']], ['la torta _', 'buono', 'buona', ['buono', 'buone']],
  ['gli alberi _', 'alto', 'alti', ['alto', 'alte']], ['la casa _', 'grande', 'grande', ['granda', 'grandi']], ['i bambini _', 'felice', 'felici', ['felice', 'felichi']],
  ['le scarpe _', 'nuovo', 'nuove', ['nuova', 'nuovi']], ['il gelato _', 'freddo', 'freddo', ['fredda', 'freddi']], ['l’isola _', 'lontano', 'lontana', ['lontano', 'lontane']],
]

/** past: [present, past, two wrong] – German Präteritum, Italian imperfetto */
export const PAST: { de: [string, string, [string, string]][]; it: [string, string, [string, string]][] } = {
  de: [
    ['gehe', 'ging', ['gehte', 'gang']], ['laufe', 'lief', ['laufte', 'lauf']], ['esse', 'aß', ['esste', 'iss']], ['sehe', 'sah', ['sehte', 'sieh']], ['spiele', 'spielte', ['spielt', 'gespielt']],
    ['komme', 'kam', ['kommte', 'komm']], ['schreibe', 'schrieb', ['schreibte', 'schreib']], ['singe', 'sang', ['singte', 'sung']], ['trinke', 'trank', ['trinkte', 'trunk']], ['fahre', 'fuhr', ['fahrte', 'fahr']],
    ['schlafe', 'schlief', ['schlafte', 'schlaf']], ['bin', 'war', ['binte', 'wurde']], ['habe', 'hatte', ['habte', 'hat']], ['finde', 'fand', ['findete', 'fund']], ['lese', 'las', ['leste', 'lies']],
    ['nehme', 'nahm', ['nehmte', 'nimm']],
  ],
  it: [
    ['gioco', 'giocavo', ['gioco', 'giocherò']], ['corro', 'correvo', ['corro', 'correrò']], ['mangio', 'mangiavo', ['mangio', 'mangerò']], ['dormo', 'dormivo', ['dormo', 'dormirò']], ['leggo', 'leggevo', ['leggo', 'leggerò']],
    ['vado', 'andavo', ['vado', 'andrò']], ['sono', 'ero', ['sono', 'sarò']], ['ho', 'avevo', ['ho', 'avrò']], ['bevo', 'bevevo', ['bevo', 'berrò']], ['faccio', 'facevo', ['faccio', 'farò']],
    ['scrivo', 'scrivevo', ['scrivo', 'scriverò']], ['canto', 'cantavo', ['canto', 'canterò']], ['vengo', 'venivo', ['vengo', 'verrò']], ['vedo', 'vedevo', ['vedo', 'vedrò']],
  ],
}

/** participles */
export const PERFECT: { de: Gap[]; it: Gap[] } = {
  de: [
    ['Ich habe einen Brief _.', 'schreiben', 'geschrieben', ['geschreibt', 'schreibt']], ['Wir haben Fußball _.', 'spielen', 'gespielt', ['gespielen', 'spielten']], ['Ich bin nach Hause _.', 'gehen', 'gegangen', ['gegeht', 'ging']],
    ['Mia hat ein Lied _.', 'singen', 'gesungen', ['gesingt', 'sang']], ['Ich habe Saft _.', 'trinken', 'getrunken', ['getrinkt', 'trank']], ['Tom hat ein Buch _.', 'lesen', 'gelesen', ['gelest', 'las']],
    ['Wir haben Pizza _.', 'essen', 'gegessen', ['geesst', 'aßen']], ['Der Zug ist schnell _.', 'fahren', 'gefahren', ['gefahrt', 'fuhr']], ['Ich habe gut _.', 'schlafen', 'geschlafen', ['geschlaft', 'schlief']],
    ['Oma hat Kuchen _.', 'backen', 'gebacken', ['gebackt', 'backte']], ['Ich habe den Schlüssel _.', 'finden', 'gefunden', ['gefindet', 'fand']], ['Ich habe dir _.', 'helfen', 'geholfen', ['gehelft', 'half']],
    ['Sie hat laut _.', 'lachen', 'gelacht', ['gelachen', 'lachte']], ['Er hat den Ball _.', 'werfen', 'geworfen', ['gewerft', 'warf']],
  ],
  it: [
    ['Ho _ una lettera.', 'scrivere', 'scritto', ['scrivuto', 'scrivito']], ['Ho _ un libro.', 'leggere', 'letto', ['leggiuto', 'leggeto']], ['Ho _ la pizza.', 'mangiare', 'mangiato', ['mangiuto', 'mangito']],
    ['Ho _ i compiti.', 'fare', 'fatto', ['faciuto', 'fato']], ['Ho _ la porta.', 'aprire', 'aperto', ['aprito', 'apruto']], ['Ho _ un succo.', 'bere', 'bevuto', ['bevito', 'beruto']],
    ['Ho _ la verità.', 'dire', 'detto', ['dicuto', 'dito']], ['Ho _ la luce.', 'accendere', 'acceso', ['accenduto', 'accendito']], ['Ho _ la finestra.', 'chiudere', 'chiuso', ['chiuduto', 'chiudito']],
    ['Ho _ un regalo.', 'prendere', 'preso', ['prenduto', 'prendito']], ['Ho _ bene.', 'dormire', 'dormito', ['dormuto', 'dormato']], ['Ho _ il libro sul tavolo.', 'mettere', 'messo', ['mettuto', 'mettito']],
    ['Ho _ una canzone.', 'cantare', 'cantato', ['cantito', 'cantuto']], ['Ho _ tanto.', 'ridere', 'riso', ['riduto', 'ridito']],
  ],
}

/** sentences cut into parts; part 0 is the subject, part 1 the verb */
export const SENTENCES: { de: [string, string, string][]; it: [string, string, string][] } = {
  de: [
    ['Der Hund', 'jagt', 'die Katze'], ['Meine Oma', 'backt', 'einen Kuchen'], ['Die Kinder', 'spielen', 'im Garten'], ['Ali', 'liest', 'ein Buch'], ['Der Zug', 'fährt', 'nach Hamburg'], ['Das Pferd', 'frisst', 'frisches Gras'],
    ['Die Lehrerin', 'schreibt', 'an die Tafel'], ['Mein Bruder', 'sucht', 'seinen Schuh'], ['Die Vögel', 'bauen', 'ein Nest'], ['Papa', 'kocht', 'eine Suppe'],
  ],
  it: [
    ['Il cane', 'insegue', 'il gatto'], ['Mia nonna', 'prepara', 'una torta'], ['I bambini', 'giocano', 'in giardino'], ['Ali', 'legge', 'un libro'], ['Il treno', 'va', 'ad Amburgo'], ['Il cavallo', 'mangia', "l'erba fresca"],
    ['La maestra', 'scrive', 'alla lavagna'], ['Mio fratello', 'cerca', 'la scarpa'], ['Gli uccelli', 'costruiscono', 'un nido'], ['Papà', 'cucina', 'una zuppa'],
  ],
}

/** opposites, for the memory game */
export const OPPOSITES: { de: [string, string][]; it: [string, string][] } = {
  de: [['groß', 'klein'], ['heiß', 'kalt'], ['schnell', 'langsam'], ['laut', 'leise'], ['hell', 'dunkel'], ['jung', 'alt'], ['dick', 'dünn'], ['voll', 'leer'], ['süß', 'sauer'], ['lang', 'kurz'], ['nass', 'trocken'], ['hart', 'weich']],
  it: [['grande', 'piccolo'], ['caldo', 'freddo'], ['veloce', 'lento'], ['forte', 'debole'], ['chiaro', 'scuro'], ['giovane', 'vecchio'], ['grasso', 'magro'], ['pieno', 'vuoto'], ['dolce', 'amaro'], ['lungo', 'corto'], ['bagnato', 'asciutto'], ['duro', 'morbido']],
}
