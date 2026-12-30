import { Link } from 'react-router-dom'
import { CLINIC } from '../../data/clinic'
import AnimatedSection from '../AnimatedSection'
import PageHero from '../PageHero'
import Picture from '../Picture'

export type Offer = {
  label?: string; title: string; subtitle?: string; intro?: string; bulletsTop?: string[]
  priceNow?: number; priceWas?: number; suitableFor?: string; note?: string
  ctaText: string; ctaHref: string; poster?: boolean; poster1?: boolean
}
type Props = {
  title: string; lead: string; offers: Offer[]
  general: { treatmentDiscountTitle: string; treatmentDiscountText: string; note?: string }
  labels: { now: string; call: string }
}

export default function OffersView({ title, lead, offers, general, labels }: Props) {
  return (
    <>
      <PageHero lines={[title]} lead={lead} />
      <div className="container-wide space-y-10 pb-section pt-section-tight">
        {offers.map((o) => {
          const poster = o.poster1 ? '/1.jpg' : o.poster ? '/poster.png' : null
          return (
            <AnimatedSection key={o.title} className="shell-bg grid gap-10 rounded-image p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
              <div className={poster ? 'lg:col-span-7' : 'lg:col-span-12'}>
                {o.label && <p className="text-small font-semibold text-tide-text">{o.label}</p>}
                <h2 className="mt-3 text-h2 font-extrabold">{o.title}</h2>
                {o.subtitle && <p className="mt-4 text-body font-semibold">{o.subtitle}</p>}
                {o.intro && <p className="muted measure mt-4 text-body">{o.intro}</p>}
                {o.bulletsTop && (
                  <ul className="mt-6 space-y-2.5 p-0">
                    {o.bulletsTop.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-body">
                        <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-pill bg-tide" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {o.suitableFor && <p className="muted measure mt-6 text-body">{o.suitableFor}</p>}
                {o.priceNow && (
                  <div className="mt-8 border-t border-hairline-strong pt-6">
                    <p className="muted text-small">{labels.now}</p>
                    <p className="mt-1 flex items-baseline gap-4">
                      <span className="text-h1 font-black tabular-nums">{o.priceNow}&nbsp;€</span>
                      {o.priceWas && <s className="muted text-h3 tabular-nums">{o.priceWas}&nbsp;€</s>}
                    </p>
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to={o.ctaHref} className="btn-ink">{o.ctaText}</Link>
                  <a href={`tel:${CLINIC.phone}`} className="btn-line">{labels.call}</a>
                </div>
                {o.note && <p className="muted measure mt-6 text-micro">{o.note}</p>}
              </div>
              {poster && (
                <div className="self-center lg:col-span-5">
                  <Picture src={poster} alt={o.title} sizes="(max-width: 1023px) 100vw, 32rem"
                    className="block overflow-hidden rounded-image" imgClassName="block h-auto w-full" />
                </div>
              )}
            </AnimatedSection>
          )
        })}
        <section className="border-t border-hairline pt-10">
          <h2 className="text-h3 font-bold">{general.treatmentDiscountTitle}</h2>
          <p className="muted measure mt-3 text-body">{general.treatmentDiscountText}</p>
          {general.note && <p className="muted mt-6 text-micro">{general.note}</p>}
        </section>
      </div>
    </>
  )
}
