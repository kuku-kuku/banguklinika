import { CLINIC } from '../data/clinic'
import { useLang } from '../context/LanguageContext'
import Arrow from './Arrow'
import MagneticLink from './MagneticLink'
import Picture from './Picture'

/** Tamsus registracijos blokas su klinikos nuotrauka. */
export default function CtaPanel({ kicker, title, text, cta, call = false }: {
  kicker?: string; title: string; text: string; cta: string; call?: boolean
}) {
  const isLv = useLang() === 'lv'
  return (
    <div className="relative overflow-hidden rounded-image">
      <div className="absolute inset-0">
        <Picture src="/hero.webp" alt="" sizes="100vw" className="block h-full w-full"
          imgClassName="h-full w-full object-cover object-right" draggable={false} />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(100deg, var(--ink) 0%, var(--ink) 42%, rgb(31 36 39 / 0.72) 62%, transparent 100%)' }} />
      </div>
      <div className="on-ink relative max-w-2xl bg-transparent px-7 py-12 sm:px-12 lg:py-20">
        {kicker && <p className="mb-4 text-micro font-semibold text-tide-bright">{kicker}</p>}
        <h2 className="text-h2 font-black">{title}</h2>
        <p className="mt-4 text-lead" style={{ color: 'var(--text-mute-on-ink)' }}>{text}</p>
        <div className="flex flex-wrap gap-3 pt-8">
          <MagneticLink to={isLv ? '/lv/kontakti#registracija' : '/kontaktai#registracija'} className="btn-paper">
            {cta}
            <Arrow />
          </MagneticLink>
          {call && (
            <a href={`tel:${CLINIC.phone}`} className="btn-line-ink">{isLv ? 'Zvanīt' : 'Skambinti'}</a>
          )}
        </div>
      </div>
    </div>
  )
}
