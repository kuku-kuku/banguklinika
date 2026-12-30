import SEO from '../../components/SEO'
import ContactView from '../../components/views/ContactView'
import { SITE_URL } from '../../i18n/lv'

export default function KontaktiLv() {
  return (
    <>
      <SEO
        lang="lv"
        title="Kontakti — Bangų zobārstniecības klīnika Klaipēdā"
        description="Sazinieties ar Bangų zobārstniecības klīniku Klaipēdā. Pierakstieties vizītei pa tālruni vai e-pastu."
        keywords="kontakti, Bangų klīnika, zobārstniecība Klaipēda, reģistrācija"
        canonical={`${SITE_URL}/lv/kontakti`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/kontaktai` },
          { lang: 'lv', url: `${SITE_URL}/lv/kontakti` },
          { lang: 'x-default', url: `${SITE_URL}/kontaktai` },
        ]}
      />
      <ContactView lang="lv" />
    </>
  )
}
