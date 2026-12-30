import SEO from '../../components/SEO'
import ServicesView from '../../components/views/ServicesView'
import { SERVICE_GROUPS_LV } from '../../data/serviceCatalogLv'
import { SITE_URL } from '../../i18n/lv'

export default function PakalpojumiLv() {
  return (
    <>
      <SEO
        lang="lv"
        title="Pakalpojumi — Bangų zobārstniecības klīnika Klaipēdā"
        description="Neatliekamā palīdzība, zobu protezēšana, kompensētā protezēšana, zobu ārstniecība, implanti, izlīdzināšana, higiēna, ķirurģija, balināšana, plombēšana, ekstrakcija, endodontija, bērnu zobārstniecība."
        canonical={`${SITE_URL}/lv/pakalpojumi`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/paslaugos` },
          { lang: 'lv', url: `${SITE_URL}/lv/pakalpojumi` },
          { lang: 'x-default', url: `${SITE_URL}/paslaugos` },
        ]}
      />
      <ServicesView
        groups={SERVICE_GROUPS_LV}
        copy={{
          kicker: 'Bangų klīnika',
          title: 'Pakalpojumi',
          lead: 'Visaptveroša zobārsta palīdzība — no profilakses līdz implantiem. Izvēlieties jūs interesējošo pakalpojumu.',
          toc: 'Saturs',
          book: 'Pieteikties vizītei',
          bookTo: '/lv/kontakti#registracija',
        }}
      />
    </>
  )
}
