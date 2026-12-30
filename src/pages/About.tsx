import SEO from '../components/SEO'
import AboutView, { type AboutContent } from '../components/views/AboutView'
import about from '../content/about.json'

const CONTENT: AboutContent = {
  h1: ['Odontologai Klaipėdos', 'Bangų klinikoje'],
  lead: 'Gydytojai, higienistai ir technikai, dirbantys vienoje vietoje – susipažinkite su komanda, kuri rūpinsis Jūsų šypsena.',
  licenseLabel: 'Licencijos Nr.',
  team: [
    ...about.team,
    { name: 'Odeta Venckutė', role: 'Gydytoja odontologė', license: 'OPL-05163', photoFile: 'Odeta-light' },
  ],
  intro: { title: about.hero.title, text: about.intro },
  services: { title: about.servicesTitle, items: about.services },
  lab: about.lab,
  cta: { text: about.cta.text, to: about.cta.href },
}

export default function About() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: about.schemaOrg?.name ?? 'Bangų klinika',
    image: about.schemaOrg?.image,
    url: about.schemaOrg?.url,
    logo: about.schemaOrg?.logo,
    description: about.schemaOrg?.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: about.schemaOrg?.address?.streetAddress,
      addressLocality: about.schemaOrg?.address?.addressLocality,
      postalCode: about.schemaOrg?.address?.postalCode,
      addressCountry: about.schemaOrg?.address?.addressCountry,
    },
    telephone: about.schemaOrg?.telephone,
    sameAs: about.schemaOrg?.sameAs,
    founder: about.schemaOrg?.founder,
    openingHours: about.schemaOrg?.openingHours,
  }

  return (
    <>
      <SEO
        title={about.seo?.title}
        description={about.seo?.description}
        keywords={about.seo?.keywords}
        structuredData={structuredData}
      />
      <AboutView c={CONTENT} />
    </>
  )
}
