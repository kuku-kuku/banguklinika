/* ----------------------------------------------------------------------------
 * The services page catalogue.
 *
 * The page used to hold a flat array of 37 titles and nothing else, which is
 * why it was hard to scan. It is grouped: eight families, each with a photo that stands in for
 * the whole family. There is no per-service photography, and inventing 37 stock
 * images would say less than one honest photo per family does.
 *
 * `image` is the family's photo — every path here is covered by the responsive
 * pipeline (see scripts/responsive-images.mjs), so <Picture> finds a manifest
 * entry for all of them.
 * -------------------------------------------------------------------------- */

export type ServiceEntry = {
  id: string
  title: string
  to: string
}

export type ServiceGroup = {
  id: string
  title: string
  image: string
  services: ServiceEntry[]
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'implantai',
    title: 'Dantų implantai',
    image: '/implantacija.webp',
    services: [
      {
        id: 'dantu-implantacija',
        title: 'Dantų implantacija',
        to: '/paslaugos/dantu-implantacija',
      },
      {
        id: 'vienmomente-implantacija',
        title: 'Vienmomentė implantacija',
        to: '/paslaugos/vienmomente-implantacija',
      },
      {
        id: 'straumann-dantu-implantai',
        title: 'STRAUMANN dantų implantai',
        to: '/paslaugos/straumann-dantu-implantai',
      },
      {
        id: 'visi-dantys-ant-4-implantu',
        title: 'Visi dantys ant 4 implantų (All-on-4)',
        to: '/paslaugos/visi-dantys-ant-4-implantu',
      },
    ],
  },
  {
    id: 'protezavimas',
    title: 'Dantų protezavimas',
    image: '/protezavimas.webp',
    services: [
      {
        id: 'dantu-protezavimas',
        title: 'Dantų protezavimas',
        to: '/paslaugos/dantu-protezavimas',
      },
      {
        id: 'dantu-karunieles',
        title: 'Dantų karūnėlės (vainikėliai)',
        to: '/paslaugos/dantu-karunieles',
      },
      {
        id: 'cirkonio-keramikos-vainikelis',
        title: 'Cirkonio keramikos vainikėlis',
        to: '/paslaugos/cirkonio-keramikos-vainikelis',
      },
      {
        id: 'dantu-tiltai',
        title: 'Dantų tiltai',
        to: '/paslaugos/dantu-tiltai',
      },
      {
        id: 'dantu-mikroprotezavimas',
        title: 'Dantų mikroprotezavimas',
        to: '/paslaugos/dantu-mikroprotezavimas',
      },
      {
        id: 'dantu-uzklotai',
        title: 'Dantų užklotai',
        to: '/paslaugos/dantu-uzklotai',
      },
      {
        id: 'isimami-protezai',
        title: 'Išimami protezai',
        to: '/paslaugos/isimami-protezai',
      },
      {
        id: 'kompensacija-protezavimui',
        title: 'Kompensacija protezavimui',
        to: '/paslaugos/kompensacija-protezavimui',
      },
    ],
  },
  {
    id: 'gydymas',
    title: 'Dantų gydymas',
    image: '/plombavimas.webp',
    services: [
      {
        id: 'dantu-gydymas',
        title: 'Dantų gydymas',
        to: '/paslaugos/dantu-taisymas-gydymas',
      },
      {
        id: 'terapinis-dantu-gydymas',
        title: 'Terapinis dantų gydymas',
        to: '/paslaugos/terapinis-dantu-gydymas',
      },
      {
        id: 'gydymas-icon-sistema',
        title: 'Gydymas „ICON“ sistema',
        to: '/paslaugos/gydymas-icon-sistema',
      },
      {
        id: 'endodontinis-gydymas',
        title: 'Endodontinis gydymas',
        to: '/paslaugos/endodontinis-gydymas',
      },
      {
        id: 'dantu-plombavimas',
        title: 'Dantų plombavimas',
        to: '/paslaugos/dantu-plombavimas',
      },
      {
        id: 'bruksizmo-dantu-kapa',
        title: 'Bruksizmo dantų kapa',
        to: '/paslaugos/bruksizmo-dantu-kapa',
      },
    ],
  },
  {
    id: 'higiena',
    title: 'Burnos higiena ir profilaktika',
    image: '/higiena.webp',
    services: [
      {
        id: 'burnos-higiena',
        title: 'Burnos higiena',
        to: '/paslaugos/burnos-higiena',
      },
      {
        id: 'dantu-fluoravimas',
        title: 'Dantų fluoravimas',
        to: '/paslaugos/dantu-fluoravimas',
      },
      {
        id: 'dantenu-uzdegimas-gingivitas',
        title: 'Dantenų uždegimas (gingivitas)',
        to: '/paslaugos/dantenu-uzdegimas-gingivitas',
      },
    ],
  },
  {
    id: 'estetika',
    title: 'Estetinė odontologija',
    image: '/balinimas.webp',
    services: [
      {
        id: 'dantu-balinimas',
        title: 'Dantų balinimas',
        to: '/paslaugos/dantu-balinimas',
      },
      {
        id: 'dantu-balinimo-kapos',
        title: 'Dantų balinimo kapos',
        to: '/paslaugos/dantu-balinimo-kapos',
      },
      {
        id: 'dantu-balinimas-su-lempa',
        title: 'Dantų balinimas su lempa',
        to: '/paslaugos/dantu-balinimas-su-lempa',
      },
      {
        id: 'estetinis-plombavimas',
        title: 'Estetinis plombavimas',
        to: '/paslaugos/estetinis-plombavimas',
      },
      {
        id: 'dantu-tiesinimas',
        title: 'Dantų tiesinimas',
        to: '/paslaugos/dantu-tiesinimas',
      },
    ],
  },
  {
    id: 'chirurgija',
    title: 'Burnos chirurgija',
    image: '/blog/kaulo-priauginimas.jpg',
    services: [
      {
        id: 'burnos-chirurgija',
        title: 'Burnos chirurgija',
        to: '/paslaugos/burnos-chirurgija',
      },
      {
        id: 'sinuso-pakelimas',
        title: 'Sinuso pakėlimas',
        to: '/paslaugos/sinuso-pakelimas',
      },
      {
        id: 'zandikaulio-kaulo-priauginimas',
        title: 'Žandikaulio kaulo priauginimas',
        to: '/paslaugos/zandikaulio-kaulo-priauginimas',
      },
      {
        id: 'pulinio-atverimas',
        title: 'Pūlinio atvėrimas',
        to: '/paslaugos/pulinio-atverimas',
      },
      {
        id: 'dantu-traukimas',
        title: 'Dantų traukimas',
        to: '/paslaugos/dantu-traukimas',
      },
      {
        id: 'protiniu-dantu-salinimas',
        title: 'Protinių dantų šalinimas',
        to: '/paslaugos/protiniu-dantu-salinimas',
      },
    ],
  },
  {
    id: 'vaikams',
    title: 'Vaikų odontologija',
    image: '/blog/vaikui-skauda-danti.jpg',
    services: [
      {
        id: 'vaiku-odontologija',
        title: 'Vaikų odontologija',
        to: '/paslaugos/vaiku-odontologija',
      },
      {
        id: 'vaiku-profilaktinis-patikrinimas',
        title: 'Vaikų profilaktinis patikrinimas',
        to: '/paslaugos/vaiku-profilaktinis-patikrinimas',
      },
      {
        id: 'dantu-higiena-vaikams',
        title: 'Dantų higiena vaikams',
        to: '/paslaugos/dantu-higiena-vaikams',
      },
    ],
  },
  {
    id: 'skubi-pagalba',
    title: 'Skubi pagalba ir diagnostika',
    image: '/blog/kiek-laiko-skauda-danti-po-kanalu-valymo.jpg',
    services: [
      {
        id: 'skubi-pagalba',
        title: 'Skubi pagalba',
        to: '/paslaugos/skubi-pagalba',
      },
      {
        id: 'rentgenologiniai-tyrimai',
        title: 'Rentgenologiniai tyrimai',
        to: '/paslaugos/rentgenologiniai-tyrimai',
      },
    ],
  },
]

/** Flat list, for anything that needs every service without the grouping. */
export const ALL_SERVICES: ServiceEntry[] = SERVICE_GROUPS.flatMap((g) => g.services)
