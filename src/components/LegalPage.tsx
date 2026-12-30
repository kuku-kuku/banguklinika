import type { ReactNode } from 'react'
import PageHero from './PageHero'
import SEO from './SEO'

/** Pastraipa arba sąrašas su (nebūtina) įžangine eilute */
export type LegalBlock = ReactNode | { intro?: ReactNode; list: ReactNode[] }
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] }

type Props = {
  title: string
  description: string
  canonical: string
  lang?: 'lt' | 'lv'
  updated: string
  intro: ReactNode
  contentsLabel: string
  sections: LegalSection[]
  /** Numeruoti punktus (1.1, 1.2 …) – patogu, kai į juos remiamasi */
  numbered?: boolean
}

const isList = (b: LegalBlock): b is { intro?: ReactNode; list: ReactNode[] } =>
  typeof b === 'object' && b !== null && 'list' in b

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className="break-words text-tide-text underline underline-offset-2"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default function LegalPage({
  title, description, canonical, lang = 'lt', updated, intro, contentsLabel, sections, numbered = false,
}: Props) {
  return (
    <>
      <SEO lang={lang} title={`${title} | Bangų klinika`} description={description} canonical={canonical} />
      <PageHero lines={[title]} lead={intro} meta={updated} />

      <div className="container-wide grid gap-12 pb-section pt-section-tight lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-4">
          <nav aria-label={contentsLabel} className="lg:sticky lg:top-24">
            <p className="text-h3 font-bold">{contentsLabel}</p>
            <ol className="mt-4 space-y-1 border-l border-hairline-strong p-0 text-small">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 hover:border-tide-text">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="space-y-12 lg:col-span-8">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-h3 font-extrabold">
                {i + 1}. {s.title}
              </h2>
              {s.blocks.map((b, j) => {
                const body = isList(b) ? (
                  <>
                    {b.intro && <p>{b.intro}</p>}
                    <ul className={`list-disc space-y-2 pl-5 marker:text-tide-text ${b.intro ? 'mt-2' : ''}`}>
                      {b.list.map((item, k) => <li key={k}>{item}</li>)}
                    </ul>
                  </>
                ) : (
                  <p>{b}</p>
                )
                return numbered ? (
                  <div key={j} className="measure flex gap-3">
                    <span className="w-10 shrink-0 font-semibold tabular-nums">{i + 1}.{j + 1}.</span>
                    <div className="muted min-w-0">{body}</div>
                  </div>
                ) : (
                  <div key={j} className="muted measure">{body}</div>
                )
              })}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
