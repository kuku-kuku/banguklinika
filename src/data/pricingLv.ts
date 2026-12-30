import { PRICING, type PriceGroup } from './pricing'

/* ========= LT -> LV žodynai ========= */
const LV_TITLES: Record<string, string> = {
  'Dantų gydymo kainoraštis': 'Zobu ārstniecības cenrādis',
  'Dantų gydymas (suaugusių)': 'Zobu ārstniecība (pieaugušajiem)',
  'Pieninių dantų gydymas': 'Piena zobu ārstniecība',
  'Endodontija': 'Endodontija',
  'Profesionali burnos higiena (apnašų/konkrementų pašalinimas)': 'Profesionāla mutes higiēna (apziļņu/konkrementu noņemšana)',
  'Dantų balinimas': 'Zobu balināšana',
  'Burnos chirurgijos kainoraštis': 'Mutes ķirurģijas cenrādis',
  'Dantų protezavimas (ant dantų)': 'Zobu protezēšana (uz dabīgajiem zobiem)',
  'Dantų protezavimas (ant implantų)': 'Zobu protezēšana (uz implantiem)',
  'Kita': 'Cits',
  'Pasiūlymai / paketai': 'Piedāvājumi / paketes',
  'Dantų gydymas (vaikų)': 'Zobu ārstniecība (bērniem)',
}

