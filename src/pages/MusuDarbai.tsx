import SEO from '../components/SEO'
import CasesView from '../components/views/CasesView'

export default function MusuDarbai() {
  return (
    <>
      <SEO
        title="Mūsų darbai | Bangų klinika"
        description="Realūs pacientų rezultatai — All-on-4 implantacija, dantų atstatymas. Prieš ir po nuotraukos."
        canonical="/musu-darbai"
      />
      <CasesView
        title="Mūsų darbai"
        lead="Tikri pacientų atvejai – nuotraukos prieš procedūrą ir po jos."
        alt="All-on-4 implantacija – prieš ir po"
        methodTitle="All-on-4 implantacija"
        method="Taikant All-on-4 metodiką, visas dantų lankas atkuriamas ant 4 implantų per vieną vizitą. Pacientas išeina su funkcionuojančia šypsena tą pačią dieną."
        cta={{
          title: 'Norite tokio rezultato?',
          text: 'Susisiekite – aptarsime tinkamiausią sprendimą jums.',
          button: 'Registruotis',
        }}
      />
    </>
  )
}
