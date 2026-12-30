import SEO from '../components/SEO'
import ServicesView from '../components/views/ServicesView'
import { SERVICE_GROUPS } from '../data/serviceCatalog'

export default function Services() {
  return (
    <>
      <SEO
        title="Paslaugos"
        description="Skubi pagalba, dantų protezavimas, kompensuojamas protezavimas, dantų gydymas, implantai, tiesinimas, higiena, chirurgija, balinimas, plombavimas, traukimas, endodontija, vaikų odontologija."
      />
      <ServicesView
        groups={SERVICE_GROUPS}
        copy={{
          kicker: 'Bangų klinika',
          title: 'Paslaugos',
          lead: 'Visapusiška odontologo pagalba – nuo profilaktikos iki implantų. Pasirinkite dominančią paslaugą.',
          toc: 'Turinys',
          book: 'Registruotis vizitui',
          bookTo: '/kontaktai#registracija',
        }}
      />
    </>
  )
}