/** Paslaugų pavadinimai (items) */
const LV_ITEMS: Record<string, string> = {
  // Kainoraštis / konsultacijos
  'Konsultacija iki 30 min': 'Konsultācija līdz 30 min',
  'Konsultacija iki 15 min': 'Konsultācija līdz 15 min',
  'Konsultacija': 'Konsultācija',
  'Gydymo plano sudarymas': 'Ārstniecības plāna sastādīšana',
  'Nuskausminimas': 'Anestēzija',

  // Suaugusių dantų gydymas
  'Stiklo jonomerinė plomba (maža)': 'Stikla jonomēra plomba (maza)',
  'Stiklo jonomerinė plomba (didelė)': 'Stikla jonomēra plomba (liela)',
  'Helio plomba (maža)': 'Gaismas plomba (maza)',
  'Helio plomba (vidutinė)': 'Gaismas plomba (vidēja)',
  'Helio plomba (didelė)': 'Gaismas plomba (liela)',
  'Priekinio danties helio plomba (maža)': 'Priekšzoba gaismas plomba (maza)',
  'Priekinio danties helio plomba (vidutinė)': 'Priekšzoba gaismas plomba (vidēja)',
  'Priekinio danties helio plomba (didelė)': 'Priekšzoba gaismas plomba (liela)',
  'Gydomasis pamušalas (kalcio hidroksido pagrindu)': 'Ārstnieciskais ieliktnis (kalcija hidroksīda bāzē)',
  'Stiklo jonomerinis pamušalas': 'Stikla jonomēra ieliktnis',
  'Laikina plomba (didelė)': 'Pagaidu plomba (liela)',
  'Laikina plomba (maža)': 'Pagaidu plomba (maza)',
  'Estetinis plombavimas (1 danties)': 'Estētiskā plombēšana (1 zobam)',
  'Plombos pataisa': 'Plombas labošana',
  'Biodentino uždėjimas (MTA)': 'Biodentine uzlikšana (MTA)',

  // Pieniniai dantys
  'Pieninių dantų gydymas': 'Piena zobu ārstniecība',
  'Apsilankymas 30 min., kai vaikas nesileidžia gydyti dantų': 'Apmeklējums 30 min., ja bērns nepiekrīt zobārstniecībai',
  'Stiklo jonomerinė plomba': 'Stikla jonomēra plomba',
  'Kompomerinė plomba': 'Kompomēra plomba',
  'Komplikuotas ėduonies gydymas (pulpitas, periodontitas)': 'Sarežģīta kariesa ārstniecība (pulpīts, periodontīts)',
  'Dantų vagelių hermetizavimas silantais (1 dantis)': 'Zobu vagu noslēgšana ar silantiem (1 zobs)',

  // Endodontija
  'Pirminė endodontinė pagalba (pulpito atveju)': 'Primārā endodontiskā palīdzība (pulpīta gadījumā)',
  'Vieno danties šaknies kanalo chemomechaninis paruošimas (pirminis gydymas)': 'Viena zoba saknes kanāla ķīmiski mehāniskā apstrāde (pirmreizēja ārstniecība)',
  'Kanalo medikamentinis gydymas': 'Kanāla medikamentoza ārstniecība',
  'Vieno danties šaknies kanalo užplombavimas': 'Viena zoba saknes kanāla plombēšana',
  'Koferdamas': 'Koferdams',

  // Higiena
  'Pilna profesionali burnos higiena (vienas vizitas)': 'Pilna profesionāla mutes higiēna (viens apmeklējums)',
  'Konkrementų pašalinimas (pirminis vizitas)': 'Konkrementu noņemšana (pirmais apmeklējums)',
  'Konkrementų pašalinimas + poliravimas AIR FLOW (antrinis vizitas)': 'Konkrementu noņemšana + pulēšana AIR FLOW (atkārtots apmeklējums)',
  'Poliravimas AIR FLOW aparatu': 'Pulēšana ar AIR FLOW aparātu',
  'Medikamentinis dantenų gydymas (1 dantis)': 'Medikamentoza smaganu ārstniecība (1 zobs)',
  'Fluoro lako aplikacija (1 dantis)': 'Fluora laka aplikācija (1 zobs)',

  // Balinimas
  'Ofisinis balinimas BEYOND aparatu (pirmą kartą)': 'Kabineta balināšana ar BEYOND aparātu (pirmo reizi)',
  'Ofisinis balinimas BEYOND aparatu (kartojant procedūrą)': 'Kabineta balināšana ar BEYOND aparātu (atkārtojot procedūru)',
  'Dantų balinimo kapos (2 kapos + balinimo gelis)': 'Zobu balināšanas kapes (2 kapes + balināšanas želeja)',
  'Balinimo gelis (1 švirkštas)': 'Balināšanas želeja (1 šļirce)',
  'Balinimo kapos (2 vnt)': 'Balināšanas kapes (2 gab.)',
  'Vidinis negyvo danties balinimas (1 dantis)': 'Iekšējā nedzīva zoba balināšana (1 zobs)',
  'Swarovski danties papuošalo įdėjimas': 'Swarovski zoba rotājuma uzlikšana',
  'Icon procedūra (1 dantis)': 'Icon procedūra (1 zobs)',

  // Chirurgija
  'Pieninio danties rovimas su aplikaciniu nuskausminimu': 'Piena zoba ekstrakcija ar aplikācijas anestēziju',
  'Pieninio danties rovimas su injekciniu nuskausminimu': 'Piena zoba ekstrakcija ar injekcijas anestēziju',
  'Nuolatinio danties rovimas': 'Pastāvīgā zoba ekstrakcija',
  'Nuolatinio danties šaknies rovimas': 'Pastāvīgā zoba saknes ekstrakcija',
  'Sudėtingas nuolatinio danties rovimas': 'Sarežģīta pastāvīgā zoba ekstrakcija',
  'Sudėtingas nuolatinio danties šaknies rovimas': 'Sarežģīta pastāvīgā zoba saknes ekstrakcija',
  'Trečiųjų krūminių dantų rovimas (Protinių dantų rovimas)': 'Trešo molāra ekstrakcija (Gudrības zoba ekstrakcija)',
  'Sudėtingas/komplikuotas trečiųjų krūminių dantų rovimas (Protinių dantų rovimas)': 'Sarežģīta/komplicēta trešo molāra ekstrakcija (Gudrības zoba ekstrakcija)',
  'Klinikinis danties vainiko prailginimas': 'Klīniskā zoba vainaga pagarināšana',
  'Alveolito gydymas (1 seansas)': 'Alveolīta ārstniecība (1 seanss)',
  'Incizija (pjūviai uždegimo metu)': 'Incīzija (griezieni iekaisuma laikā)',
  'Siūlų išėmimas': 'Šuvju izņemšana',
  'Chirurginis gidas implantacijai': 'Ķirurģiskais vadnis implantācijai',
  'Neodent implanto įsukimas ir priedai (1 vnt., chirurginė dalis)': 'Neodent implanta ievietošana un piederumi (1 gab., ķirurģiskā daļa)',
  'Straumann SLA implanto įsukimas ir priedai (1 vnt., chirurginė dalis)': 'Straumann SLA implanta ievietošana un piederumi (1 gab., ķirurģiskā daļa)',
  'Straumann SLA Active implanto įsukimas ir priedai (1 vnt., chirurginė dalis)': 'Straumann SLA Active implanta ievietošana un piederumi (1 gab., ķirurģiskā daļa)',
  'Neodent gijimo galvutė': 'Neodent dzīšanas galviņa',
  'Straumann gijimo galvutė': 'Straumann dzīšanas galviņa',
  'Sinuso dugno pakėlimo operacija uždaru būdu (per implanto ložę)': 'Sinusa pacelšanas operācija slēgtā veidā (caur implanta lozi)',
  'Sinuso dugno pakėlimo operacija atviru būdu (per sinuso langelį)': 'Sinusa pacelšanas operācija atvērtā veidā (caur sinusa logu)',
  'Kaulo augmentacija nuosavu arba kaulo pakaitalu': 'Kaula augmentācija ar pašu vai kaula aizstājēju',
  'Pastaba dėl kaulo priauginimo medžiagų': 'Piezīme par kaula audzēšanas materiāliem',

  // Protezavimas ant dantų
  'Laikinas plastmasinis vainikėlis (pagamintas kabinete)': 'Pagaidu plastmasas vainags (izgatavots kabinetā)',
  'Laikinas plastmasinis vainikėlis (pagamintas laboratorijoje)': 'Pagaidu plastmasas vainags (izgatavots laboratorijā)',
  'Metalo keramikos vainikėlis': 'Metālkeramikas vainags',
  'Keramikos vainikėlis cirkonio oksido pagrindu': 'Keramikas vainags uz cirkonija oksīda bāzes',
  'E-max presuotos bemetalės keramikos vainikėlis': 'E-max presētās bezmetāla keramikas vainags',
  'Vainiko kulties šlifavimas / paruošimas': 'Vainaga celma slīpēšana / sagatavošana',
  'Vainiko atstatymas ant stiklo pluošto kaiščio su helio plomba (priekinis dantis)': 'Vainaga atjaunošana uz stikla šķiedras tapītes ar gaismas plombu (priekšzobs)',
  'Vainiko atstatymas ant stiklo pluošto kaiščio su helio plomba (krūminis dantis)': 'Vainaga atjaunošana uz stikla šķiedras tapītes ar gaismas plombu (molārs)',
  'Pilnas vainiko atstatymas ant stiklo pluošto kaiščio su helio plomba': 'Pilna vainaga atjaunošana uz stikla šķiedras tapītes ar gaismas plombu',
  'Kosmetinė plokštelė (plastmasinė, kieta)': 'Kosmētiskā protēze (plastmasas, cietā)',
  'Kosmetinė plokštelė (termoplastinė, minkšta)': 'Kosmētiskā protēze (termoplastmasas, mīkstā)',
  'Išimama pilna dantų plokštelė (plastmasinė)': 'Izņemamā pilnā zobu protēze (plastmasas)',
  'Išimama pilna dantų plokštelė (minkšta)': 'Izņemamā pilnā zobu protēze (mīkstā)',
  'Kietos plokštelės pataisa': 'Cietās protēzes labošana',
  'Plokštelės perbazavimas': 'Protēzes pārbāzēšana',
  'Lanko atraminis protezas': 'Loka balstu protēze',
  'Diagnostiniai modeliai': 'Diagnostiskie modeļi',
  'Danties pavaškavimas (1 vnt.)': 'Zoba vaskošana (1 gab.)',
  'Atspaudo nuėmimas naudojant alginatą (1 žandikaulis)': 'Nospieduma ņemšana ar alginatu (1 žoklis)',
  'Atspaudo nuėmimas naudojant silikoną (1 žandikaulis)': 'Nospieduma ņemšana ar silikonu (1 žoklis)',
  'Sąkandžio registras': 'Sakoduma reģistrs',
  'Individualus šaukštas (1 vnt.)': 'Individuālā karote (1 gab.)',
  'KKĮ formavimas': 'KKĪ veidošana',
  'Metalinis KKĮ': 'Metāliskā KKĪ',
  'Sudėtinis KKĮ': 'Kompozītā KKĪ',
  'Senų vainikėlių nuėmimas': 'Veco vainagu noņemšana',
  'Laikino vainikėlio cementavimas (ne gydymo metu)': 'Pagaidu vainaga cementēšana (ne ārstniecības laikā)',
  'Nuolatinio vainikėlio cementavimas (ne gydymo metu)': 'Pastāvīgā vainaga cementēšana (ne ārstniecības laikā)',
  'Kompozitinis užklotas': 'Kompozīta inlejs',
  'Keramikos užklotas': 'Keramikas inlejs',
  'E-max laminatė': 'E-max laminēts vainags',
  'Sluoksniuota keramikos laminatė': 'Slāņainā keramikas laminēts vainags',
  'Minkšta kapa nuo bruksizmo': 'Mīkstā kapa pret bruksismu',
  'Kieta kapa nuo bruksizmo': 'Cietā kapa pret bruksismu',

  // Protezavimas ant implantų
  'Laikinas vainikėlis ant implanto': 'Pagaidu vainags uz implanta',
  'Atspaudai / skenavimas nuo implantų': 'Nospiedumi / skenēšana no implantiem',
  'Neodent standartinė atrama': 'Neodent standarta balsts',
  'Straumann standartinė atrama': 'Straumann standarta balsts',
  'Individuali atrama': 'Individuālais balsts',

  // Kita
  'Dentalinė nuotrauka': 'Dentālais rentgena uzņēmums',
  'Vienkartinės priemonės': 'Vienreizlietojamie materiāli',
  'Lūpų apsauga, optragate': 'Lūpu aizsardzība, optragate',
  'Pooperacinis rinkinys': 'Pēcoperācijas komplekts',
  'Darbų kainos, nenumatytos kainininke': 'Darbu cenas, kas nav norādītas cenrādī',
  'Detalesnė informacija': 'Sīkāka informācija',

  // Pasiūlymai
  'Vieno žandikaulio dantų atstatymas All-on-4 sistema': 'Viena žokļa zobu atjaunošana ar All-on-4 sistēmu',
  'Vienmomentė implantacija (Neodent)': 'Vienlaicīga implantācija (Neodent)',
  'Skubi pagalba, esant danties skausmui': 'Steidzama palīdzība zobu sāpju gadījumā',
  'Funkcinis dantų plombavimas pagal pavaškavimą, keliant sąkandį (1 dantis)': 'Funkcionālā zobu plombēšana pēc vaskošanas, paceļot sakodienu (1 zobs)',
  'Pirminė konsultacija, apžiūra, el. pažyma į mokyklą/darželį, iki 15min.': 'Pirmā konsultācija, apskate, e-izziņa skolai/bērnudārzam, līdz 15 min.',
  'El. pažyma į mokyklą/darželį gydymo metu': 'E-izziņa skolai/bērnudārzam ārstēšanas laikā',
  'Pirminė konsultacija, apžiūra (jei vaikas nesileidžia gydomas), iki 30min.': 'Pirmā konsultācija, apskate (ja bērns neļauj ārstēt), līdz 30 min.',
  'Pieninio danties plombavimas stiklo jonomerine plomba': 'Piena zoba plombēšana ar stikla jonomēra plombu',
  'Pieninio danties nervo uždegimo gydymas': 'Piena zoba nerva iekaisuma ārstēšana',
  'Pieninio danties šalinimas': 'Piena zoba izraušana',
  'Neišdygusio, protinio danties operacinis šalinimas': 'Neizšķīluša gudrības zoba ķirurģiska izņemšana',
  'Keramikos vainikėlis cirkonio oksido pagrindu (ant danties)': 'Keramikas vainags uz cirkonija oksīda bāzes (uz zoba)',
  'Keramikos vainikėlis cirkonio oksido pagrindu (ant implanto)': 'Keramikas vainags uz cirkonija oksīda bāzes (uz implanta)',
  'Panoraminė rentgeno nuotrauka': 'Panorāmas rentgena uzņēmums',
  'Dentalinė rentgeno nuotrauka': 'Dentālais rentgena uzņēmums',
  'Kompiuterinė tomografo nuotrauka (3D)': 'Datortomogrāfijas uzņēmums (3D)',
}

