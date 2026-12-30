import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'

interface Friend {
  key: string
  url: string
  name: string
  alt: string
  ext?: string
}

const friends: Friend[] = [
  { key: 'biomed', url: 'https://biomed.lt/', name: 'biomed.lt', alt: 'biomed.lt' },
  { key: 'sportuok', url: 'https://sportuok.lt/', name: 'sportuok.lt', alt: 'sportuok.lt' },
  { key: 'medicija', url: 'https://medicija.lt/', name: 'medicija.lt', alt: 'medicija.lt' },
  { key: 'placenta', url: 'https://placenta.lt/', name: 'placenta.lt', alt: 'placenta.lt' },
  { key: 'mrbiceps', url: 'https://www.mrbiceps.lt/', name: 'mrbiceps.lt', alt: 'mrbiceps.lt' },
  { key: '32balti', url: 'https://32balti.lt/', name: '32balti.lt', alt: '32balti.lt' },
  { key: 'egosmart', url: 'https://egosmart.lt/', name: 'egosmart.lt', alt: 'egosmart.lt' },
  { key: 'cybercity', url: 'https://cybercity.lt/', name: 'cybercity.lt', alt: 'cybercity.lt' },
  { key: 'torx', url: 'https://torx.lt/', name: 'torx.lt', alt: 'torx.lt' },
  { key: 'kondicionieriai24', url: 'https://kondicionieriai24.lt/', name: 'kondicionieriai24.lt', alt: 'kondicionieriai24.lt' },
  { key: 'silumossiurbliai24', url: 'https://silumossiurbliai24.lt/', name: 'silumossiurbliai24.lt', alt: 'silumossiurbliai24.lt' },
  { key: 'emplonet', url: 'https://emplonet.lt/', name: 'emplonet.lt', alt: 'emplonet.lt' },
  { key: 'specdarbai', url: 'https://www.specdarbai.lt/', name: 'specdarbai.lt', alt: 'specdarbai.lt' },
  { key: 'borga', url: 'https://www.borga.lt/', name: 'borga.lt', alt: 'borga.lt' },
  { key: 'laoda', url: 'https://www.laoda.lt/', name: 'laoda.lt', alt: 'laoda.lt' },
  { key: 'atvila', url: 'https://www.atvila.lt/lt', name: 'atvila.lt', alt: 'atvila.lt' },
  { key: 'vairuoti', url: 'https://www.vairuoti.lt/', name: 'vairuoti.lt', alt: 'vairuoti.lt' },
  { key: 'fishwish', url: 'https://fishwish.eu/', name: 'fishwish.eu', alt: 'fishwish.eu' },
  { key: 'homosanus', url: 'https://www.homosanus.lt/', name: 'homosanus.lt', alt: 'Homo Sanus klinika Vilniuje' },
  { key: 'savy', url: 'https://gosavy.com/', name: 'gosavy.com', alt: 'gosavy.com', ext: 'jpeg' },
]

export default function Draugai() {
  return (
    <>
      <SEO title="Draugai | Bangų klinika" description="Mūsų partneriai ir draugai." />
      <PageHero
        lines={['Mūsų draugai']}
        lead="Vertiname kokybę ir patikimumą, todėl džiaugiamės galėdami dirbti kartu su šiais projektais bei įmonėmis."
      />

      <div className="container-wide pb-section pt-section-tight">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {friends.map((f, i) => (
            <AnimatedSection as="div" className="" key={f.key} delay={(i % 4) * 0.05}>
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-flat mask-zoom group flex aspect-[3/2] items-center justify-center"
              >
                <img
                  src={`/friends/${f.key}.${f.ext ?? 'png'}`}
                  alt={f.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </AnimatedSection>
          ))}
        </div>

        <section className="mt-section flex flex-col items-start gap-6 border-t border-hairline pt-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-h2 font-extrabold">Turite idėjų bendradarbiavimui?</h2>
            <p className="muted mt-3 text-lead">Mes visada ieškome naujų draugų ir galimybių augti kartu.</p>
          </div>
          <Link to="/kontaktai" className="btn-ink shrink-0">Parašykite mums</Link>
        </section>
      </div>
    </>
  )
}
