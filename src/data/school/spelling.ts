// Spelling. [word with a gap "_", right piece, wrong pieces, the spoken word, emoji, hint after a right answer]
// An empty first field means: choose between whole words.
export type Spell = [gap: string, right: string, wrong: string[], word: string, emoji: string, fact?: string]

const longer = (word: string, long: string, letter: string): string => `${word} – ${long}: Verlängere das Wort, dann hörst du das ${letter}.`

export const SPELLING_DE: Record<number, Spell[]> = {
  // missing vowel
  4: [
    ['H_nd', 'u', ['a', 'e'], 'Hund', '🐶'], ['N_se', 'a', ['o', 'i'], 'Nase', '👃'], ['R_se', 'o', ['a', 'u'], 'Rose', '🌹'], ['H_t', 'u', ['a', 'o'], 'Hut', '🎩'],
    ['B_ll', 'a', ['e', 'u'], 'Ball', '⚽'], ['F_sch', 'i', ['a', 'e'], 'Fisch', '🐟'], ['T_ger', 'i', ['a', 'o'], 'Tiger', '🐯'], ['L_mpe', 'a', ['u', 'i'], 'Lampe', '💡'],
    ['K_tze', 'a', ['o', 'e'], 'Katze', '🐱'], ['B_s', 'u', ['a', 'i'], 'Bus', '🚌'], ['W_lke', 'o', ['a', 'e'], 'Wolke', '☁️'], ['S_nne', 'o', ['a', 'u'], 'Sonne', '☀️'],
    ['Br_t', 'o', ['a', 'u'], 'Brot', '🍞'], ['Z_bra', 'e', ['a', 'o'], 'Zebra', '🦓'], ['_gel', 'I', ['E', 'A'], 'Igel', '🦔'], ['B_rne', 'i', ['e', 'a'], 'Birne', '🍐'],
    ['Bl_me', 'u', ['o', 'a'], 'Blume', '🌸'], ['T_sse', 'a', ['e', 'o'], 'Tasse', '☕'],
  ],
  // first sound made of several letters
  5: [
    ['_uh', 'Sch', ['S', 'St'], 'Schuh', '👟'], ['_ern', 'St', ['Scht', 'Sp'], 'Stern', '⭐'], ['_iegel', 'Sp', ['Schp', 'St'], 'Spiegel', '🪞'], ['_lange', 'Sch', ['S', 'Sp'], 'Schlange', '🐍'],
    ['_s', 'Ei', ['Eu', 'Au'], 'Eis', '🍦'], ['_le', 'Eu', ['Ei', 'Au'], 'Eule', '🦉'], ['_to', 'Au', ['Ei', 'Eu'], 'Auto', '🚗'], ['_iff', 'Sch', ['S', 'St'], 'Schiff', '🚢'],
    ['_inne', 'Sp', ['Schp', 'Sch'], 'Spinne', '🕷️'], ['_uhl', 'St', ['Scht', 'Sp'], 'Stuhl', '🪑'], ['_ift', 'St', ['Scht', 'Sch'], 'Stift', '✏️'], ['_ein', 'St', ['Scht', 'Sch'], 'Stein', '🪨'],
    ['_anne', 'Pf', ['F', 'B'], 'Pfanne', '🍳'], ['_erd', 'Pf', ['F', 'V'], 'Pferd', '🐴'], ['_ere', 'Sch', ['S', 'Sp'], 'Schere', '✂️'], ['_ge', 'Au', ['Eu', 'Ei'], 'Auge', '👁️'],
  ],
  // whole words
  6: [
    ['', 'Katze', ['Kaze', 'Kazze'], 'Katze', '🐱'], ['', 'Blume', ['Blumme', 'Plume'], 'Blume', '🌸'], ['', 'Fisch', ['Fich', 'Visch'], 'Fisch', '🐟'], ['', 'Tomate', ['Tomatte', 'Tumate'], 'Tomate', '🍅'],
    ['', 'Maus', ['Mauss', 'Maos'], 'Maus', '🐭'], ['', 'Baum', ['Baom', 'Baumm'], 'Baum', '🌳'], ['', 'Sonne', ['Sone', 'Zonne'], 'Sonne', '☀️'], ['', 'Hase', ['Hasse', 'Haase'], 'Hase', '🐰'],
    ['', 'Banane', ['Bananne', 'Panane'], 'Banane', '🍌'], ['', 'Schule', ['Schuhle', 'Shule'], 'Schule', '🏫'], ['', 'Vogel', ['Fogel', 'Vohgel'], 'Vogel', '🐦'], ['', 'Regen', ['Regn', 'Rehgen'], 'Regen', '🌧️'],
    ['', 'Apfel', ['Abfel', 'Apfl'], 'Apfel', '🍎'], ['', 'Mond', ['Mont', 'Monnd'], 'Mond', '🌙'], ['', 'Hund', ['Hunt', 'Hunnd'], 'Hund', '🐶'], ['', 'Stern', ['Schtern', 'Stärn'], 'Stern', '⭐'],
  ],
  // ei / ie
  7: [
    ['B_ne', 'ie', ['ei', 'i'], 'Biene', '🐝'], ['Z_ge', 'ie', ['ei', 'i'], 'Ziege', '🐐'], ['S_fe', 'ei', ['ie', 'ai'], 'Seife', '🧼'], ['B_n', 'ei', ['ie', 'ai'], 'Bein', '🦵'],
    ['L_be', 'ie', ['ei', 'i'], 'Liebe', '❤️'], ['Br_f', 'ie', ['ei', 'i'], 'Brief', '✉️'], ['T_r', 'ie', ['ei', 'i'], 'Tier', '🐾'], ['St_n', 'ei', ['ie', 'ai'], 'Stein', '🪨'],
    ['R_s', 'ei', ['ie', 'ai'], 'Reis', '🍚'], ['Sp_gel', 'ie', ['ei', 'i'], 'Spiegel', '🪞'], ['F_ber', 'ie', ['ei', 'i'], 'Fieber', '🤒'], ['Schw_n', 'ei', ['ie', 'ai'], 'Schwein', '🐷'],
    ['Kl_d', 'ei', ['ie', 'ai'], 'Kleid', '👗'], ['v_r', 'ie', ['ei', 'i'], 'vier', '4️⃣'], ['dr_', 'ei', ['ie', 'ai'], 'drei', '3️⃣'], ['Zw_bel', 'ie', ['ei', 'i'], 'Zwiebel', '🧅'],
  ],
  // double consonants
  8: [
    ['So_e', 'nn', ['n'], 'Sonne', '☀️'], ['Ta_e', 'ss', ['s'], 'Tasse', '☕'], ['Be_', 'tt', ['t'], 'Bett', '🛏️'], ['Ba_', 'll', ['l'], 'Ball', '⚽'],
    ['Schi_', 'ff', ['f'], 'Schiff', '🚢'], ['Ho_e', 's', ['ss'], 'Hose', '👖'], ['Na_e', 's', ['ss'], 'Nase', '👃'], ['Wa_er', 'ss', ['s'], 'Wasser', '💧'],
    ['Mu_er', 'tt', ['t'], 'Mutter', '👩'], ['Schlü_el', 'ss', ['s'], 'Schlüssel', '🔑'], ['Ro_e', 's', ['ss'], 'Rose', '🌹'], ['Bri_e', 'll', ['l'], 'Brille', '👓'],
    ['Te_er', 'll', ['l'], 'Teller', '🍽️'], ['To_ate', 'm', ['mm'], 'Tomate', '🍅'], ['Bana_e', 'n', ['nn'], 'Banane', '🍌'], ['Pu_e', 'pp', ['p'], 'Puppe', '🪆'],
    ['So_er', 'mm', ['m'], 'Sommer', '🏖️'], ['Ha_e', 's', ['ss'], 'Hase', '🐰'],
  ],
  // the last sound: make the word longer
  9: [
    ['Hun_', 'd', ['t'], 'Hund', '🐶', longer('Hund', 'Hunde', 'D')], ['Ber_', 'g', ['k'], 'Berg', '⛰️', longer('Berg', 'Berge', 'G')], ['Kor_', 'b', ['p'], 'Korb', '🧺', longer('Korb', 'Körbe', 'B')],
    ['Han_', 'd', ['t'], 'Hand', '✋', longer('Hand', 'Hände', 'D')], ['Zu_', 'g', ['k'], 'Zug', '🚂', longer('Zug', 'Züge', 'G')], ['Wal_', 'd', ['t'], 'Wald', '🌲', longer('Wald', 'Wälder', 'D')],
    ['Ta_', 'g', ['k'], 'Tag', '🌞', longer('Tag', 'Tage', 'G')], ['Die_', 'b', ['p'], 'Dieb', '🦹', longer('Dieb', 'Diebe', 'B')], ['Pfer_', 'd', ['t'], 'Pferd', '🐴', longer('Pferd', 'Pferde', 'D')],
    ['Bil_', 'd', ['t'], 'Bild', '🖼️', longer('Bild', 'Bilder', 'D')], ['Kin_', 'd', ['t'], 'Kind', '🧒', longer('Kind', 'Kinder', 'D')], ['Bro_', 't', ['d'], 'Brot', '🍞', longer('Brot', 'Brote', 'T')],
    ['Hu_', 't', ['d'], 'Hut', '🎩', longer('Hut', 'Hüte', 'T')], ['Wel_', 't', ['d'], 'Welt', '🌍', longer('Welt', 'Welten', 'T')], ['Geschen_', 'k', ['g'], 'Geschenk', '🎁', longer('Geschenk', 'Geschenke', 'K')],
    ['Bur_', 'g', ['k'], 'Burg', '🏰', longer('Burg', 'Burgen', 'G')], ['Mon_', 'd', ['t'], 'Mond', '🌙', longer('Mond', 'Monde', 'D')],
  ],
  // ck / k and tz / z
  10: [
    ['Ja_e', 'ck', ['k', 'kk'], 'Jacke', '🧥'], ['Ka_e', 'tz', ['z', 'zz'], 'Katze', '🐱'], ['Schne_e', 'ck', ['k', 'kk'], 'Schnecke', '🐌'], ['Her_', 'z', ['tz', 'ts'], 'Herz', '❤️'],
    ['Wol_e', 'k', ['ck', 'kk'], 'Wolke', '☁️'], ['Bli_', 'tz', ['z', 'ts'], 'Blitz', '⚡'], ['Zu_er', 'ck', ['k', 'kk'], 'Zucker', '🍬'], ['Mü_e', 'tz', ['z', 'zz'], 'Mütze', '🧢'],
    ['Pil_', 'z', ['tz', 'ts'], 'Pilz', '🍄'], ['Ban_', 'k', ['ck', 'g'], 'Bank', '🏦'], ['De_e', 'ck', ['k', 'kk'], 'Decke', '🛏️'], ['Hol_', 'z', ['tz', 'ts'], 'Holz', '🪵'],
    ['Gur_e', 'k', ['ck', 'kk'], 'Gurke', '🥒'], ['Stü_', 'ck', ['k', 'kk'], 'Stück', '🍰'], ['Schmu_', 'ck', ['k', 'kk'], 'Schmuck', '💍'], ['Wei_en', 'z', ['tz', 'ts'], 'Weizen', '🌾'],
  ],
  // s / ss / ß
  11: [
    ['Stra_e', 'ß', ['ss', 's'], 'Straße', '🛣️'], ['Fu_', 'ß', ['ss', 's'], 'Fuß', '🦶'], ['Ta_e', 'ss', ['ß', 's'], 'Tasse', '☕'], ['Flu_', 'ss', ['ß', 's'], 'Fluss', '🏞️'],
    ['gro_', 'ß', ['ss', 's'], 'groß', '🐘'], ['hei_', 'ß', ['ss', 's'], 'heiß', '🔥'], ['Nu_', 'ss', ['ß', 's'], 'Nuss', '🥜'], ['Wa_er', 'ss', ['ß', 's'], 'Wasser', '💧'],
    ['Gra_', 's', ['ß', 'ss'], 'Gras', '🌿'], ['Gla_', 's', ['ß', 'ss'], 'Glas', '🥛'], ['Hau_', 's', ['ß', 'ss'], 'Haus', '🏠'], ['sü_', 'ß', ['ss', 's'], 'süß', '🍭'],
    ['Schlo_', 'ss', ['ß', 's'], 'Schloss', '🏰'], ['Spa_', 'ß', ['ss', 's'], 'Spaß', '😄'], ['Ku_', 'ss', ['ß', 's'], 'Kuss', '💋'], ['Strau_', 'ß', ['ss', 's'], 'Strauß', '💐'],
  ],
  // ä/e, äu/eu, silent h, v/f
  12: [
    ['B_r', 'ä', ['e', 'eh'], 'Bär', '🐻'], ['H_ser', 'äu', ['eu', 'oi'], 'Häuser', '🏘️', 'Häuser kommt von Haus.'], ['L_te', 'eu', ['äu', 'oi'], 'Leute', '👥'], ['F_er', 'eu', ['äu', 'oi'], 'Feuer', '🔥'],
    ['B_me', 'äu', ['eu', 'oi'], 'Bäume', '🌳', 'Bäume kommt von Baum.'], ['K_se', 'ä', ['e', 'eh'], 'Käse', '🧀'], ['Z_n', 'ah', ['a', 'aa'], 'Zahn', '🦷'], ['St_l', 'uh', ['u', 'uu'], 'Stuhl', '🪑'],
    ['_ogel', 'V', ['F', 'W'], 'Vogel', '🐦'], ['_ater', 'V', ['F', 'W'], 'Vater', '👨'], ['_enster', 'F', ['V', 'Pf'], 'Fenster', '🪟'], ['_r', 'Uh', ['U', 'Uu'], 'Uhr', '⏰'],
    ['F_rrad', 'ah', ['a', 'aa'], 'Fahrrad', '🚲'], ['M_se', 'äu', ['eu', 'oi'], 'Mäuse', '🐭', 'Mäuse kommt von Maus.'], ['Fr_nd', 'eu', ['äu', 'oi'], 'Freund', '🤝'], ['H_nde', 'ä', ['e', 'eh'], 'Hände', '🙌', 'Hände kommt von Hand.'],
  ],
}

