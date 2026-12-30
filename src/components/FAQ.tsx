// src/components/FAQ.tsx
import { useLang } from '../context/LanguageContext'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const QA_LT = [
  { q: 'Ar balinimas saugus?', a: 'Taip, taikant klinikinius protokolus ir individualią priežiūrą – procedūra saugi.' },
  { q: 'Ar dedame Straumann implantus?', a: 'Taip, dirbame su Straumann® ir Neodent® sistemomis.' },
  { q: 'Ar darote CEREC vainikėlius per 1 vizitą?', a: 'Taip, daugeliu atvejų vainikėlis ar įklotas pagaminamas tą pačią dieną.' },
]

const QA_LV = [
  { q: 'Vai balināšana ir droša?', a: 'Jā, izmantojot klīniskos protokolus un individuālu uzraudzību, procedūra ir droša.' },
  { q: 'Vai jūs izmantojat Straumann implantus?', a: 'Jā, mēs strādājam ar Straumann® un Neodent® sistēmām.' },
  { q: 'Vai jūs izgatavojat CEREC vainagus 1 vizītes laikā?', a: 'Jā, vairumā gadījumu vainags vai uzliktnis tiek izgatavots tajā pašā dienā.' },
]

export default function FAQ() {
  const QA = useLang() === 'lv' ? QA_LV : QA_LT
  return (
    <div className="space-y-3">
      {QA.map((item, i) => (
        <Row key={i} q={item.q} a={item.a} />
      ))}
    </div>
  )
}

function Row({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  const [height, setHeight] = useState(0)
  const innerRef = useRef<HTMLDivElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const roRef = useRef<ResizeObserver | null>(null)

  // Išmatuojam aukštį kai atsiveria / keičiasi turinys
  useLayoutEffect(() => {
    const el = innerRef.current
    if (!el) return
    const h = el.scrollHeight
    setHeight(open ? h : 0)
  }, [open, q, a])

  // Reaguojam į turinio/perlūžių pokyčius, kai atidaryta
  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    if (roRef.current) roRef.current.disconnect()
    roRef.current = new ResizeObserver(() => {
      if (!open) return
      setHeight(el.scrollHeight)
    })
    roRef.current.observe(el)
    return () => roRef.current?.disconnect()
  }, [open])

  // mažiau jank: privertžiam naršyklę atlikti tik height perėjimą
  const transitionStyle: React.CSSProperties = { transition: 'height 300ms ease' }

  const ctrlId = q.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="rounded-card border border-hairline-strong bg-paper">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between text-left px-5 py-4 font-semibold"
        aria-expanded={open}
        aria-controls={ctrlId}
      >
        <span>{q}</span>
        <span
          className={`ml-3 inline-block select-none transition-transform duration-300 will-change-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
        </span>
      </button>

      {/* Išorinis „aukščio“ konteineris – animuojam tik height */}
      <div
        ref={wrapperRef}
        id={ctrlId}
        style={{ height, ...transitionStyle }}
        className="overflow-hidden"
        aria-hidden={!open}
        role="region"
      >
        {/* Vidinis natūralaus aukščio blokas (matuojamas) */}
        <div ref={innerRef} className="muted px-5 pb-5 text-body">
          {a}
        </div>
      </div>
    </div>
  )
}
