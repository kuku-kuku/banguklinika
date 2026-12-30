import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection'
import Arrow from '../Arrow'
import RevealLines from '../RevealLines'
import TideLine from '../TideLine'
import WaveDivider from '../WaveDivider'
import ServicePreview, { type PreviewItem } from '../ServicePreview'
import { TableOfContents } from '../TableOfContents'
import type { ServiceEntry, ServiceGroup } from '../../data/serviceCatalog'

/* ─── Card ────────────────────────────────────────────────────────────────────
   The hover
   state is where the life is: the card lifts, a turquoise wedge wipes in from
   the bottom-left — the same corner the wave-mask cuts elsewhere — and the
   arrow steps right. All of it is transform/opacity, so nothing re-lays-out. */
function ServiceCard({
  svc,
  onEnter,
  onLeave,
}: {
  svc: ServiceEntry
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <Link
      to={svc.to}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className="card-flat group relative flex h-full flex-col overflow-hidden p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-tide-text"
    >
      {/* Decorative wedge. scale-x only, origin bottom-left, so it sweeps. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-px -left-px h-20 w-20 origin-bottom-left scale-0 rounded-bl-card bg-tide/10 transition-transform duration-mid ease-out-soft group-hover:scale-100"
      />

      <img
        src="/Asset 53@2x.png"
        alt=""
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 select-none opacity-[0.16] transition-opacity duration-mid group-hover:opacity-[0.3]"
      />

      <div className="relative z-10 flex h-full flex-col">
        <h3 className="text-body font-bold leading-snug transition-colors duration-fast group-hover:text-tide-text">
          {svc.title}
        </h3>

        <span aria-hidden className="mt-auto pt-5 text-tide-text">
          <Arrow />
        </span>
      </div>
    </Link>
  )
}

/* ─── Group ───────────────────────────────────────────────────────────────── */
function Group({
  group,
  onEnter,
  onLeave,
}: {
  group: ServiceGroup
  onEnter: (item: PreviewItem) => void
  onLeave: () => void
}) {
  return (
    <section className="scroll-mt-36 2xl:scroll-mt-24" id={group.id}>
      <header className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-h3 font-extrabold">{group.title}</h2>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {group.services.map((s, i) => (
          /* AnimatedSection, not a motion component: it shares the one
             observer in src/lib/reveal.ts, where per-group useInView would
             have added eight more, and keeps the grid off the framer-motion
             runtime. The hidden state is CSS scoped under html.js, so it is
             also correct without JS — not merely stripped by the prerenderer
             the way an inline opacity:0 is. */
          <AnimatedSection as="div" key={s.id} delay={Math.min(i, 7) * 0.05} className="h-full">
            <ServiceCard
              svc={s}
              onEnter={() => onEnter({ title: s.title, image: group.image })}
              onLeave={onLeave}
            />
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}

type Copy = { kicker: string; title: string; lead: string; toc: string; book: string; bookTo: string }

export default function ServicesView({ groups, copy: t }: { groups: ServiceGroup[]; copy: Copy }) {
  const pageRef = useRef<HTMLDivElement>(null)
  const sections = useMemo(() => groups.map((g) => ({ id: g.id, label: g.title })), [groups])
  const [preview, setPreview] = useState<PreviewItem | null>(null)

  return (
    <>
      <ServicePreview item={preview} />

      {/* ══ HERO ═════════════════════════════════════════════════════════════
          The wave is the page's masthead, not an afterthought under the copy:
          three drifting lines fill the band the heading sits on, and one
          heavier line closes the section underneath. The text reads on top of
          the water rather than beside a decoration. */}
      <section className="shell-bg relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-16">
          <TideLine className="absolute inset-x-0 top-[12%]" weight={1} opacity={0.2} />
          <TideLine className="absolute inset-x-0 top-[46%]" weight={1.5} opacity={0.14} />
          <TideLine className="absolute inset-x-0 top-[78%]" weight={1} opacity={0.22} />
        </div>

        <div className="container-wide relative z-10 py-section">
          <div className="max-w-3xl">
            <p className="text-small font-semibold text-tide-text">{t.kicker}</p>
            <h1 className="mt-4 text-display font-black">
              <RevealLines lines={[t.title]} />
            </h1>
            <p className="muted measure mt-6 text-lead leading-relaxed">
              {t.lead}
            </p>
          </div>
        </div>

        <TideLine className="relative z-10 -mt-2" weight={1.75} opacity={0.75} />
      </section>

      <WaveDivider from="var(--shell)" to="var(--paper)" />

      {/* ══ GROUPED GRID ═════════════════════════════════════════════════════ */}
      <div ref={pageRef} className="container-wide pb-section pt-section-tight 2xl:flex 2xl:items-start 2xl:gap-8">
        <TableOfContents
          sections={sections}
          title={t.toc}
          rootRef={pageRef}
          cta={{ label: t.book, to: t.bookTo }}
        />
        <div className="min-w-0 flex-1 space-y-16 sm:space-y-20">
        {groups.map((g) => (
          <Group
            key={g.id}
            group={g}
            onEnter={setPreview}
            onLeave={() => setPreview(null)}
          />
        ))}
        </div>
      </div>
    </>
  )
}
