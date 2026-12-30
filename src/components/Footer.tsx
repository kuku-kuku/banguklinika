import { CLINIC, clinicHours } from '../data/clinic'
import { Link, useLocation } from 'react-router-dom'
import React, { useEffect, useState } from 'react'

function getHeaderOffset(): number {
  const sticky = document.querySelector('header.sticky') as HTMLElement | null
  return sticky ? sticky.getBoundingClientRect().height : 0
}

function scrollToWithOffset(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const y = window.scrollY + rect.top - (getHeaderOffset() + 12)
  window.scrollTo({ top: y, behavior: 'smooth' })
}

function findFormEl(): HTMLElement | null {
  return (
    document.getElementById('registracija') ||
    document.getElementById('contact-form') ||
    (document.querySelector('[data-contact-form]') as HTMLElement | null)
  )
}

function robustScrollToForm() {
  const hit = () => {
    const el = findFormEl()
    if (el) { scrollToWithOffset(el); return true }
    return false
  }
  if (hit()) return
  let tries = 0
  const timer = setInterval(() => {
    tries++
    if (hit() || tries >= 30) clearInterval(timer)
  }, 200)
}

type ServiceItem = { label: string; to: string }
type ServiceGroup = { heading: string; items: ServiceItem[] }

const SERVICE_GROUPS_LT: ServiceGroup[] = [
  {
    heading: 'Profilaktika',
    items: [
      { label: 'Burnos higiena', to: '/paslaugos/burnos-higiena' },
      { label: 'Dantų balinimas', to: '/paslaugos/dantu-balinimas' },
      { label: 'Vaikų odontologija', to: '/paslaugos/vaiku-odontologija' },
    ],
  },
  {
    heading: 'Gydymas',
    items: [
      { label: 'Dantų plombavimas', to: '/paslaugos/dantu-plombavimas' },
      { label: 'Estetinis plombavimas', to: '/paslaugos/estetinis-plombavimas' },
      { label: 'Endodontinis gydymas', to: '/paslaugos/endodontinis-gydymas' },
    ],
  },
  {
    heading: 'Chirurgija ir implantai',
    items: [
      { label: 'Burnos chirurgija', to: '/paslaugos/burnos-chirurgija' },
      { label: 'Dantų traukimas', to: '/paslaugos/dantu-traukimas' },
      { label: 'Dantų implantacija', to: '/paslaugos/dantu-implantacija' },
    ],
  },
  {
    heading: 'Protezavimas',
    items: [
      { label: 'Dantų protezavimas', to: '/paslaugos/dantu-protezavimas' },
      { label: 'Dantų tiesinimas', to: '/paslaugos/dantu-tiesinimas' },
      { label: 'Dantų taisymas / gydymas', to: '/paslaugos/dantu-taisymas-gydymas' },
    ],
  },
]

const SERVICE_GROUPS_LV: ServiceGroup[] = [
  {
    heading: 'Profilaktika',
    items: [
      { label: 'Mutes higiēna',                to: '/lv/pakalpojumi/mutes-higiena' },
      { label: 'Zobu balināšana',              to: '/lv/pakalpojumi/zobu-balinesana' },
      { label: 'Bērnu zobārstniecība',         to: '/lv/pakalpojumi/bernu-odontologija' },
    ],
  },
  {
    heading: 'Ārstniecība',
    items: [
      { label: 'Zobu plombēšana',              to: '/lv/pakalpojumi/zobu-plombana' },
      { label: 'Estētiskā plombēšana',         to: '/lv/pakalpojumi/estetiska-plombana' },
      { label: 'Endodontija',                  to: '/lv/pakalpojumi/endodontija' },
      { label: 'Terapeitiskā ārstēšana',       to: '/lv/pakalpojumi/terapeitiska-arstesana' },
    ],
  },
  {
    heading: 'Ķirurģija un implanti',
    items: [
      { label: 'Zobu implantācija',            to: '/lv/pakalpojumi/zobu-implantacija' },
      { label: 'Mutes ķirurģija',              to: '/lv/pakalpojumi/mutes-hirurgija' },
      { label: 'Zobu ekstrakcija',             to: '/lv/pakalpojumi/zobu-ekstrakcija' },
    ],
  },
  {
    heading: 'Protezēšana',
    items: [
      { label: 'Zobu protezēšana',             to: '/lv/pakalpojumi/zobu-protezesana' },
      { label: 'Zobu kronīši',                 to: '/lv/pakalpojumi/zobu-kroniti' },
      { label: 'Zobu izlīdzināšana',           to: '/lv/pakalpojumi/zobu-izlinesana' },
    ],
  },
]
const TZ = 'Europe/Vilnius'

