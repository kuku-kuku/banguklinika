import SEO from '../../components/SEO'
import HomeView, { type HomeContent } from '../../components/views/HomeView'
import { CLINIC } from '../../data/clinic'
import { BLOG_CARDS_LV, formatDateLv } from '../../data/blogLvMeta'
import { homeLv, SITE_URL } from '../../i18n/lv'

const HREFLANG_ALTERNATES = [
  { lang: 'lt',        url: `${SITE_URL}/` },
  { lang: 'lv',        url: `${SITE_URL}/lv` },
  { lang: 'x-default', url: `${SITE_URL}/` },
]

const CONTENT: HomeContent = {
  h1: ['Zobārstniecības', 'klīnika Klaipēdā'],
  tagline: homeLv.hero.title,
  subtitle: homeLv.hero.subtitle,
  ctaPhone: homeLv.hero.ctaPhone,
  ctaOnline: homeLv.hero.ctaOnline,
  bullets: homeLv.hero.bullets,
  contactTo: '/lv/kontakti#registracija',
  heroAlt: 'Bangų klīnika',
  team: {
    title: 'Iepazīstieties ar mūsu ārstiem',
    lead: 'Pieredzējusi un draudzīga komanda, kas rūpējas par katra pacienta komfortu un veselību.',
    prev: 'Iepriekšējais',
    next: 'Nākamais',
    members: [
      { name: 'Agnė Jurkutė', role: 'Zobārste protēziste', img: '/team/Agnė_light LT.jpg' },
  { name: 'Donatas Bitinas',   role: 'Implantologs, zobārsts',                                img: '/team/Donatas_light LV.jpg' },
  { name: 'Donatas Kubilius',  role: 'Sejas un žokļu ķirurgs',                                img: '/team/Donatas_Kubliuslight LV.jpg' },
  { name: 'Odeta Venckutė',    role: 'Zobārste',                                              img: '/team/Odeta-light LV.jpg' },
  { name: 'Rūta Garšvienė',   role: 'Mutes higiēniste, kapu izlīdzināšanas koordinatore',   img: '/team/Rūta_light LV.jpg' },
    ],
  },
  services: {
    title: 'Populārākie pakalpojumi',
    more: 'Uzzināt vairāk',
    all: 'Visi pakalpojumi',
    to: '/lv/pakalpojumi',
    items: [
  { id: 'zobu-implantacija',  title: 'Zobu implantācija',           desc: 'Droša un ilgstoša zaudēto zobu atjaunošana ar pasaulē atzītām Straumann® un Neodent® sistēmām.', image: '/implantacija.webp', to: '/lv/pakalpojumi/zobu-implantacija' },
  { id: 'zobu-protezesana',   title: 'Digitālā protezēšana (CEREC)', desc: 'Kroņi un uzlikas vienas vizītes laikā ar jaunāko CEREC tehnoloģiju.',                            image: '/protezavimas.webp', to: '/lv/pakalpojumi/zobu-protezesana' },
  { id: 'zobu-balinesana',    title: 'Zobu balināšana',              desc: 'Droša un efektīva balināšana ar BEYOND® sistēmu kabinetā vai individuālām kapām mājās.',           image: '/balinimas.webp', to: '/lv/pakalpojumi/zobu-balinesana' },
  { id: 'mutes-higiena',      title: 'Profesionāla mutes higiēna',  desc: 'Aplikumu un akmeņu noņemšana profesionālai mutes dobuma veselības uzturēšanai.',                     image: '/higiena.webp', to: '/lv/pakalpojumi/mutes-higiena' },
  { id: 'estetiska-plombana', title: 'Estētiskā plombēšana',        desc: 'Zobu formas un krāsas korekcija, atjaunojot dabīgu un estētisku izskatu.',                           image: '/plombavimas.webp', to: '/lv/pakalpojumi/estetiska-plombana' },
  { id: 'bernu-odontologija', title: 'Bērnu zobārstniecība',        desc: 'Maiga un uzmanīga aprūpe mazajiem pacientiem draudzīgā un patīkamā vidē.',                           image: '/hero4.webp', to: '/lv/pakalpojumi/bernu-odontologija' },
    ],
  },
  reviewsTitle: 'Ko saka mūsu pacienti',
  why: { title: ['Kāpēc izvēlēties', 'Bangų klīniku?'], items: homeLv.whyChoose.items },
  consult: {
    kicker: 'Pirmā vizīte',
    title: homeLv.freeConsult.title,
    text: homeLv.freeConsult.text,
    cta: homeLv.freeConsult.cta,
  },
  blog: {
    kicker: 'No mūsu bloga',
    title: 'Noderīga informācija',
    all: 'Skatīt visus',
    allPosts: 'Skatīt visus rakstus',
    more: 'Lasīt vairāk',
    to: '/lv/raksti',
    posts: BLOG_CARDS_LV,
    formatDate: formatDateLv,
  },
  faq: {
    title: 'Biežāk uzdotie jautājumi',
    lead: 'Atbildam uz jums interesējošiem jautājumiem par ārstniecību, drošību un procedūru norisi.',
  },
}

export default function HomeLv() {
  return (
    <>
      <SEO
        lang="lv"
        isHome
        title={homeLv.seo.title}
        description={homeLv.seo.description}
        keywords={homeLv.seo.keywords}
        canonical={`${SITE_URL}/lv`}
        alternates={HREFLANG_ALTERNATES}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Dentist',
          name: 'Bangų klīnika',
          description: homeLv.seo.description,
          url: `${SITE_URL}/lv`,
          telephone: CLINIC.phone,
          email: CLINIC.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: CLINIC.address,
            addressLocality: 'Klaipēda',
            postalCode: '92114',
            addressCountry: 'LT',
          },
          image: `${SITE_URL}/hero.webp`,
          logo: `${SITE_URL}/logo.png`,
          medicalSpecialty: 'Dentistry',
        }}
      />
      <HomeView c={CONTENT} />
    </>
  )
}
