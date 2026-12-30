import type { ReactNode } from 'react'
import AnimatedSection from '../../components/AnimatedSection'
import SEO from '../../components/SEO'
import { CLINIC } from '../../data/clinic'
import { SITE_URL } from '../../i18n/lv'
import { openCookieSettings } from '../SlapukuPolitika'

type Cookie = { name: string; provider: string; purpose: string; duration: string }

// Latviška SlapukuPolitika.tsx versija – sąrašą keiskite abiejuose failuose.
const GROUPS: { title: string; description: string; cookies: Cookie[] }[] = [
  {
    title: 'Nepieciešamās sīkdatnes',
    description: 'Vajadzīgas, lai vietne atcerētos jūsu sīkdatņu izvēli. Tām piekrišana nav nepieciešama.',
    cookies: [
      { name: 'cookieyes-consent', provider: 'CookieYes', purpose: 'Saglabā jūsu izvēli par sīkdatnēm.', duration: '1 gads' },
    ],
  },
  {
    title: 'Analītiskās sīkdatnes',
    description: 'Palīdz saprast, kā apmeklētāji izmanto vietni, lai mēs varētu to uzlabot.',
    cookies: [
      { name: '_ga', provider: 'Google Analytics', purpose: 'Atšķir vietnes apmeklētājus.', duration: '2 gadi' },
      { name: '_ga_*', provider: 'Google Analytics', purpose: 'Saglabā apmeklējuma (sesijas) stāvokli.', duration: '2 gadi' },
    ],
  },
  {
    title: 'Reklāmas sīkdatnes',
    description: 'Palīdz novērtēt reklāmas efektivitāti un rādīt atbilstošākus sludinājumus.',
    cookies: [
      { name: '_gcl_au, _gcl_aw', provider: 'Google Ads', purpose: 'Sasaista apmeklējumu ar klikšķi uz reklāmas un mēra tās rezultātus.', duration: '90 dienas' },
      { name: '_fbp', provider: 'Meta (Facebook)', purpose: 'Atpazīst pārlūku reklāmas mērīšanas un rādīšanas nolūkos.', duration: '90 dienas' },
      { name: '_fbc', provider: 'Meta (Facebook)', purpose: 'Saglabā informāciju par klikšķi uz Facebook reklāmas.', duration: '90 dienas' },
    ],
  },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-darkblue-700">{title}</h2>
      {children}
    </section>
  )
}

export default function SikdatnuPolitikaLv() {
  return (
    <AnimatedSection>
      <SEO
        lang="lv"
        title="Sīkdatņu politika | Bangų klinika"
        description="Kādas sīkdatnes izmanto Bangų klīnikas vietne, kam tās paredzētas, cik ilgi tās ir derīgas un kā mainīt savu izvēli."
        canonical={`${SITE_URL}/lv/sikdatnu-politika`}
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/slapuku-politika` },
          { lang: 'lv', url: `${SITE_URL}/lv/sikdatnu-politika` },
          { lang: 'x-default', url: `${SITE_URL}/slapuku-politika` },
        ]}
      />

      <div className="container-narrow py-16 sm:py-24">
        <div className="max-w-3xl space-y-12 text-slate-600 leading-relaxed">
          <header className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-darkblue-700 tracking-tight">Sīkdatņu politika</h1>
            <p className="text-sm text-slate-500">Atjaunināta 2026. gada 30. decembrī</p>
            <p>
              Šeit paskaidrojam, kādas sīkdatnes izmanto Bangų zobārstniecības klīnikas vietne banguklinika.lt, kam tās
              paredzētas un kā varat pārvaldīt savu izvēli.
            </p>
          </header>

          <Section title="Kas ir sīkdatnes?">
            <p>
              Sīkdatnes ir nelieli teksta faili, ko vietne saglabā jūsu pārlūkā. Tās ļauj vietnei atcerēties jūsu izvēles
              un vākt informāciju par to, kā vietne tiek izmantota.
            </p>
          </Section>

          <Section title="Kādas sīkdatnes izmantojam?">
            <p>
              Analītiskās un reklāmas sīkdatnes izmantojam tikai ar jūsu piekrišanu. Ja to nesniedzat, Google rīki sīkdatnes
              nesaglabā, taču var saņemt ierobežotus tehniskos datus par apmeklējumu.
            </p>
            <div className="space-y-10 pt-3">
              {GROUPS.map((g) => (
                <div key={g.title}>
                  <h3 className="text-lg font-semibold text-darkblue-700">{g.title}</h3>
                  <p className="mt-1">{g.description}</p>
                  <ul className="mt-4 space-y-3">
                    {g.cookies.map((c) => (
                      <li key={c.name} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                        <p className="font-mono text-sm font-semibold text-darkblue-700 break-words">{c.name}</p>
                        <p className="mt-1">{c.purpose}</p>
                        <p className="mt-2 text-sm text-slate-500">
                          Nodrošinātājs: {c.provider}. Derīguma termiņš: {c.duration}.
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Trešo pušu saturs">
            <p>
              Vietnē tiek rādīta Google Maps karte. Tai ielādējoties, Google var saņemt jūsu IP adresi un izmantot savas
              sīkdatnes.
            </p>
            <p>
              Google un Meta var apstrādāt datus arī ārpus Eiropas Ekonomikas zonas. Vairāk informācijas:{' '}
              <a className="text-brand underline" href="https://policies.google.com/privacy?hl=lv" target="_blank" rel="noopener noreferrer">
                Google privātuma politika
              </a>
              ,{' '}
              <a className="text-brand underline" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
                Meta privātuma politika
              </a>
              .
            </p>
          </Section>

          <Section title="Kā mainīt izvēli?">
            <p>
              Piekrišanu varat jebkurā laikā mainīt vai atsaukt. Sīkdatnes varat arī dzēst vai bloķēt sava pārlūka
              iestatījumos.
            </p>
            <button type="button" onClick={openCookieSettings} className="btn btn-primary rounded-full">
              Mainīt sīkdatņu iestatījumus
            </button>
          </Section>

          <Section title="Kontakti">
            <p>
              Ja jums ir jautājumi par sīkdatnēm, sazinieties ar mums: Bangų klinika, {CLINIC.address}, e-pasts{' '}
              <a className="text-brand underline" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>, tālr.{' '}
              <a className="text-brand underline" href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</a>.
            </p>
          </Section>
        </div>
      </div>
    </AnimatedSection>
  )
}
