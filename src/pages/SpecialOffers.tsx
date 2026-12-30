import SEO from '../components/SEO'
import OffersView from '../components/views/OffersView'
import { CLINIC } from '../data/clinic'
import offers from '../content/offers.json'

/* Cirkonio vainikėlių akcija (pirmas įrašas) laikinai nerodoma. */
const ACTIVE = offers.offers.slice(1)

export default function SpecialOffers() {
  return (
    <>
      <SEO title={offers.seo?.title ?? 'Ypatingi pasiūlymai'} description={offers.seo?.description} />
      <OffersView
        title="Ypatingi pasiūlymai"
        lead="Sezoniniai ir riboto laiko pasiūlymai – pilnam gydymo planui ir atskiroms procedūroms."
        offers={ACTIVE}
        general={offers.general}
        labels={{ now: 'Dabar tik', call: `Skambinti: ${CLINIC.phone}` }}
      />
    </>
  )
}