const schedule = [
  { dow: 1, open: '09:00', close: '18:00' },
  { dow: 2, open: '09:00', close: '18:00' },
  { dow: 3, open: '09:00', close: '18:00' },
  { dow: 4, open: '09:00', close: '18:00' },
  { dow: 5, open: '09:00', close: '16:00' },
]

function getNowVilnius() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  }).formatToParts(new Date())

  const get = (type: string) =>
    parts.find(p => p.type === type)?.value ?? ''

  const weekdayMap: Record<string, number> = {
    Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7,
  }

  return {
    dow: weekdayMap[get('weekday')],
    hour: Number(get('hour')),
    minute: Number(get('minute')),
  }
}

function toMinutes(time: string) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

function formatNextOpenText(isLv: boolean, nextDow: number, time: string) {
  const dayNamesLT: Record<number, string> = {
    1: 'pirmadienį', 2: 'antradienį', 3: 'trečiadienį', 4: 'ketvirtadienį',
    5: 'penktadienį', 6: 'šeštadienį', 7: 'sekmadienį',
  }

  const dayNamesLV: Record<number, string> = {
    1: 'pirmdien', 2: 'otrdien', 3: 'trešdien', 4: 'ceturtdien',
    5: 'piektdien', 6: 'sestdien', 7: 'svētdien',
  }

  const dayWord = isLv ? dayNamesLV[nextDow] : dayNamesLT[nextDow]
  return isLv ? `Atvērsies ${dayWord} ${time}` : `Atsidarys ${dayWord} ${time}`
}

function getClinicStatus(isLv: boolean) {
  const now = getNowVilnius()
  const today = schedule.find(d => d.dow === now.dow)
  const nowMinutes = now.hour * 60 + now.minute

  const closedNowText = isLv ? 'Šobrīd nestrādājam.' : 'Šiuo metu nedirbame.'
  const openUntilText = (time: string) => (isLv ? `Strādājam līdz ${time}` : `Dirbame iki ${time}`)
  const opensAtTodayText = (time: string) => (isLv ? `Atvērsies ${time}` : `Atsidarys ${time}`)

  const getNextWorkingDay = () => {
    const next = schedule.find(d => d.dow > now.dow) || schedule[0]
    return next
  }

  if (!today) {
    const next = getNextWorkingDay()
    return `${closedNowText} ${formatNextOpenText(isLv, next.dow, next.open)}`
  }

  const open = toMinutes(today.open)
  const close = toMinutes(today.close)

  if (nowMinutes >= open && nowMinutes < close) {
    return openUntilText(today.close)
  }

  if (nowMinutes < open) {
    return opensAtTodayText(today.open)
  }

  const next = getNextWorkingDay()
  return `${closedNowText} ${formatNextOpenText(isLv, next.dow, next.open)}`
}

const NAV = {
  lt: [
    { to: '/apie', label: 'Apie mus' },
    { to: '/paslaugos', label: 'Paslaugos' },
    { to: '/kainos', label: 'Kainos' },
    { to: '/ypatingi-pasiulymai', label: 'Ypatingi pasiūlymai' },
    { to: '/musu-darbai', label: 'Mūsų darbai' },
    { to: '/straipsniai', label: 'Straipsniai' },
    { to: '/draugai', label: 'Draugai' },
    { to: '/kontaktai', label: 'Kontaktai' },
  ],
  lv: [
    { to: '/lv/par-mums', label: 'Par mums' },
    { to: '/lv/pakalpojumi', label: 'Pakalpojumi' },
    { to: '/lv/cenas', label: 'Cenas' },
    { to: '/lv/ipasi-piedavajumi', label: 'Īpašie piedāvājumi' },
    { to: '/lv/musu-darbi', label: 'Mūsu darbi' },
    { to: '/lv/raksti', label: 'Raksti' },
    { to: '/lv/kontakti', label: 'Kontakti' },
  ],
}

const LEGAL_LINKS = {
  lt: [
    { to: '/privatumo-politika', label: 'Privatumo politika' },
    { to: '/slapuku-politika', label: 'Slapukų politika' },
    { to: '/taisykles', label: 'Klinikos taisyklės' },
  ],
  lv: [
    { to: '/lv/privatuma-politika', label: 'Privātuma politika' },
    { to: '/lv/sikdatnu-politika', label: 'Sīkdatņu politika' },
    { to: '/lv/noteikumi', label: 'Klīnikas noteikumi' },
  ],
}

/** +37067191399 → +370 671 91399 */
const prettyPhone = CLINIC.phone.replace(/^(\+370)(\d{3})(\d{5})$/, '$1 $2 $3')

