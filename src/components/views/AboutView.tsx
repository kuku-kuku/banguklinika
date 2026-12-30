import { Link } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection'
import PageHero from '../PageHero'
import Picture from '../Picture'

export type Member = { name: string; role: string; license?: string; photoFile?: string }

export type AboutContent = {
  h1: string[]; lead: string; licenseLabel: string; team: Member[]
  intro: { title: string; text: string }
  services: { title: string; items: string[] }
  lab: { title: string; p1: string; p2: string }
  cta: { text: string; to: string }
}

/* Nuotraukos – pilnos kortelės su vardu ir pareigomis, todėl rodomos neapkirptos. */
function TeamPhoto({ name, photoFile }: Member) {
  return (
    <div className="wave-mask relative aspect-[4/5] w-full overflow-hidden bg-shell">
      {photoFile ? (
        <Picture src={`/team/${photoFile}.jpg`} alt={name}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 28rem"
          className="block h-full w-full" imgClassName="h-full w-full object-contain" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <img src="/Asset 53@2x.png" alt="" className="w-1/3 opacity-40" loading="lazy" draggable={false} />
        </div>
      )}
    </div>
  )
}

export default function AboutView({ c }: { c: AboutContent }) {
  /* Su nuotraukomis – pirmi, toliau pagal abėcėlę. */
  const team = [...c.team].sort(
    (a, b) => Number(!!b.photoFile) - Number(!!a.photoFile) || a.name.localeCompare(b.name, 'lt')
  )

  return (
    <>
      <PageHero lines={c.h1} lead={c.lead} />

      <div className="container-wide pb-section pt-section-tight">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <AnimatedSection as="div" className="" key={m.name} delay={(i % 3) * 0.06}>
              <TeamPhoto {...m} />
              <h3 className="mt-5 text-h3 font-bold leading-tight">{m.name}</h3>
              <p className="mt-1 text-body font-semibold text-tide-text">{m.role}</p>
              {m.license && <p className="muted mt-2 text-small">{c.licenseLabel} {m.license}</p>}
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-section grid gap-8 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-h2 font-extrabold lg:col-span-5">{c.intro.title}</h2>
          <p className="muted measure text-lead leading-relaxed lg:col-span-7">{c.intro.text}</p>
        </AnimatedSection>

        <AnimatedSection className="shell-bg mt-14 rounded-image p-7 sm:p-10 lg:p-14">
          <h2 className="text-h2 font-extrabold">{c.services.title}</h2>
          <ul className="mt-8 list-none gap-x-12 p-0 sm:columns-2">
            {c.services.items.map((s) => (
              <li key={s} className="mb-4 flex break-inside-avoid items-start gap-3 text-body">
                <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-pill bg-tide" />
                {s}
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection className="mt-14 grid gap-8 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-h2 font-extrabold lg:col-span-5">{c.lab.title}</h2>
          <div className="measure space-y-4 text-body leading-relaxed lg:col-span-7">
            <p className="muted">{c.lab.p1}</p>
            <p className="font-semibold">{c.lab.p2}</p>
            <div className="pt-4">
              <Link to={c.cta.to} className="btn-ink">{c.cta.text}</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </>
  )
}
