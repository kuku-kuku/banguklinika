import type { ReactNode } from 'react'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import { CLINIC } from '../data/clinic'
import { SITE_URL } from '../i18n/lv'

type Cookie = { name: string; provider: string; purpose: string; duration: string }

// Sąrašas atitinka GTM konteinerio GTM-W5NM62RK žymas. Pridėjus naują žymą, atnaujinkite ir čia.
const GROUPS: { title: string; description: string; cookies: Cookie[] }[] = [
  {
    title: 'Būtinieji slapukai',
    description: 'Reikalingi, kad svetainė įsimintų jūsų slapukų pasirinkimą. Jiems sutikimo nereikia.',
    cookies: [
      { name: 'cookieyes-consent', provider: 'CookieYes', purpose: 'Išsaugo jūsų pasirinkimą dėl slapukų.', duration: '1 metai' },
    ],
  },
  {
    title: 'Analitiniai slapukai',
    description: 'Padeda suprasti, kaip lankytojai naudojasi svetaine, kad galėtume ją tobulinti.',
    cookies: [
      { name: '_ga', provider: 'Google Analytics', purpose: 'Atskiria svetainės lankytojus.', duration: '2 metai' },
      { name: '_ga_*', provider: 'Google Analytics', purpose: 'Išsaugo apsilankymo (sesijos) būseną.', duration: '2 metai' },
    ],
  },
  {
    title: 'Reklaminiai slapukai',
    description: 'Padeda įvertinti reklamos veiksmingumą ir rodyti aktualesnius skelbimus.',
    cookies: [
      { name: '_gcl_au, _gcl_aw', provider: 'Google Ads', purpose: 'Susieja apsilankymą su reklamos paspaudimu ir matuoja jos rezultatus.', duration: '90 dienų' },
      { name: '_fbp', provider: 'Meta (Facebook)', purpose: 'Atpažįsta naršyklę reklamos matavimo ir rodymo tikslais.', duration: '90 dienų' },
      { name: '_fbc', provider: 'Meta (Facebook)', purpose: 'Išsaugo informaciją apie „Facebook“ reklamos paspaudimą.', duration: '90 dienų' },
    ],
  },
]

export function openCookieSettings() {
  const w = window as Window & { revisitCkyConsent?: () => void }
  if (typeof w.revisitCkyConsent === 'function') w.revisitCkyConsent()
  else document.querySelector<HTMLElement>('.cky-btn-revisit')?.click()
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-darkblue-700">{title}</h2>
      {children}
    </section>
  )
}

export default function SlapukuPolitika() {
  return (
    <AnimatedSection>
      <SEO
        title="Slapukų politika | Bangų klinika"
        description="Kokius slapukus naudoja Bangų klinikos svetainė, kam jie skirti, kiek laiko galioja ir kaip pakeisti savo pasirinkimą."
        canonical="https://www.banguklinika.lt/slapuku-politika/"
        alternates={[
          { lang: 'lt', url: `${SITE_URL}/slapuku-politika` },
          { lang: 'lv', url: `${SITE_URL}/lv/sikdatnu-politika` },
          { lang: 'x-default', url: `${SITE_URL}/slapuku-politika` },
        ]}
      />

      <div className="container-narrow py-16 sm:py-24">
        <div className="max-w-3xl space-y-12 text-slate-600 leading-relaxed">
          <header className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-darkblue-700 tracking-tight">Slapukų politika</h1>
            <p className="text-sm text-slate-500">Atnaujinta 2026 m. gruodžio 30 d.</p>
            <p>
              Čia paaiškiname, kokius slapukus naudoja Bangų odontologijos klinikos svetainė banguklinika.lt, kam jie skirti ir kaip
              galite valdyti savo pasirinkimą.
            </p>
          </header>

          <Section title="Kas yra slapukai?">
            <p>
              Slapukai – tai nedideli tekstiniai failai, kuriuos svetainė įrašo į jūsų naršyklę. Jie leidžia svetainei
              įsiminti jūsų pasirinkimus ir rinkti informaciją apie tai, kaip ja naudojamasi.
            </p>
          </Section>

          <Section title="Kokius slapukus naudojame?">
            <p>
              Analitinius ir reklaminius slapukus naudojame tik gavę jūsų sutikimą. Jei jo neduodate, „Google“ įrankiai
              slapukų neįrašo, bet gali gauti ribotus techninius duomenis apie apsilankymą.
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
                          Teikėjas: {c.provider}. Galioja: {c.duration}.
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Trečiųjų šalių turinys">
            <p>
              Svetainėje rodomas „Google Maps“ žemėlapis. Jį įkeliant „Google“ gali gauti jūsų IP adresą ir naudoti savo
              slapukus.
            </p>
            <p>
              „Google“ ir „Meta“ duomenis gali tvarkyti ir už Europos ekonominės erdvės ribų. Daugiau informacijos:{' '}
              <a className="text-brand underline" href="https://policies.google.com/privacy?hl=lt" target="_blank" rel="noopener noreferrer">
                „Google“ privatumo politika
              </a>
              ,{' '}
              <a className="text-brand underline" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
                „Meta“ privatumo politika
              </a>
              .
            </p>
          </Section>

          <Section title="Kaip pakeisti pasirinkimą?">
            <p>
              Sutikimą galite bet kada pakeisti arba atšaukti. Slapukus taip pat galite ištrinti arba blokuoti savo
              naršyklės nustatymuose.
            </p>
            <button type="button" onClick={openCookieSettings} className="btn btn-primary rounded-full">
              Keisti slapukų nustatymus
            </button>
          </Section>

          <Section title="Kontaktai">
            <p>
              Jei turite klausimų dėl slapukų, susisiekite su mumis: {CLINIC.name}, {CLINIC.address}, el. paštas{' '}
              <a className="text-brand underline" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>, tel.{' '}
              <a className="text-brand underline" href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</a>.
            </p>
          </Section>
        </div>
      </div>
    </AnimatedSection>
  )
}
