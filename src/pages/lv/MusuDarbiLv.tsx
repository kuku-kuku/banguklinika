import SEO from '../../components/SEO'
import CasesView from '../../components/views/CasesView'
import { SITE_URL } from '../../i18n/lv'

export default function MusuDarbiLv() {
  return (
    <>
      <SEO
        title="Mūsu darbi | Bangų klīnika"
        description="Reāli pacientu rezultāti — All-on-4 implantācija, zobu atjaunošana. Fotogrāfijas pirms un pēc."
        canonical={`${SITE_URL}/lv/musu-darbi`}
        lang="lv"
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/musu-darbai` },
          { lang: 'lv', url: `${SITE_URL}/lv/musu-darbi` },
          { lang: 'x-default', url: `${SITE_URL}/musu-darbai` },
        ]}
      />
      <CasesView
        title="Mūsu darbi"
        lead="Īsti pacientu gadījumi – fotogrāfijas pirms procedūras un pēc tās."
        alt="All-on-4 implantācija – pirms un pēc"
        methodTitle="All-on-4 implantācija"
        method="Izmantojot All-on-4 metodiku, viss zobu loks tiek atjaunots uz 4 implantiem vienā vizītē. Pacients aiziet ar funkcionējošu smaidu tajā pašā dienā."
        cta={{
          title: 'Vēlaties šādu rezultātu?',
          text: 'Sazinieties – apspriedīsim jums piemērotāko risinājumu.',
          button: 'Pierakstīties',
        }}
      />
    </>
  )
}
