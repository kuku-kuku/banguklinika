import SEO from '../../components/SEO'
import PageHero from '../../components/PageHero'
import PricingCards from '../../components/PricingCards'
import { PRICING_LV } from '../../data/pricingLv'
import { SITE_URL } from '../../i18n/lv'

export default function CenasLv() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Zobārstniecības pakalpojumi",
    "provider": {
      "@type": "Dentist",
      "name": "Bangų klīnika"
    }
  }

  return (
    <>
      <SEO
        lang="lv"
        title="Cenas — Bangų zobārstniecības klīnika Klaipēdā"
        description="Zobārstniecības pakalpojumu cenas Bangų klīnikā Klaipēdā. Caurspīdīgas cenas bez slēptajām maksām."
        keywords="zobārstniecības cenas, Bangų klīnika, implanti cena, zobu ārstniecība cena"
        canonical={`${SITE_URL}/lv/cenas`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/kainos` },
          { lang: 'lv', url: `${SITE_URL}/lv/cenas` },
          { lang: 'x-default', url: `${SITE_URL}/kainos` },
        ]}
        structuredData={structuredData}
      />
      <PageHero
        lines={['Cenas']}
        lead="Zemāk atradīsiet galvenās kategorijas — noklikšķiniet uz kartes, lai apskatītu konkrētos pakalpojumus un cenas."
      />
      <section className="container-wide pb-section pt-section-tight">
        <PricingCards groups={PRICING_LV} lang="lv" />
        <p className="muted mt-8 text-micro">* Cenas ir orientējošas. Precīza cena tiek noteikta konsultācijas laikā.</p>
      </section>
    </>
  )
}