const MB = 'Davanti a p e b si scrive sempre emme.'

export const SPELLING_IT: Record<number, Spell[]> = {
  // missing vowel
  4: [
    ['c_ne', 'a', ['o', 'i'], 'cane', '🐶'], ['g_tto', 'a', ['e', 'o'], 'gatto', '🐱'], ['l_na', 'u', ['a', 'i'], 'luna', '🌙'], ['m_la', 'e', ['a', 'u'], 'mela', '🍎'],
    ['s_le', 'o', ['a', 'e'], 'sole', '☀️'], ['n_so', 'a', ['e', 'i'], 'naso', '👃'], ['r_sa', 'o', ['i', 'e'], 'rosa', '🌹'], ['p_ne', 'a', ['e', 'o'], 'pane', '🍞'],
    ['f_ore', 'i', ['u', 'a'], 'fiore', '🌸'], ['l_bro', 'i', ['a', 'e'], 'libro', '📖'], ['p_ra', 'e', ['u', 'i'], 'pera', '🍐'], ['n_ve', 'a', ['o', 'u'], 'nave', '🚢'],
    ['d_nte', 'e', ['a', 'o'], 'dente', '🦷'], ['t_po', 'o', ['i', 'a'], 'topo', '🐭'], ['b_nana', 'a', ['e', 'o'], 'banana', '🍌'], ['f_ngo', 'u', ['a', 'i'], 'fungo', '🍄'],
  ],
  // hard and soft c / g
  5: [
    ['_asa', 'c', ['ch', 'ci'], 'casa', '🏠'], ['_iave', 'ch', ['c', 'q'], 'chiave', '🔑'], ['_iesa', 'ch', ['c', 'q'], 'chiesa', '⛪'], ['_ane', 'c', ['ch', 'q'], 'cane', '🐶'],
    ['_iliegia', 'c', ['ch', 'g'], 'ciliegia', '🍒'], ['_iocciola', 'ch', ['c', 'q'], 'chiocciola', '🐌'], ['_elato', 'g', ['gh', 'c'], 'gelato', '🍦'], ['_iaccio', 'gh', ['g', 'ch'], 'ghiaccio', '🧊'],
    ['_iraffa', 'g', ['gh', 'c'], 'giraffa', '🦒'], ['fun_i', 'gh', ['g', 'ch'], 'funghi', '🍄'], ['_uore', 'c', ['ch', 'q'], 'cuore', '❤️'], ['_itarra', 'ch', ['c', 'q'], 'chitarra', '🎸'],
    ['_allo', 'g', ['gh', 'c'], 'gallo', '🐓'], ['_inema', 'c', ['ch', 'g'], 'cinema', '🎬'], ['a_o', 'g', ['gh', 'c'], 'ago', '🪡'], ['_iallo', 'g', ['gh', 'c'], 'giallo', '🟡'],
  ],
  // gn, gl, sc
  6: [
    ['ba_o', 'gn', ['ni', 'n'], 'bagno', '🛁'], ['ra_o', 'gn', ['ni', 'n'], 'ragno', '🕷️'], ['fami_ia', 'gl', ['l', 'll'], 'famiglia', '👪'], ['coni_io', 'gl', ['l', 'll'], 'coniglio', '🐰'],
    ['pe_e', 'sc', ['s', 'c'], 'pesce', '🐟'], ['_immia', 'sc', ['s', 'c'], 'scimmia', '🐵'], ['_iarpa', 'sc', ['s', 'c'], 'sciarpa', '🧣'], ['fo_ia', 'gl', ['l', 'll'], 'foglia', '🍃'],
    ['monta_a', 'gn', ['ni', 'n'], 'montagna', '⛰️'], ['ci_o', 'gn', ['ni', 'n'], 'cigno', '🦢'], ['_ivolo', 'sc', ['s', 'c'], 'scivolo', '🛝'], ['a_io', 'gl', ['l', 'll'], 'aglio', '🧄'],
    ['botti_ia', 'gl', ['l', 'll'], 'bottiglia', '🍾'], ['lasa_a', 'gn', ['ni', 'n'], 'lasagna', '🍝'], ['cu_ino', 'sc', ['s', 'c'], 'cuscino', '🛏️'], ['casta_a', 'gn', ['ni', 'n'], 'castagna', '🌰'],
  ],
  // doubles or not
  7: [
    ['pa_a', 'll', ['l'], 'palla', '⚽'], ['ga_o', 'tt', ['t'], 'gatto', '🐱'], ['me_a', 'l', ['ll'], 'mela', '🍎'], ['ca_ello', 'pp', ['p'], 'cappello', '🎩'],
    ['na_o', 's', ['ss'], 'naso', '👃'], ['pi_a', 'zz', ['z'], 'pizza', '🍕'], ['mu_a', 'cc', ['c'], 'mucca', '🐮'], ['lu_a', 'n', ['nn'], 'luna', '🌙'],
    ['no_a', 'nn', ['n'], 'nonna', '👵'], ['pe_a', 'nn', ['n'], 'penna', '🖊️'], ['ca_e', 'n', ['nn'], 'cane', '🐶'], ['so_e', 'l', ['ll'], 'sole', '☀️'],
    ['le_o', 'tt', ['t'], 'letto', '🛏️'], ['ste_a', 'll', ['l'], 'stella', '⭐'], ['ro_a', 's', ['ss'], 'rosa', '🌹'], ['gira_a', 'ff', ['f'], 'giraffa', '🦒'],
    ['ta_a', 'zz', ['z'], 'tazza', '☕'], ['to_o', 'p', ['pp'], 'topo', '🐭'],
  ],
  // qu, cu, cqu
  8: [
    ['a_a', 'cqu', ['qu', 'cu'], 'acqua', '💧'], ['_adro', 'qu', ['cu', 'cqu'], 'quadro', '🖼️'], ['_ore', 'cu', ['qu', 'cqu'], 'cuore', '❤️'], ['_oco', 'cu', ['qu', 'cqu'], 'cuoco', '🧑‍🍳'],
    ['s_ola', 'cu', ['qu', 'cqu'], 'scuola', '🏫'], ['a_ila', 'qu', ['cu', 'cqu'], 'aquila', '🦅'], ['_attro', 'qu', ['cu', 'cqu'], 'quattro', '4️⃣'], ['_aderno', 'qu', ['cu', 'cqu'], 'quaderno', '📓'],
    ['s_alo', 'qu', ['cu', 'cqu'], 'squalo', '🦈'], ['a_ario', 'cqu', ['qu', 'cu'], 'acquario', '🐠'], ['s_adra', 'qu', ['cu', 'cqu'], 'squadra', '⚽'], ['cin_e', 'qu', ['cu', 'cqu'], 'cinque', '5️⃣'],
    ['_scino', 'cu', ['qu', 'cqu'], 'cuscino', '🛏️'], ['li_ido', 'qu', ['cu', 'cqu'], 'liquido', '🧴'],
  ],
  // m or n
  9: [
    ['ca_po', 'm', ['n'], 'campo', '🌾', MB], ['ba_bino', 'm', ['n'], 'bambino', '👦', MB], ['te_po', 'm', ['n'], 'tempo', '⏳', MB], ['o_brello', 'm', ['n'], 'ombrello', '☂️', MB],
    ['la_po', 'm', ['n'], 'lampo', '⚡', MB], ['ca_to', 'n', ['m'], 'canto', '🎵'], ['po_te', 'n', ['m'], 'ponte', '🌉'], ['ga_ba', 'm', ['n'], 'gamba', '🦵', MB],
    ['co_chiglia', 'n', ['m'], 'conchiglia', '🐚'], ['ta_buro', 'm', ['n'], 'tamburo', '🥁', MB], ['di_osauro', 'n', ['m'], 'dinosauro', '🦖'], ['te_da', 'n', ['m'], 'tenda', '⛺'],
    ['la_pada', 'm', ['n'], 'lampada', '💡', MB], ['pri_cipe', 'n', ['m'], 'principe', '🤴'], ['i_verno', 'n', ['m'], 'inverno', '❄️'], ['ba_bola', 'm', ['n'], 'bambola', '🪆', MB],
  ],
  // h of the verb avere
  10: [
    ['Io _ fame.', 'ho', ['o', 'oh'], 'Io ho fame.', '😋'], ['Luca _ un cane.', 'ha', ['a', 'ah'], 'Luca ha un cane.', '🐶'], ['Tu _ un gelato.', 'hai', ['ai', 'ahi'], 'Tu hai un gelato.', '🍦'],
    ['I bambini _ sonno.', 'hanno', ['anno', 'ano'], 'I bambini hanno sonno.', '😴'], ['Vado _ scuola.', 'a', ['ha', 'ah'], 'Vado a scuola.', '🏫'], ['Vuoi pane _ pizza?', 'o', ['ho', 'oh'], 'Vuoi pane o pizza?', '🍕'],
    ['Un _ ha dodici mesi.', 'anno', ['hanno', 'hano'], 'Un anno ha dodici mesi.', '📅'], ['Vado _ giardini.', 'ai', ['hai', 'ahi'], 'Vado ai giardini.', '🌳'], ['La gatta _ due gattini.', 'ha', ['a', 'ah'], 'La gatta ha due gattini.', '🐱'],
    ['Io _ otto anni.', 'ho', ['o', 'oh'], 'Io ho otto anni.', '🎂'], ['Le mie sorelle _ i capelli lunghi.', 'hanno', ['anno', 'hano'], 'Le mie sorelle hanno i capelli lunghi.', '👧'], ['Gioco _ casa.', 'a', ['ha', 'ah'], 'Gioco a casa.', '🏠'],
    ['Ti piace il mare _ la montagna?', 'o', ['ho', 'oh'], 'Ti piace il mare o la montagna?', '🏖️'], ['Tu _ una bici rossa.', 'hai', ['ai', 'ahi'], 'Tu hai una bici rossa.', '🚲'],
  ],
  // accents and apostrophes
  11: [
    ['Il cane _ nero.', 'è', ['e', "e'"], 'Il cane è nero.', '🐶'], ['Pane _ marmellata.', 'e', ['è', "e'"], 'Pane e marmellata.', '🍞'], ['_ un gatto sul tetto.', "C'è", ['Ce', 'Cè'], "C'è un gatto sul tetto.", '🐱'],
    ['_ape vola.', "L'", ['La', 'Lo'], "L'ape vola.", '🐝'], ['Ho visto _ orso.', 'un', ["un'", 'uno'], 'Ho visto un orso.', '🐻'], ['Ho mangiato _ arancia.', "un'", ['un', 'uno'], "Ho mangiato un'arancia.", '🍊'],
    ['Berlino è una _.', 'città', ['citta', 'cità'], 'Berlino è una città.', '🏙️'], ['Il papà beve il _.', 'caffè', ['caffe', 'cafè'], 'Il papà beve il caffè.', '☕'], ['Domani _ al mare.', 'andrò', ['andro', "andro'"], 'Domani andrò al mare.', '🏖️'],
    ['_ piangi?', 'Perché', ['Perche', 'Per che'], 'Perché piangi?', '😢'], ['Oggi è _.', 'lunedì', ['lunedi', 'lunedí'], 'Oggi è lunedì.', '📅'], ['Il mio _ cucina bene.', 'papà', ['papa', 'pappà'], 'Il mio papà cucina bene.', '👨‍🍳'],
    ['_acqua è fredda.', "L'", ['La', 'Lo'], "L'acqua è fredda.", '💧'], ['Non _ più pane.', "c'è", ['ce', 'cè'], "Non c'è più pane.", '🍞'],
  ],
  // tricky words
  12: [
    ['sta_ione', 'z', ['zz', 's'], 'stazione', '🚉'], ['cola_ione', 'z', ['zz', 's'], 'colazione', '🥣'], ['pia_a', 'zz', ['z', 'ss'], 'piazza', '⛲'], ['ra_o', 'zz', ['z', 'ss'], 'razzo', '🚀'],
    ['scien_a', 'z', ['zz', 's'], 'scienza', '🔬'], ['_lo', 'cie', ['ce', 'che'], 'cielo', '🌤️'], ['scoia_olo', 'tt', ['t', 'dt'], 'scoiattolo', '🐿️'], ['co_odrillo', 'cc', ['c', 'ch'], 'coccodrillo', '🐊'],
    ['bicicle_a', 'tt', ['t', 'dt'], 'bicicletta', '🚲'], ['cio_olato', 'cc', ['c', 'ch'], 'cioccolato', '🍫'], ['forma_io', 'gg', ['g', 'gh'], 'formaggio', '🧀'], ['orolo_io', 'g', ['gg', 'gh'], 'orologio', '⏰'],
    ['vali_ia', 'g', ['gg', 'gh'], 'valigia', '🧳'], ['via_io', 'gg', ['g', 'gh'], 'viaggio', '✈️'], ['fagio_i', 'l', ['ll', 'gl'], 'fagioli', '🫘'], ['ma_ina', 'cch', ['ch', 'cc'], 'macchina', '🚗'],
  ],
}
