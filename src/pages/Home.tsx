import SEO from '../components/SEO'
import HomeView, { type HomeContent } from '../components/views/HomeView'
import home from '../content/home.json'
import { BLOG_CARDS, formatDate } from '../data/blogMeta'

const CONTENT: HomeContent = {
  h1: ['Odontologijos', 'klinika Klaipėdoje'],
  tagline: 'Šypsena, kurią norisi rodyti!',
  subtitle: home.hero.subtitle,
  ctaPhone: home.hero.ctaPhone,
  ctaOnline: home.hero.ctaOnline,
  bullets: home.hero.bullets,
  contactTo: '/kontaktai#registracija',
  heroAlt: 'Bangų klinika',
  team: {
    title: 'Susipažinkite su mūsų gydytojais',
    lead: 'Patyrusi ir draugiška komanda, kuri rūpinasi kiekvieno paciento komfortu ir sveikata.',
    prev: 'Ankstesnis',
    next: 'Kitas',
    members: [
  { name: 'Agnė Jurkutė',     role: 'Protezuojanti gydytoja odontologė',                  img: '/team/Agnė_light LT.jpg' },
  { name: 'Donatas Bitinas',   role: 'Implantuojantis gydytojas odontologas',              img: '/team/Donatas_light.jpg' },
  { name: 'Donatas Kubilius',  role: 'Gydytojas, Veido ir Žandikaulių chirurgas',          img: '/team/donataskubilius.jpg' },
  { name: 'Odeta Venckutė',    role: 'Gydytoja odontologė',                                img: '/team/Odeta-light.jpg' },
  { name: 'Rūta Garšvienė',   role: 'Burnos higienistė, tiesinimo kapomis koordinatorė', img: '/team/Rūta_light.jpg' },
    ],
  },
  services: {
    title: 'Populiariausios paslaugos',
    more: 'Plačiau',
    all: 'Visos paslaugos',
    to: '/paslaugos',
    items: [
  { id: 'dantu-implantacija', to: '/paslaugos/dantu-implantacija', title: 'Dantų implantacija',    desc: 'Saugus ir ilgaamžis prarastų dantų atkūrimas naudojant Straumann® / Neodent® sistemas.', image: '/implantacija.webp' },
  { id: 'dantu-protezavimas', to: '/paslaugos/dantu-protezavimas', title: 'Dantų protezavimas',    desc: 'Atstatome dantų formą ir funkciją pasitelkiant CEREC technologiją – vainikėlis per 1 vizitą.', image: '/protezavimas.webp' },
  { id: 'dantu-balinimas', to: '/paslaugos/dantu-balinimas', title: 'Dantų balinimas',       desc: 'Saugi BEYOND® sistema – matomas rezultatas jau per vieną procedūrą.', image: '/balinimas.webp' },
  { id: 'burnos-higiena', to: '/paslaugos/burnos-higiena', title: 'Burnos higiena',        desc: 'Profesionali AIRFLOW® procedūra – švelni ir efektyvi burnos ertmės priežiūra.', image: '/higiena.webp' },
  { id: 'estetinis-plombavimas', to: '/paslaugos/estetinis-plombavimas', title: 'Estetinis plombavimas', desc: 'Dantų formos ir spalvos korekcija – natūralus ir estetiškas rezultatas.', image: '/plombavimas.webp' },
  { id: 'vaiku-odontologija', to: '/paslaugos/vaiku-odontologija', title: 'Vaikų odontologija',    desc: 'Švelni priežiūra mažiesiems – draugiška aplinka be streso.', image: '/hero4.webp' },
    ],
  },
  reviewsTitle: 'Ką sako mūsų pacientai',
  why: { title: ['Kodėl verta rinktis', 'Bangų kliniką?'], items: home.whyChoose.items },
  consult: {
    kicker: 'Pirmasis vizitas',
    title: 'Pirminė konsultacija nemokama',
    text: 'Tęsiantiems gydymą mūsų klinikoje pirminė konsultacija nekainuoja. Aiškus gydymo planas ir sąžininga kaina – be jokių paslėptų mokesčių.',
    cta: 'Registruotis dabar',
  },
  blog: {
    kicker: 'Iš mūsų blogo',
    title: 'Naudinga informacija',
    all: 'Žiūrėti visus',
    allPosts: 'Žiūrėti visus straipsnius',
    more: 'Skaityti daugiau',
    to: '/straipsniai',
    posts: BLOG_CARDS,
    formatDate,
  },
  faq: {
    title: 'Dažniausiai užduodami klausimai',
    lead: 'Atsakome į Jums rūpimus klausimus apie gydymą, saugumą ir procedūrų eigą.',
  },
}

export default function Home() {
  return (
    <>
      <SEO
        isHome
        title="Odontologijos klinika (stomatologijos) Klaipėdoje"
        description="Bangų klinika Klaipėdoje: visos dantų gydymo paslaugos – modernūs estetiniai sprendimai, individualūs gydymo planai. Pirminė konsultacija nemokama tęsiantiems gydymą."
        keywords={home.seo?.keywords}
        image={home.seo?.image}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Dentist",
          "@id": "https://www.banguklinika.lt/",
          "name": "Bangų odontologijos klinika",
          "alternateName": "Bangų klinika",
          "url": "https://www.banguklinika.lt/",
          "description": "Bangų odontologijos klinika Klaipėdoje teikia odontologijos paslaugas, įskaitant dantų gydymą, estetinį plombavimą, profesionalią burnos higieną, protezavimą, implantavimą ir dantų atkūrimą.",
          "telephone": "+37067191399",
          "priceRange": "€€",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Bangų g. 7-3",
            "addressLocality": "Klaipėda",
            "postalCode": "LT-91250",
            "addressCountry": "LT"
          },
          "areaServed": {
            "@type": "City",
            "name": "Klaipėda"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "18:00"
            }
          ],
          "medicalSpecialty": ["Dentistry"],
          "makesOffer": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų implantacija" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų protezavimas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų gydymas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų taisymas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų tiesinimas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Burnos higiena" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Burnos chirurgija" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų balinimas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Estetinis plombavimas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dantų plombavimas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vaikų odontologija" } }
          ],
          "sameAs": ["https://www.facebook.com/banguklinika/"]
        }}
        lang="lt"
        alternates={[
          { lang: 'lt', url: 'https://banguklinika.lt/' },
          { lang: 'lv', url: 'https://banguklinika.lt/lv' },
          { lang: 'x-default', url: 'https://banguklinika.lt/' },
        ]}
      />
      <HomeView c={CONTENT} />
    </>
  )
}