/** Pastabos (note) */
const LV_NOTES: Record<string, string> = {
  'Konsultacija, profilaktinis patikrinimas': 'Konsultācija, profilaktiskā apskate',
  'Išsamus, individualus gydymo planas su gydymo kainomis': 'Detalizēts, individuāls ārstniecības plāns ar ārstniecības cenām',
  'Infiltracinė nejautra': 'Infiltrācijas anestēzija',
  'Šviesoje kietėjantis kompozitas': 'Gaismas kompozīts',
  'Kalcio hidroksido pastos įvedimas arba eugenolio tvarstelis': 'Kalcija hidroksīda pastas ievadīšana vai eignoļa tampons',
  'Vienkartinės medžiagos ir nuskausminimas įskaičiuota': 'Vienreizlietojamie materiāli un anestēzija iekļauta',
  'Nuo': 'No',
  'Chirurginių operacijų ir implantacijos metu gali prireikti dirbtinio kaulo ir/ar membranos (kaulo priauginimas) – kaina priklauso nuo sunaudotų medžiagų kiekio. Chirurginių procedūrų kainos nurodytos su nuskausminimu.':
    'Ķirurģisku operāciju un implantācijas laikā var būt nepieciešams mākslīgais kauls un/vai membrāna (kaula audzēšana) – cena ir atkarīga no izmantoto materiālu daudzuma. Ķirurģisko procedūru cenas norādītas ar anestēziju.',
  'Su laikinos atramos kaina': 'Ar pagaidu balsta cenu',
  'Kiekvienam apsilankymui': 'Katram apmeklējumam',
  'Aptariamos su gydančiu gydytoju': 'Tiek apspriests ar ārstējošo ārstu',
  'Jums suteiks įstaigos darbuotojai': 'Sniedz iestādes darbinieki',
  'Į pasiūlymą įeina: 3D rentgeno nuotrauka; 4 Straumann grupės implantai; originalios protezavimo detalės; neišimamas (laikinas) protezas.':
    'Piedāvājumā iekļauts: 3D rentgena uzņēmums; 4 Straumann grupas implanti; oriģinālās protezēšanas detaļas; neizņemamā (pagaidu) protēze.',
  'Į pasiūlymą įeina: rovimas; kaulo priauginimas; implantas; individuali galvutė; atspaudai; atrama; cirkonio vainikėlis.':
    'Piedāvājumā iekļauts: ekstrakcija; kaula audzēšana; implants; individuālā galviņa; nospiedumi; balsts; cirkonija vainags.',
}

/** Kainos ateina iš LT kainoraščio, išverčiami tik tekstai – sumos negali išsiskirti. */
export const PRICING_LV: PriceGroup[] = PRICING.map((g) => ({
  title: LV_TITLES[g.title] ?? g.title,
  items: g.items.map((i) => ({
    ...i,
    name: LV_ITEMS[i.name] ?? i.name,
    note: i.note && (LV_NOTES[i.note] ?? i.note),
  })),
}))
