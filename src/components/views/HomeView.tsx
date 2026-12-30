import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Link } from 'react-router-dom'

import FAQ from '../FAQ'
import Arrow from '../Arrow'
import CtaPanel from '../CtaPanel'
import AnimatedSection from '../AnimatedSection'
import { CLINIC } from '../../data/clinic'
import ReviewsCarousel from '../ReviewsCarousel'
import type { BlogCard } from '../../data/blogMeta'
import type { ServiceCard } from '../home/ServicesTrack'

import Picture from '../Picture'
import HeroMedia from '../HeroMedia'
import RevealLines from '../RevealLines'
import MagneticLink from '../MagneticLink'
import TideLine from '../TideLine'
import WaveDivider from '../WaveDivider'

/* Imported statically, NOT lazily. renderToString does not wait on suspended
   boundaries, so a lazy ServicesTrack prerendered as its fallback and the
   section heading plus all six service titles were missing from the HTML
   crawlers see. Caught by diffing heading counts against main. */
import ServicesTrack from '../home/ServicesTrack'

// ─── Helpers ──────────────────────────────────────────────────────────────────
export type TeamMember = { name: string; role: string; img: string }

export type HomeContent = {
  h1: string[]; tagline: string; subtitle: string; ctaPhone: string; ctaOnline: string; bullets: string[]
  contactTo: string; heroAlt: string
  team: { title: string; lead: string; members: TeamMember[]; prev: string; next: string }
  services: { title: string; more: string; all: string; to: string; items: ServiceCard[] }
  reviewsTitle: string
  why: { title: string[]; items: { t: string; d: string }[] }
  consult: { kicker: string; title: string; text: string; cta: string }
  blog: { kicker: string; title: string; all: string; allPosts: string; more: string; to: string; posts: BlogCard[]; formatDate: (d: string) => string }
  faq: { title: string; lead: string }
}

type GoogleData = { rating: number | null; user_ratings_total: number | null; reviews_url: string | null }

function Star({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.75l2.95 5.98 6.6.96-4.77 4.65 1.13 6.58L12 18.77 6.09 20.92l1.13-6.58L2.45 9.69l6.6-.96L12 2.75z" />
    </svg>
  )
}

