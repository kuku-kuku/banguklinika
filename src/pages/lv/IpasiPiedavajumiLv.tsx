import SEO from '../../components/SEO'
import OffersView from '../../components/views/OffersView'
import { CLINIC } from '../../data/clinic'
import { SITE_URL } from '../../i18n/lv'

const offers = [
  {
    label: 'Cirkonija keramikas kroņi ar īpašo piedāvājumu!',
    title: 'Cirkonija keramikas kroņi – estētika, kvalitāte un ilgmūžība!',
    subtitle: 'Klaipēdā tikai tagad – ekskluzīvā akcija cirkonija keramikas kroņiem.',
    intro: 'Viens cirkonija keramikas kronis (uz zoba) – tikai 299 €! Tas ir estētisks, izturīgs un ilgmūžīgs risinājums mūsdienīgam smaidam.',
    bulletsTop: [
      'Ļoti dabiska izskata – izskatās kā īsti zobi',
      'Bez metāla – nesatur melnās smaganas, piemērots pacientiem ar alerģiju',
      'Precīzs izgatavošanas process laboratorijā ar lielu pieredzi',
      'Ilgmūžīgs, izturīgs materiāls – smaids, kas paliek gadiem',
    ],
    priceNow: 299,
    priceWas: 400,
    suitableFor:
      'Lielisks risinājums pacientiem, kuri vēlas dabiska izskata, ilgmūžīgas un bezmetāla zobu restaurācijas.',
    ctaText: 'Uzzināt vairāk par cirkonija kroņiem',
    ctaHref: '/lv/kontakti#registracija',
    note: 'Sākotnējā konsultācija un ārsta sagatavots ārstniecības plāns – bez maksas, turpinot ārstēšanu mūsu klīnikā. Iespēja maksāt pa daļām. Akcija ir spēkā līdz 2026-01-31.',
    poster: true,
  },
  {
    label: 'Pilna žokļa atjaunošana uz 4 implantiem',
    title: 'Atjaunojam visus žokļa zobus uz 4 implantiem – tikai 1 dienā!',
    intro:
      'Tā ir moderna ārstniecības metode, kad visi žokļa zobi tiek atjaunoti uz 4 implantiem. Mūsu klīnikā tas tiek veikts tikai 1 dienā.',
    bulletsTop: [
      '3D (CBCT) rentgena uzņēmums',
      '4 „Straumann" grupas implanti',
      'Oriģinālās protezēšanas daļas',
      'Neizņemama protēze',
    ],
    priceNow: 3800,
    priceWas: 4300,
    suitableFor:
      'Ieteicams risinājums pacientiem, kas zaudējuši lielāko daļu zobu, nēsā izņemamas protēzes vai kuriem pārējiem zobiem ir slikta prognoze.',
    ctaText: 'Uzzināt vairāk par pilnu žokļa atjaunošanu',
    ctaHref: '/lv/kontakti#registracija',
    poster1: true,
  },
]

const general = {
  treatmentDiscountTitle: 'Vispārīgā akcija turpinātai ārstniecībai',
  treatmentDiscountText:
    'Turpinot ārstēšanu pie mums, sākotnējā apskate ir bez maksas, bet, pārejot uz pilnu ārstniecības plānu, tiek piemērotas atlaides turpmākajai ārstniecībai. Konkrētas atlaides un nosacījumus uzzināsiet reģistrācijas laikā.',
  note: '* Piedāvājumi ir spēkā, kamēr norādīts vietnē. Vairāk informācijas – reģistrācijas laikā.',
}

/* Cirkonija kroņu akcija (pirmas įrašas) laikinai nerodoma. */
const ACTIVE = offers.slice(1)

export default function IpasiPiedavajumiLv() {
  return (
    <>
      <SEO
        lang="lv"
        title="All-on-4 zobu implantācija Klaipēdā – īpašie piedāvājumi"
        description="Pilna žokļa atjaunošana uz 4 implantiem Klaipēdā – tikai 1 dienā no 3800 €. Īpašie piedāvājumi zobu implantācijai. Konsultācija bez maksas, turpinot ārstēšanu."
        canonical={`${SITE_URL}/lv/ipasi-piedavajumi`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/ypatingi-pasiulymai` },
          { lang: 'lv', url: `${SITE_URL}/lv/ipasi-piedavajumi` },
          { lang: 'x-default', url: `${SITE_URL}/ypatingi-pasiulymai` },
        ]}
      />
      <OffersView
        title="Īpašie piedāvājumi"
        lead="Sezonāli un ierobežota laika piedāvājumi – pilnam ārstēšanas plānam un atsevišķām procedūrām."
        offers={ACTIVE}
        general={general}
        labels={{ now: 'Tagad tikai', call: `Zvanīt: ${CLINIC.phone}` }}
      />
    </>
  )
}