export default function Footer() {
  const { pathname, hash } = useLocation()
  const isLv = pathname.startsWith('/lv')
  const lang = isLv ? 'lv' : 'lt'
  const contactPath = isLv ? '/lv/kontakti' : '/kontaktai'
  const onContactPage = pathname.replace(/\/$/, '') === contactPath

  /* Būsena priklauso nuo laiko, todėl skaičiuojama tik naršyklėje: kitaip į
     iš anksto sugeneruotą HTML įsirašytų generavimo momento tekstas. */
  const [status, setStatus] = useState('')
  useEffect(() => {
    const update = () => setStatus(getClinicStatus(isLv))
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [isLv])

  useEffect(() => {
    if (onContactPage && (hash === '#registracija' || hash === '#contact-form')) robustScrollToForm()
  }, [onContactPage, hash])

  const handleRegistrationClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    if (!onContactPage) return
    e.preventDefault()
    robustScrollToForm()
  }

  return (
    <footer className="footer-dark">
      <div className="container-wide pb-12 pt-8 lg:pb-16 lg:pt-10">
        {/* Kontaktai – tai, ko poraštėje ieškoma dažniausiai */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          <div className="md:col-span-2 lg:col-span-4">
            <Link to={isLv ? '/lv' : '/'} aria-label={isLv ? 'Bangų klīnika – sākums' : 'Bangų klinika – pradžia'} className="inline-block">
              <img src="/Asset 64.svg" width={862} height={289} alt="" className="h-16 w-auto lg:h-20" draggable={false} />
            </Link>
            <p className="mt-4 text-small text-[var(--text-mute-on-ink)]">
              {isLv ? 'Moderna zobārstniecība Klaipēdas centrā.' : 'Moderni odontologija Klaipėdos centre.'}
            </p>
          </div>

          <div className="lg:col-span-4">
            <h2 className="footer-heading">{isLv ? 'Kontakti' : 'Kontaktai'}</h2>
            <a href={`tel:${CLINIC.phone}`} className="footer-link mt-3 text-h3 font-bold tabular-nums">{prettyPhone}</a>
            <br />
            <a href={`mailto:${CLINIC.email}`} className="footer-link text-body">{CLINIC.email}</a>
            <br />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.address)}`}
              target="_blank"
              rel="noreferrer"
              className="footer-link text-body"
            >
              {CLINIC.address}
            </a>
          </div>

          <div className="lg:col-span-4">
            <h2 className="footer-heading">{isLv ? 'Darba laiks' : 'Darbo laikas'}</h2>
            <dl className="mt-4 grid max-w-[16rem] grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-body">
              {clinicHours(lang).map((h) => (
                <React.Fragment key={h.day}>
                  <dt className="text-[var(--text-mute-on-ink)]">{h.day}</dt>
                  <dd className="tabular-nums">{h.time}</dd>
                </React.Fragment>
              ))}
            </dl>
            <p className="mt-3 min-h-[1.5rem] text-small font-semibold text-tide-bright">{status}</p>
            <Link to={`${contactPath}#registracija`} onClick={handleRegistrationClick} className="btn-paper mt-4">
              {isLv ? 'Reģistrācija tiešsaistē' : 'Registracija internetu'}
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-12 lg:gap-x-8">
          <nav aria-label={isLv ? 'Kājenes navigācija' : 'Poraštės navigacija'} className="lg:col-span-4">
            <h2 className="footer-heading">{isLv ? 'Klīnika' : 'Klinika'}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 p-0 text-small">
              {NAV[lang].map((l) => (
                <li key={l.to}><Link to={l.to} className="footer-link">{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-8 lg:grid-cols-4">
            {(isLv ? SERVICE_GROUPS_LV : SERVICE_GROUPS_LT).map((g) => (
              <div key={g.heading}>
                <h2 className="footer-heading">{g.heading}</h2>
                <ul className="mt-3 space-y-1 p-0 text-small">
                  {g.items.map((s) => (
                    <li key={s.to}><Link to={s.to} className="footer-link">{s.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-wide flex flex-col gap-3 py-6 text-micro text-[var(--text-mute-on-ink)] lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 p-0">
            {LEGAL_LINKS[lang].map((l) => (
              <li key={l.to}><Link to={l.to} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
          <p>
            © {new Date().getFullYear()} {isLv ? 'Bangų klīnika. Visas tiesības aizsargātas.' : 'Bangų klinika. Visos teisės saugomos.'}
          </p>
          <p>
            {isLv ? 'Izveidots ar mīlestību' : 'Sukurta su meile'} •{' '}
            <a href="https://beneta.lt" target="_blank" rel="noopener noreferrer" className="footer-link underline underline-offset-2">Beneta</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
