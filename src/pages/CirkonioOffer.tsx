import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import { CLINIC } from '../data/clinic'
import { Link } from 'react-router-dom'
import ReviewsCarousel from '../components/ReviewsCarousel'

import offers from '../content/offers.json'

// Pasiimam būtent pirmą pasiūlymą (cirkonį)
const cirkonis = (offers as any).offers[0]

const CheckIcon = () => (
  <svg className="w-5 h-5 text-tide-text shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

export default function CirkonioOffer() {
    const container = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut', staggerChildren: 0.06 } },
    }
    const item = {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    }

    // jeigu kažkaip ateityje neliks duomenų – tiesiog guard
    if (!cirkonis) return null

    return (
        <AnimatedSection>
            {/* SEO BŪTENT ŠIAM PUSLAPIUI */}
            <SEO
                title="Cirkonio keramikos vainikėliai Klaipėdoje"
                description="Cirkonio keramikos vainikėliai Klaipėdoje – estetiškas, ilgaamžis ir be metalo sprendimas šypsenai. Ypatingas pasiūlymas Bangų klinikoje."
            />

            <motion.div
                className="container-narrow relative z-10"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                <motion.header className="mb-6" variants={item}>
                    <p className="text-sm text-tide-text font-semibold">
                        Ypatingas pasiūlymas
                    </p>
                    <h1 className="text-h1 font-black text-ink">
                        Cirkonio keramikos vainikėliai Klaipėdoje
                    </h1>
                    <p className="mt-2 muted max-w-2xl">
                        {cirkonis.subtitle ?? cirkonis.intro}
                    </p>
                </motion.header>

                <motion.section
                    variants={item}
                    className="relative overflow-hidden rounded-card ring-1 ring-hairline-strong bg-white mb-10"
                >
                    <div className="pointer-events-none absolute -top-12 -left-10 -z-10 w-72 h-72 rounded-full bg-shell blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-14 -right-12 -z-10 w-72 h-72 rounded-full bg-shell blur-3xl" />

                    <div className="relative grid gap-6 p-6 sm:p-8 md:grid-cols-2 items-stretch">
                        {/* LEFT */}
                        <div className="flex flex-col justify-between">
                            <div className="space-y-3">
                                {cirkonis.label && (
                                    <p className="text-sm text-tide-text font-semibold">
                                        {cirkonis.label}
                                    </p>
                                )}

                                <h2 className="text-h2 font-extrabold text-ink">
                                    {cirkonis.title}
                                </h2>

                                {cirkonis.intro && (
                                    <p className="muted">
                                        {cirkonis.intro}
                                    </p>
                                )}

                                {Array.isArray(cirkonis.bulletsTop) && (
                                    <ul className="muted space-y-1 mt-2">
                                        {cirkonis.bulletsTop.map((t: string, i: number) => (
                                            <li key={i}>• {t}</li>
                                        ))}
                                    </ul>
                                )}

                                {cirkonis.suitableFor && (
                                    <p className="muted mt-3">
                                        {cirkonis.suitableFor}
                                    </p>
                                )}

                                {cirkonis.note && (
                                    <p className="muted text-sm mt-2">
                                        {cirkonis.note}
                                    </p>
                                )}
                            </div>

                            <div className="mt-6 pt-4 border-t border-hairline-strong">
                                {(cirkonis.priceNow || cirkonis.priceWas) && (
                                    <>
                                        <div className="text-sm muted">Dabar tik</div>
                                        <div className="flex items-baseline gap-3 mt-1">
                                            {cirkonis.priceNow && (
                                                <span className="text-3xl sm:text-4xl font-extrabold text-ink">
                                                    {cirkonis.priceNow}&nbsp;€
                                                </span>
                                            )}
                                            {cirkonis.priceWas && (
                                                <span className="muted line-through">
                                                    {cirkonis.priceWas}&nbsp;€
                                                </span>
                                            )}
                                        </div>
                                    </>
                                )}

                                <div className="flex flex-wrap gap-3 mt-4">
                                    <a
                                        href={`tel:${CLINIC.phone}`}
                                        className="btn-ink"
                                    >
                                        Skambinti: {CLINIC.phone}
                                    </a>
                                    <Link
                                        to="/kontaktai#registracija"
                                        className="btn-ink"
                                    >
                                        Registruotis konsultacijai
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT – tas pats plakatas kaip liste */}
                        <div className="flex items-center justify-center md:pl-4">
                            <div
                                className="w-full h-full flex items-center justify-center"
                                style={{ minHeight: 220, height: '100%' }}
                                aria-hidden="true"
                            >
                                <img
                                    src="/poster.png"
                                    alt={cirkonis.title || 'Pasiūlymas'}
                                    decoding="async"
                                    loading="eager"
                                    draggable={false}
                                    className="block select-none mx-auto"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        maxHeight: '60vh',
                                        objectFit: 'contain',
                                        borderRadius: 12,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* ═══════════════════════════════════════════════════════════════
                    DOCTOR CTA
                ══════════════════════════════════════════════════════════════════ */}
                <motion.div className="mt-8 mb-12" variants={item}>
                  <div className="bg-white rounded-image border border-hairline-strong overflow-hidden">
                    <div className="grid lg:grid-cols-[5fr_4fr] gap-0 items-stretch">
                      {/* Left: content */}
                      <div className="p-6 sm:p-8 lg:p-10">
                        <h2 className="text-h2 font-extrabold text-ink mb-4">
                          Kviečiame registruotis konsultacijai Bangų klinikoje
                        </h2>
                        <p className="muted leading-relaxed mb-4">
                          Jeigu turite klausimų ar norite sužinoti daugiau apie gydymo galimybes, kviečiame registruotis konsultacijai Bangų odontologijos klinikoje. Vizito metu įvertinsime Jūsų burnos būklę, atsakysime į rūpimus klausimus ir padėsime suprasti visą gydymo eigą.
                        </p>
                        <p className="muted leading-relaxed mb-6">
                          Bangų odontologijos klinikoje siekiame, kad kiekvienas pacientas jaustųsi užtikrintai – nuo pirmosios konsultacijos iki galutinio rezultato. Registruokitės ir ženkite pirmą žingsnį link sveikos šypsenos.
                        </p>
                        <div className="bg-shell rounded-card p-5 border border-hairline-strong mb-8">
                          <p className="font-semibold text-ink mb-3">Konsultacijos metu:</p>
                          <ul className="space-y-2 muted">
                            {[
                              'atliekamas išsamus klinikinis įvertinimas',
                              'aptariami galimi gydymo metodai',
                              'paaiškinami procedūros etapai ir terminai',
                              'sudaromas individualus gydymo planas',
                            ].map((t, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="mt-1"><CheckIcon /></span>
                                <span className="leading-relaxed">{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          to="/kontaktai"
                          className="btn-ink"
                        >
                          Registruotis vizitui
                        </Link>
                      </div>
                      {/* Right: doctor photo */}
                      <div className="relative bg-paper">
                        <img
                          src="/team/Donatas_light.jpg"
                          alt="Bangų odontologijos klinikos gydytojas"
                          className="w-full lg:absolute lg:inset-0 lg:h-full object-contain"
                        loading="lazy"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,white_0%,transparent_15%)] hidden lg:block" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* ═══════════════════════════════════════════════════════════════
                    REVIEWS
                ══════════════════════════════════════════════════════════════════ */}
                <motion.div className="mb-10 no-x-scroll pan-y" variants={item}>
                  <ReviewsCarousel />
                </motion.div>

                <motion.div variants={item} className="mt-4">
                    <Link
                        to="/ypatingi-pasiulymai"
                        className="text-sm text-tide-text hover:text-ink underline-offset-4 hover:underline"
                    >
                        ← Grįžti į visus ypatingus pasiūlymus
                    </Link>
                </motion.div>

            </motion.div>
        </AnimatedSection>
    )
}
