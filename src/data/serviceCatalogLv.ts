import type { ServiceGroup } from './serviceCatalog'

/** Latviškas serviceCatalog.ts atitikmuo – ta pati struktūra ir nuotraukos. */
const svc = (id: string, title: string) => ({ id, title, to: `/lv/pakalpojumi/${id}` })

export const SERVICE_GROUPS_LV: ServiceGroup[] = [
  {
    id: 'implanti',
    title: 'Zobu implanti',
    image: '/implantacija.webp',
    services: [
      svc('zobu-implantacija', 'Zobu implantācija'),
      svc('tulitejas-implantacija', 'Tūlītējā implantācija'),
      svc('straumann-implanti', 'STRAUMANN zobu implanti'),
      svc('visi-zobi-uz-4-implantiem', 'Visi zobi uz 4 implantiem (All-on-4)'),
    ],
  },
  {
    id: 'protezesana',
    title: 'Zobu protezēšana',
    image: '/protezavimas.webp',
    services: [
      svc('zobu-protezesana', 'Zobu protezēšana'),
      svc('zobu-kroniti', 'Zobu kronīši'),
      svc('cirkonija-keramikas-kronitis', 'Cirkonija keramikas kronītis'),
      svc('zobu-tilti', 'Zobu tilti'),
      svc('mikroprotezesana', 'Zobu mikroprotezēšana'),
      svc('zobu-uzlikas', 'Zobu uzlikas'),
      svc('iznemamas-protezes', 'Izņemamās protēzes'),
      svc('protezesanas-kompensacija', 'Protezēšanas kompensācija'),
    ],
  },
  {
    id: 'arstnieciba',
    title: 'Zobu ārstēšana',
    image: '/plombavimas.webp',
    services: [
      svc('zobu-arstnieciba', 'Zobu ārstniecība'),
      svc('terapeitiska-arstesana', 'Terapeitiskā zobu ārstēšana'),
      svc('arstesana-icon-sistema', 'Ārstēšana ar „ICON" sistēmu'),
      svc('endodontija', 'Endodontija'),
      svc('zobu-plombana', 'Zobu plombēšana'),
      svc('bruksisma-kapa', 'Bruksisma kapa'),
    ],
  },
  {
    id: 'higiena',
    title: 'Mutes higiēna un profilakse',
    image: '/higiena.webp',
    services: [
      svc('mutes-higiena', 'Mutes higiēna'),
      svc('zobu-fluoresana', 'Zobu fluorēšana'),
      svc('smaganu-iekaisums-gingivits', 'Smaganu iekaisums (gingivīts)'),
    ],
  },
  {
    id: 'estetika',
    title: 'Estētiskā zobārstniecība',
    image: '/balinimas.webp',
    services: [
      svc('zobu-balinesana', 'Zobu balināšana'),
      svc('zobu-balinesanas-kapas', 'Zobu balināšanas kapas'),
      svc('zobu-balinesana-ar-lampu', 'Zobu balināšana ar lampu'),
      svc('estetiska-plombana', 'Estētiskā plombēšana'),
      svc('zobu-izlinesana', 'Zobu izlīdzināšana'),
    ],
  },
  {
    id: 'kirurgija',
    title: 'Mutes ķirurģija',
    image: '/blog/kaulo-priauginimas.jpg',
    services: [
      svc('mutes-hirurgija', 'Mutes ķirurģija'),
      svc('sinusa-pacelsana', 'Sinusa pacelšana'),
      svc('zoklakaula-augmentacija', 'Žokļa kaula augmentācija'),
      svc('abscesa-atversana', 'Abscesa atvēršana'),
      svc('zobu-ekstrakcija', 'Zobu ekstrakcija'),
      svc('gudribas-zobu-izvilksana', 'Gudrības zobu izvilkšana'),
    ],
  },
  {
    id: 'berniem',
    title: 'Bērnu zobārstniecība',
    image: '/blog/vaikui-skauda-danti.jpg',
    services: [
      svc('bernu-odontologija', 'Bērnu zobārstniecība'),
      svc('bernu-profilaktiska-parbaude', 'Bērnu profilaktiskā pārbaude'),
      svc('bernu-mutes-higiena', 'Bērnu mutes higiēna'),
    ],
  },
  {
    id: 'neatliekama-palidziba',
    title: 'Steidzama palīdzība un diagnostika',
    image: '/blog/kiek-laiko-skauda-danti-po-kanalu-valymo.jpg',
    services: [
      svc('neatliekama-palidziba', 'Neatliekamā palīdzība'),
      svc('rentgena-izmeklejumi', 'Rentgena izmeklējumi'),
    ],
  },
]
