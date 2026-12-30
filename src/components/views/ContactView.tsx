import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react'
import ContactForm from '../ContactForm'
import Map from '../Map'
import RevealLines from '../RevealLines'
import TideLine from '../TideLine'
import WaveDivider from '../WaveDivider'
import { CLINIC, clinicHours } from '../../data/clinic'

const COPY = {
  lt: {
    anchor: 'kontaktai',
    title: 'Kontaktai',
    lead: 'Registruokitės vizitui telefonu, el. paštu arba užpildykite formą – susisieksime artimiausiu metu.',
    hours: 'Darbo laikas', call: 'Skambinti', email: 'El. laiškas', route: 'Maršrutas',
    write: 'Parašykite mums', map: 'Bangų klinikos žemėlapis',
    note: 'Jei turite klausimų dėl kainų ar gydymo plano – mielai pakonsultuosime.',
    prices: 'Peržiūrėti kainas', pricesTo: '/kainos',
  },
  lv: {
    anchor: 'kontakti',
    title: 'Kontakti',
    lead: 'Pierakstieties vizītei pa tālruni, e-pastu vai aizpildiet veidlapu – sazināsimies tuvākajā laikā.',
    hours: 'Darba laiks', call: 'Zvanīt', email: 'E-pasts', route: 'Maršruts',
    write: 'Rakstiet mums', map: 'Bangų klīnikas karte',
    note: 'Ja jums ir jautājumi par cenām vai ārstēšanas plānu – labprāt konsultēsim.',
    prices: 'Apskatīt cenas', pricesTo: '/lv/cenas',
  },
}

export default function ContactView({ lang }: { lang: 'lt' | 'lv' }) {
  const t = COPY[lang]
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.address)}`
  const { hash } = useLocation()
  const formAnchorRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (hash === `#${t.anchor}`) {
      document.getElementById(t.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (hash === '#registracija' || hash === '#contact-form') {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [hash, t.anchor])

  return (
    <>
      {/* Hero. h1 stays the "Kontaktai" heading it has always been — only the
          type treatment changed. */}
      <section className="shell-bg">
        <div className="container-wide pb-section-tight pt-section">
          <div id={t.anchor} className="scroll-mt-28 md:scroll-mt-32" aria-hidden />
          <div className="max-w-3xl">
            <h1 className="text-display font-black">
              <RevealLines lines={[t.title]} />
            </h1>
            <p className="muted measure mt-6 text-lead leading-relaxed">
              {t.lead}
            </p>
          </div>
          <TideLine className="mt-12 max-w-xl" />
        </div>

        {/* Details + form. Asymmetric 5/7: the form is the task, so it gets
            the wider column. */}
        <div className="container-wide grid gap-12 pb-section lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ul className="space-y-4 p-0 text-body">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-tide-text" aria-hidden />
                <span>{CLINIC.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-tide-text" aria-hidden />
                <a className="font-semibold" href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="mt-0.5 shrink-0 text-tide-text" aria-hidden />
                <a className="font-semibold" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>
              </li>
            </ul>

            <div className="mt-10 border-t border-hairline pt-8">
              <h2 className="text-h3 font-bold">{t.hours}</h2>
              <ul className="mt-4 space-y-2 p-0 text-small">
                {clinicHours(lang).map(h => (
                  <li key={h.day} className="flex items-center gap-3">
                    <Clock size={16} className="shrink-0 text-tide-text" aria-hidden />
                    <span className="inline-block w-28">{h.day}:</span>
                    <span className="muted">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`tel:${CLINIC.phone}`} className="btn-ink">
                <Phone size={18} aria-hidden /> {t.call}
              </a>
              <a href={`mailto:${CLINIC.email}`} className="btn-line">
                <Mail size={18} aria-hidden /> {t.email}
              </a>
              <a href={mapsHref} target="_blank" rel="noreferrer" className="btn-line">
                <Navigation size={18} aria-hidden /> {t.route}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div id="registracija" ref={formAnchorRef} className="scroll-mt-28 md:scroll-mt-32" aria-hidden />
            <div className="rounded-image bg-paper p-7 sm:p-10">
              <h2 className="text-h3 font-bold">{t.write}</h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="var(--shell)" to="var(--paper)" />

      <section className="container-wide pb-section pt-section-tight">
        <div aria-label={t.map}>
          <Map />
        </div>

        <div className="mt-12 flex flex-col items-start gap-5 border-t border-hairline pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="measure text-body">
            {t.note}
          </p>
          <Link to={t.pricesTo} className="btn-ink shrink-0">
            {t.prices}
          </Link>
        </div>
      </section>
    </>
  )
}
