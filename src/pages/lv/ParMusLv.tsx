import SEO from '../../components/SEO'
import AboutView, { type AboutContent } from '../../components/views/AboutView'
import { CLINIC } from '../../data/clinic'
import { SITE_URL } from '../../i18n/lv'

const CONTENT: AboutContent = {
  h1: ['Zobārsti Klaipēdā:', 'Bangų klīnika'],
  lead: 'Ārsti, higiēnisti un tehniķi, kas strādā vienuviet – iepazīstieties ar komandu, kura rūpēsies par jūsu smaidu.',
  licenseLabel: 'Licences Nr.',
  team: [
    { name: "Agnė Jurkutė", role: "Zobārste protēziste", license: "OPL-05703", photoFile: "Agnė_light LT" },
    { name: "Odeta Venckutė", role: "Zobārste", license: "OPL-05163", photoFile: "Odeta-light LV" },
    { name: "Donatas Bitinas", role: "Implantācijas zobārsts", license: "OPL-05611", photoFile: "Donatas_light LV" },
    { name: "Donatas Kubilius", role: "Sejas un žokļu ķirurgs", license: "MPL-18980", photoFile: "Donatas_Kubliuslight LV" },
    { name: "Eglė Daknienė", role: "Zobu tehniķe", license: "BPL-04671" },
    { name: "Rūta Garšvienė", role: "Mutes higieniste, zobu izlīdzināšanas kapteiņu koordinatore", license: "BPL-07858", photoFile: "Rūta_light LV" },
    { name: "Goda Daknytė", role: "Klīnikas administrācijas vadītāja" },
  ],
  intro: {
    title: 'Moderna zobārstniecības klīnika Klaipēdā',
    text: 'Bangų zobārstniecības klīnika ir mājīga un moderna zobārstniecības klīnika Klaipēdā. Šeit vadāmies pēc idejas, ka vizīte pie zobārsta nedrīkst būt biedējoša. Gluži pretēji — tā var būt patīkama. Tādēļ katru klientu sagaidām ar pozitīvu enerģiju un tiecamies, lai pēc vizītes klients aiziet ar platu, skaistu un veselīgu smaidu.',
  },
  services: {
    title: 'Zobārstniecības klīnikā sniegtie pakalpojumi',
    items: [
    "Zobu ārstniecība, konsultācijas zobu kopšanas jautājumos.",
    "Zobu plombēšana.",
    "Implanti (Straumann®, Neodent®).",
    "Digitālā zobu protezēšana CEREC sistēmā, protezēšana uz implantiem, zobu kroņi, zobu tilti, vainagi, uzklājumi, laminēti.",
    "Zobu protezēšana uzreiz uz vietas.",
    "Mikroprotezēšana (daļēji vainagi — kroņi, ieliktņi, uzklājumi, laminēti).",
    "Profesionālā mutes higiēna.",
    "Estētiskā zobu plombēšana.",
    "Bērnu zobu ārstniecība.",
    "Zobu ekstrakcija, zobu sakņu izvilkšana.",
    "Kaula papildināšanas, sinusa paaugstināšanas operācijas.",
    "Zobu protezēšana bez metāla E-MAX IVOCLAR un cirkona keramikā.",
    "Zobu izlīdzināšana ar caurspīdīgiem ORDOLINE kapteiniem.",
  ],
  },
  lab: {
    title: 'Zobu tehnikas laboratorija',
    p1: 'Bangų zobārstniecības klīnikā darbojas profesionāla zobu tehnikas laboratorija, kurā tiek sagatavoti zobārstniecībai, implantācijai un protezēšanai nepieciešamie izstrādājumi. Bez metāla keramikas zobu vainagi, pagaidu vainagi, zobu tilti, protēzes uz implantiem, loka balstprotēzes, laminēti un citi izstrādājumi tiek gatavoti, izmantojot augstākās kvalitātes materiālus un modernās iekārtas.',
    p2: 'Ar digitālo tehnoloģiju palīdzību visi izstrādājumi tiek izcili precīzi modelēti un pielāgoti katram pacientam individuāli. Protezēšanas precizitāte ir nepieciešama nevainojamam estētiskam izskatam un pilnīgam komfortam.',
  },
  cta: { text: 'Bangų klīnikas pakalpojumu cenrādis', to: '/lv/cenas' },
}

export default function ParMusLv() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Bangų klīnika",
    "image": `${SITE_URL}/hero.jpg`,
    "url": `${SITE_URL}/lv/par-mums`,
    "logo": `${SITE_URL}/logo.png`,
    "description": "Mājīga un moderna zobārstniecības klīnika Klaipēdā. Visi pakalpojumi vienuviet: ārstniecība, protezēšana, implanti, higiēna, ķirurģija u.c.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CLINIC.address,
      "addressLocality": "Klaipēda",
      "postalCode": "92114",
      "addressCountry": "LT"
    },
    "telephone": CLINIC.phone,
    "openingHours": "Mo-Fr 08:00-18:00"
  }

  return (
    <>
      <SEO
        lang="lv"
        title="Par mums — Bangų zobārstniecības klīnika Klaipēdā"
        description="Mājīga un moderna zobārstniecības klīnika Klaipēdā. Visi pakalpojumi vienuviet: ārstniecība, protezēšana, implanti, higiēna, ķirurģija un citi. Iepazīstiet mūsu komandu."
        keywords="par mums, Bangų klīnika, zobārsti Klaipēda, zobārstniecības klīnika, zobu ārstniecība Klaipēda"
        canonical={`${SITE_URL}/lv/par-mums`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/apie` },
          { lang: 'lv', url: `${SITE_URL}/lv/par-mums` },
          { lang: 'x-default', url: `${SITE_URL}/apie` },
        ]}
        structuredData={structuredData}
      />
      <AboutView c={CONTENT} />
    </>
  )
}
