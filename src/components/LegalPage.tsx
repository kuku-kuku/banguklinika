import type { ReactNode } from 'react'
import AnimatedSection from './AnimatedSection'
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
      className="text-primary-700 underline underline-offset-2 break-words"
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
    <AnimatedSection>
      <SEO lang={lang} title={`${title} | Bangų klinika`} description={description} canonical={canonical} />

      <div className="container-narrow py-16 sm:py-24">
        <div className="max-w-3xl text-slate-600 leading-relaxed">
          <header className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-darkblue-700 tracking-tight">{title}</h1>
            <p className="text-sm text-slate-500">{updated}</p>
            <p>{intro}</p>
          </header>

          <nav aria-label={contentsLabel} className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="font-semibold text-darkblue-700">{contentsLabel}</p>
            <ol className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-primary-700 hover:underline">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-14 space-y-4">
                <h2 className="text-2xl font-bold text-darkblue-700">
                  {i + 1}. {s.title}
                </h2>
                {s.blocks.map((b, j) => {
                  const body = isList(b) ? (
                    <>
                      {b.intro && <p>{b.intro}</p>}
                      <ul className={`list-disc space-y-2 pl-5 marker:text-primary-700 ${b.intro ? 'mt-2' : ''}`}>
                        {b.list.map((item, k) => <li key={k}>{item}</li>)}
                      </ul>
                    </>
                  ) : (
                    <p>{b}</p>
                  )
                  return numbered ? (
                    <div key={j} className="flex gap-3">
                      <span className="shrink-0 w-10 tabular-nums font-medium text-darkblue-700">{i + 1}.{j + 1}.</span>
                      <div className="min-w-0">{body}</div>
                    </div>
                  ) : (
                    <div key={j}>{body}</div>
                  )
                })}
              </section>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
