import type { ServiceGroup } from './serviceCatalog'

/** Latviškas serviceCatalog.ts atitikmuo – ta pati struktūra ir nuotraukos. */
const svc = (id: string, title: string, summary: string) => ({ id, title, summary, to: `/lv/pakalpojumi/${id}` })

export const SERVICE_GROUPS_LV: ServiceGroup[] = [
  {
    id: 'implanti',
    title: 'Zobu implanti',
    blurb: 'Zaudēto zobu atjaunošana – no viena zoba līdz visam žoklim.',
    image: '/implantacija.webp',
    services: [
      svc('zobu-implantacija', 'Zobu implantācija', 'Zaudētā zoba saknes atjaunošana ar titāna implantu un 3D plānošanu.'),
      svc('tulitejas-implantacija', 'Tūlītējā implantācija', 'Implants tiek ievietots tajā pašā vizītē, kad tiek izrauts zobs.'),
      svc('straumann-implanti', 'STRAUMANN zobu implanti', 'Šveices sistēma ar ražotāja ilgtermiņa garantiju.'),
      svc('visi-zobi-uz-4-implantiem', 'Visi zobi uz 4 implantiem (All-on-4)', 'Viss žoklis tiek atjaunots, balstoties uz četriem implantiem.'),
    ],
  },
  {
    id: 'protezesana',
    title: 'Zobu protezēšana',
    blurb: 'Bojātu vai zaudētu zobu formas, funkcijas un estētikas atjaunošana.',
    image: '/protezavimas.webp',
    services: [
      svc('zobu-protezesana', 'Zobu protezēšana', 'Bojātu vai zaudētu zobu atjaunošana ar kroņiem un protēzēm.'),
      svc('zobu-kroniti', 'Zobu kronīši', 'Stipri bojāta zoba aizsardzība un formas atjaunošana.'),
      svc('cirkonija-keramikas-kronitis', 'Cirkonija keramikas kronītis', 'Izturīgs un dabiska izskata kronis bez metāla karkasa.'),
      svc('zobu-tilti', 'Zobu tilti', 'Vairāku blakus zobu atjaunošana, balstoties uz kaimiņu zobiem.'),
      svc('mikroprotezesana', 'Zobu mikroprotezēšana', 'Inlejas un uzlikas, kad ar plombu vairs nepietiek.'),
      svc('zobu-uzlikas', 'Zobu uzlikas', 'Priekšzobu formas un krāsas korekcija ar plānām laminātēm.'),
      svc('iznemamas-protezes', 'Izņemamās protēzes', 'Zaudējot daudzus zobus – vieglas, individuāli pielāgotas protēzes.'),
      svc('protezesanas-kompensacija', 'Protezēšanas kompensācija', 'Palīdzam sakārtot valsts kompensētās protezēšanas dokumentus.'),
    ],
  },
  {
    id: 'arstnieciba',
    title: 'Zobu ārstēšana',
    blurb: 'Kariesa, sakņu kanālu un zoba audu ārstēšana, saglabājot savu zobu.',
    image: '/plombavimas.webp',
    services: [
      svc('zobu-arstnieciba', 'Zobu ārstniecība', 'Kariesa un citu zoba bojājumu ārstēšana.'),
      svc('terapeitiska-arstesana', 'Terapeitiskā zobu ārstēšana', 'Ārstēšana, saglabājot pēc iespējas vairāk veselo zoba audu.'),
      svc('arstesana-icon-sistema', 'Ārstēšana ar „ICON" sistēmu', 'Agrīna kariesa apturēšana pavisam bez urbšanas.'),
      svc('endodontija', 'Endodontija', 'Zoba sakņu kanālu tīrīšana un aizpildīšana, lai zobu saglabātu.'),
      svc('zobu-plombana', 'Zobu plombēšana', 'Bojāta zoba atjaunošana ar ilgnoturīgu plombu.'),
      svc('bruksisma-kapa', 'Bruksisma kapa', 'Individuāla kapa, kas sargā zobus no griešanas naktī.'),
    ],
  },
  {
    id: 'higiena',
    title: 'Mutes higiēna un profilakse',
    blurb: 'Regulāra kopšana, kas vislētāk novērš turpmākās problēmas.',
    image: '/higiena.webp',
    services: [
      svc('mutes-higiena', 'Mutes higiēna', 'Profesionāla aplikuma un zobakmens noņemšana.'),
      svc('zobu-fluoresana', 'Zobu fluorēšana', 'Emaljas stiprināšana un zobu jutīguma mazināšana.'),
      svc('smaganu-iekaisums-gingivits', 'Smaganu iekaisums (gingivīts)', 'Asiņojošu un iekaisušu smaganu ārstēšana.'),
    ],
  },
  {
    id: 'estetika',
    title: 'Estētiskā zobārstniecība',
    blurb: 'Zobu krāsa, forma un rinda – redzams smaida rezultāts.',
    image: '/balinimas.webp',
    services: [
      svc('zobu-balinesana', 'Zobu balināšana', 'Dabiskās zobu krāsas balināšana klīnikā.'),
      svc('zobu-balinesanas-kapas', 'Zobu balināšanas kapas', 'Individuālas kapas balināšanai mājās savā tempā.'),
      svc('zobu-balinesana-ar-lampu', 'Zobu balināšana ar lampu', 'Ātra, ar gaismu aktivizēta balināšana vienā vizītē.'),
      svc('estetiska-plombana', 'Estētiskā plombēšana', 'Neredzamas plombas, kas atjauno dabisko zoba formu.'),
      svc('zobu-izlinesana', 'Zobu izlīdzināšana', 'Zobu rindas iztaisnošana ar caurspīdīgām kapām.'),
    ],
  },
  {
    id: 'kirurgija',
    title: 'Mutes ķirurģija',
    blurb: 'Ķirurģiskas procedūras mutē vietējā anestēzijā.',
    image: '/blog/kaulo-priauginimas.jpg',
    services: [
      svc('mutes-hirurgija', 'Mutes ķirurģija', 'Ķirurģiskas procedūras mutē pie pieredzējuša ķirurga.'),
      svc('sinusa-pacelsana', 'Sinusa pacelšana', 'Kaula sagatavošana implantam augšžoklī.'),
      svc('zoklakaula-augmentacija', 'Žokļa kaula augmentācija', 'Kaula apjoma atjaunošana, ja tā implantam nepietiek.'),
      svc('abscesa-atversana', 'Abscesa atvēršana', 'Steidzama abscesa atvēršana un iekaisuma mazināšana.'),
      svc('zobu-ekstrakcija', 'Zobu ekstrakcija', 'Neārstējama zoba izraušana anestēzijā.'),
      svc('gudribas-zobu-izvilksana', 'Gudrības zobu izvilkšana', 'Nepareizi šķīlušos gudrības zobu izraušana.'),
    ],
  },
  {
    id: 'berniem',
    title: 'Bērnu zobārstniecība',
    blurb: 'Pirmās vizītes bez bailēm un aprūpe, kamēr zobi vēl mainās.',
    image: '/blog/vaikui-skauda-danti.jpg',
    services: [
      svc('bernu-odontologija', 'Bērnu zobārstniecība', 'Draudzīga ārstēšana, pielāgota mazajiem pacientiem.'),
      svc('bernu-profilaktiska-parbaude', 'Bērnu profilaktiskā pārbaude', 'Regulāra pārbaude, lai kariesu pamanītu laikus.'),
      svc('bernu-mutes-higiena', 'Bērnu mutes higiēna', 'Saudzīga profesionāla higiēna un zobu tīrīšanas prasmju apguve.'),
    ],
  },
  {
    id: 'neatliekama-palidziba',
    title: 'Steidzama palīdzība un diagnostika',
    blurb: 'Kad sāp tagad, un izmeklējumi, ar kuriem sākas ārstēšanas plāns.',
    image: '/blog/kiek-laiko-skauda-danti-po-kanalu-valymo.jpg',
    services: [
      svc('neatliekama-palidziba', 'Neatliekamā palīdzība', 'Akūtas zobu sāpes, pietūkums vai trauma – pieņemam steidzami.'),
      svc('rentgena-izmeklejumi', 'Rentgena izmeklējumi', 'Digitālie uzņēmumi un 3D attēls precīzam ārstēšanas plānam.'),
    ],
  },
]