function Check() {
  return (
    <span
      aria-hidden
      className="mt-[0.3em] flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
      style={{ background: 'var(--tide)' }}
    >
      <svg viewBox="0 0 10 10" className="h-2 w-2" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
        <path d="M1.5 5.2 4 7.5 8.5 2.8" />
      </svg>
    </span>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
/* These photos are complete marketing cards: the name, role and
   specialisations are part of the artwork, so they are shown whole and
   uncropped. The name/role below back them up for screen readers. */
/* ─── Team coverflow carousel ─────────────────────────────────────────────────
   Restored from the previous design. The photos in public/team/ are complete
   marketing cards — the name, role and specialisation list are part of the
   artwork — so each one is shown whole at its native 4:5 ratio. Nothing is
   cropped and nothing is laid over it.

   Because the text lives in the image, the name and role are also rendered
   for screen readers only: that information must reach assistive tech and
   search engines, which cannot read pixels.                                  */
function TeamCarousel({ members: TEAM, prev, next }: HomeContent['team']) {
  const [active, setActive] = useState(0)
  const n = TEAM.length
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  const go = useCallback((dir: 1 | -1) => {
    setActive(prev => (prev + dir + n) % n)
  }, [n])

  /* Pause auto-advance off-screen so the spring animations stop running rAF
     while the visitor is scrolling through the rest of the page. */
  useEffect(() => {
    if (!stageRef.current) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    io.observe(stageRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    intervalRef.current = setInterval(() => go(1), 4000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [go, inView])

  const resetTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (!inView) return
    intervalRef.current = setInterval(() => go(1), 4000)
  }

  const handleGo = (dir: 1 | -1) => { go(dir); resetTimer() }
  const handleSelect = (i: number) => { setActive(i); resetTimer() }

  // distance from active (wrap-aware)
  const getDist = (i: number) => {
    let d = i - active
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    return d
  }

  return (
    <div className="relative select-none">
      <div
        ref={stageRef}
        className="relative flex h-[400px] items-center justify-center overflow-hidden lg:h-[600px]"
        style={{ perspective: '1100px' }}
      >
        {TEAM.map((member, i) => {
          const d = getDist(i)
          const abs = Math.abs(d)

          /* Outside the visible ±2 band the card is not drawn — but the team
             grew past five, so from any resting position one member would
             otherwise be missing from the markup entirely. Their name and role
             still have to reach assistive tech and crawlers (see above), so
             the slide degrades to its screen-reader text rather than to null. */
          if (abs > 2) {
            return (
              <span key={member.name} className="sr-only">
                {member.name} — {member.role}
              </span>
            )
          }

          const x = d * 300
          const scale = Math.max(0.65, 1 - abs * 0.17)
          const z = 100 - abs * 35
          const opacity = Math.max(0.35, 1 - abs * 0.28)
          const rotY = -d * 10

          return (
            <m.div
              key={member.name}
              className="absolute"
              style={{ zIndex: z, cursor: abs > 0 ? 'pointer' : 'default' }}
              animate={{ x, scale, opacity, rotateY: rotY }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              onClick={() => abs > 0 && handleSelect(i)}
            >
              <div
                className="overflow-hidden rounded-card transition-shadow duration-mid"
                style={{
                  width: 'clamp(250px, 34vw, 400px)',
                  boxShadow: abs === 0 ? 'var(--shadow-deep)' : 'var(--shadow-lift)',
                  border: `1px solid ${abs === 0 ? 'var(--tide)' : 'var(--hairline)'}`,
                }}
              >
                {/* 4:5 is the photos' native ratio, so the whole card shows. */}
                <div className="relative aspect-[4/5] bg-paper">
                  <Picture
                    src={member.img}
                    alt={member.name}
                    sizes="(max-width: 640px) 250px, 34vw"
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-contain"
                  />
                  <span className="sr-only">{member.name} — {member.role}</span>
                </div>
              </div>
            </m.div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-6">
        <button
          onClick={() => handleGo(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-pill border border-hairline-strong text-ink transition-colors duration-fast hover:bg-shell"
          aria-label={prev}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M15 18l-6-6 6-6"/></svg>
        </button>

        <div className="flex items-center gap-2">
          {TEAM.map((member, i) => (
            <button
              key={member.name}
              onClick={() => handleSelect(i)}
              className="flex h-6 min-w-6 items-center justify-center"
              aria-label={member.name}
              aria-current={i === active}
            >
              <span
                className="block h-[7px] rounded-pill transition-all duration-mid"
                style={{
                  width: i === active ? 20 : 7,
                  background: i === active ? 'var(--tide)' : 'var(--hairline-strong)',
                }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => handleGo(1)}
          className="flex h-11 w-11 items-center justify-center rounded-pill border border-hairline-strong text-ink transition-colors duration-fast hover:bg-shell"
          aria-label={next}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  )
}

/* ─── Blog card ───────────────────────────────────────────────────────────────
   A real surface instead of bare text on the shell background: white paper,
   hairline edge, the cover photo inset so the wave-mask corner still reads.
   The CTA is pushed to the bottom with mt-auto and sits above a hairline rule,
   so it lines up card-to-card however long the title or excerpt runs. */
function PostCard({
  post,
  blog,
  featured = false,
}: {
  post: BlogCard
  blog: HomeContent['blog']
  featured?: boolean
}) {
  return (
    <Link
      to={`${blog.to}/${post.slug}`}
      className="card-flat group flex h-full flex-col p-3 sm:p-4"
    >
      <div
        className={`mask-zoom wave-mask overflow-hidden bg-shell ${
          featured
            ? /* On lg the featured card is as tall as the stacked pair beside
                 it. Letting the photo take the slack keeps the extra height out
                 of the text block, which otherwise opened a dead gap above the
                 CTA. Below lg nothing forces the height, so the ratio rules. */
              'aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:flex-1'
            : 'shrink-0 aspect-[16/9]'
        }`}
      >
        <Picture
          src={post.coverImage}
          alt={post.title}
          sizes="(max-width: 1023px) 100vw, (max-width: 1400px) 50vw, 44rem"
          className="block h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
      </div>

      <div className={`flex flex-col px-1 pt-5 sm:px-2 ${featured ? 'shrink-0' : 'flex-1'}`}>
        <p className="muted text-micro">{blog.formatDate(post.date)}</p>
        <h3 className={`mt-2 font-bold leading-snug ${featured ? 'text-h2' : 'text-h3'}`}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className={`muted measure mt-2 text-small leading-relaxed ${
            featured ? 'clamp-3' : 'clamp-2'
          }`}>{post.excerpt}</p>
        )}
        <span aria-hidden className="h-5 shrink-0" />
        <span className="mt-auto flex items-center gap-2 border-t border-hairline pt-4 text-small font-bold text-tide-text">
          {blog.more}
          <Arrow />
        </span>
      </div>
    </Link>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomeView({ c }: { c: HomeContent }) {
  const [google, setGoogle] = useState<GoogleData>({ rating: null, user_ratings_total: null, reviews_url: null })

  useEffect(() => {
    fetch('/api/reviews')
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d?.rating) setGoogle({ rating: d.rating, user_ratings_total: d.user_ratings_total, reviews_url: d.reviews_url }) })
      .catch(() => {})
  }, [])

  const WHY_IMAGES = ['/kodel-verta-1.webp', '/kodel-verta-2.webp', '/kodel-verta-3.webp']

  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════════════════
          Asymmetric 7/5 split. The headline reveals line by line from under
          its own mask (pure CSS, so it runs on the first frame), while the
          LCP poster paints immediately and is never animated. */}
      <section className="container-wide grid items-center gap-12 pb-section-tight pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-20">
        <div className="lg:col-span-7">
          <h1 className="text-display font-black">
            <RevealLines lines={c.h1} />
          </h1>

          <p
            className="mt-6 text-lead font-semibold text-tide-text reveal-line"
            style={{ ['--reveal-delay' as string]: '300ms' }}
          >
            <span>{c.tagline}</span>
          </p>

          <p className="muted measure mt-5 text-body leading-relaxed">
            {c.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticLink href={`tel:${CLINIC.phone}`} className="btn-ink">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.4 2.11 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16z"/>
              </svg>
              {c.ctaPhone}
            </MagneticLink>

            <Link to={c.contactTo} className="btn-line">
              {c.ctaOnline}
            </Link>
          </div>

          <ul className="mt-9 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
            {c.bullets.map((b, i) => (
              <li key={i} className="muted flex items-start gap-3 text-small font-medium">
                <Check />
                {b}
              </li>
            ))}
          </ul>

          {/* Google badge. Space is reserved so the live rating cannot shift
              the layout when it arrives. */}
          <div className="mt-8 min-h-[3rem]">
            {google.rating && (
              <a
                href={google.reviews_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-pill border border-hairline px-4 py-2.5 transition-colors duration-fast hover:border-hairline-strong"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="font-bold text-small">{google.rating.toFixed(1)}</span>
                <span className="flex gap-0.5 text-tide-text">{[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5"/>)}</span>
                {google.user_ratings_total && <span className="muted text-small">({google.user_ratings_total})</span>}
              </a>
            )}
          </div>
        </div>

        {/* Media column. The wave mask is the curved clip; the image inside
            scales on hover without the mask itself moving. */}
        <div className="lg:col-span-5">
          <div className="mask-zoom wave-mask overflow-hidden bg-shell">
            <HeroMedia alt={c.heroAlt} className="aspect-[4/5] w-full" />
          </div>
          <TideLine className="mt-2" />
        </div>
      </section>

      <WaveDivider from="var(--paper)" to="var(--shell)" />

      {/* ══ TEAM ══════════════════════════════════════════════════════════ */}
      <section className="shell-bg pb-section">
        <div className="container-wide">
          <AnimatedSection as="div" className="max-w-2xl pb-12">
            <h2 className="text-h2 font-extrabold">
              {c.team.title}
            </h2>
            <p className="muted mt-4 text-body">
              {c.team.lead}
            </p>
          </AnimatedSection>
          <TeamCarousel {...c.team} />
        </div>
      </section>

      <WaveDivider from="var(--shell)" to="var(--paper)" mirror />

      {/* ══ POPULAR SERVICES ══════════════════════════════════════════════ */}
      <section className="pb-section pt-section-tight">
        <ServicesTrack
            items={c.services.items}
            readMoreLabel={c.services.more}
            heading={
              <h2 className="max-w-2xl text-h2 font-extrabold">
                {c.services.title}
              </h2>
            }
        />

        <div className="container-wide mt-8 flex justify-start">
          <MagneticLink to={c.services.to} className="btn-ink">
            {c.services.all}
            <Arrow />
          </MagneticLink>
        </div>
      </section>

      {/* ══ REVIEWS — the one dark section, for rhythm ═════════════════════ */}
      <section className="on-ink py-section">
        <div className="container-wide pb-10">
          <AnimatedSection as="div" className="max-w-2xl">
            <h2 className="text-h2 font-extrabold">
              {c.reviewsTitle}
            </h2>
          </AnimatedSection>
        </div>
        <div className="no-x-scroll pan-y">
          <ReviewsCarousel hideTitle />
        </div>
      </section>

      {/* ══ WHY CHOOSE ════════════════════════════════════════════════════ */}
      <section className="cv-auto py-section">
        <div className="container-wide">
          <AnimatedSection as="div" className="max-w-2xl pb-12">
            <h2 className="text-h2 font-extrabold">
              {c.why.title[0]}<br />{c.why.title[1]}
            </h2>
          </AnimatedSection>

          {/* Asymmetric: the first card runs tall and wide, the other two
              stack beside it. Not three equal tiles in a row. */}
          <div className="grid gap-8 lg:grid-cols-12">
            {c.why.items.map((f, i) => (
              <AnimatedSection
                as="div"
                key={i}
                delay={i * 0.08}
                className={i === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'}
              >
                <article className="group h-full">
                  <div
                    className={`mask-zoom wave-mask overflow-hidden bg-shell ${
                      i === 0 ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[16/9]'
                    }`}
                  >
                    <Picture
                      src={WHY_IMAGES[i]}
                      alt={f.t}
                      sizes="(max-width: 1023px) 100vw, (max-width: 1400px) 50vw, 44rem"
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className={`mt-5 font-bold ${i === 0 ? 'text-h2' : 'text-h3'}`}>{f.t}</h3>
                  <p className="muted measure mt-2 text-body leading-relaxed">{f.d}</p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FREE CONSULTATION CTA ═════════════════════════════════════════ */}
      <section className="cv-auto pb-section">
        <div className="container-wide">
          <AnimatedSection as="div" className="">
            <CtaPanel {...c.consult} />
          </AnimatedSection>
        </div>
      </section>

      <WaveDivider from="var(--paper)" to="var(--shell)" crest />

      {/* ══ BLOG PREVIEW ══════════════════════════════════════════════════
          Featured-first: the newest post runs large, the next two sit beside
          it. Replaces three identical cards. */}
      <section className="shell-bg cv-auto pb-section">
        <div className="container-wide">
          <AnimatedSection as="div" className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-micro font-semibold text-tide-text">
                {c.blog.kicker}
              </p>
              <h2 className="mt-3 text-h2 font-extrabold">
                {c.blog.title}
              </h2>
            </div>
            <Link to={c.blog.to} className="inline-flex shrink-0 items-center gap-2 text-small font-bold text-tide-text">
              {c.blog.all}
              <Arrow />
            </Link>
          </AnimatedSection>

          {/* 7/5 split: the featured post beside a stacked pair. The pair's
              column is grid-rows-2 so both halves add up to exactly the
              featured card's height and every "Skaityti daugiau" rule lands
              on a shared baseline. */}
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <AnimatedSection as="div" className="lg:col-span-7">
              <PostCard post={c.blog.posts[0]} blog={c.blog} featured />
            </AnimatedSection>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2 lg:gap-8">
              {c.blog.posts.slice(1, 3).map((post, i) => (
                <AnimatedSection as="div" key={post.slug} delay={(i + 1) * 0.08} className="min-h-0">
                  <PostCard post={post} blog={c.blog} />
                </AnimatedSection>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <Link to={c.blog.to} className="btn-line">
              {c.blog.allPosts}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <WaveDivider from="var(--shell)" to="var(--paper)" mirror />

      {/* ══ FAQ ═══════════════════════════════════════════════════════════ */}
      <section className="cv-auto pb-section pt-section-tight">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimatedSection as="div" className="lg:col-span-5">
            <h2 className="text-h2 font-extrabold">
              {c.faq.title}
            </h2>
            <p className="muted mt-5 text-body leading-relaxed">
              {c.faq.lead}
            </p>
          </AnimatedSection>
          <div className="lg:col-span-7">
            <FAQ />
          </div>
        </div>
      </section>
    </>
  )
}
