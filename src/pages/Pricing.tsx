import SEO from '../components/SEO'
import PricingCards from '../components/PricingCards'
import PageHero from '../components/PageHero'
import { PRICING } from '../data/pricing'

import pricing from '../content/pricing.json'

export default function Pricing() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Odontologijos paslaugos",
    "provider": {
      "@type": "Dentist",
      "name": "Bangų klinika"
    }
  }

  return (
    <>
      <SEO
        title={pricing.seo?.title ?? 'Kainos'}
        description={pricing.seo?.description}
        keywords={pricing.seo?.keywords}
        structuredData={structuredData}
      />

      <PageHero lines={['Kainos']} lead={pricing.intro} />

      <section className="container-wide pb-section pt-section-tight">
        <PricingCards groups={PRICING} lang="lt" />

        <p className="muted mt-8 text-micro">
          {pricing.footnote ?? '* Kainos – orientacinės. Tiksli kaina nustatoma konsultacijos metu.'}
        </p>
      </section>
    </>
  )
}
