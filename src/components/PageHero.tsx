import type { ReactNode } from 'react'
import RevealLines from './RevealLines'
import TideLine from './TideLine'
import WaveDivider from './WaveDivider'

/** Bendras pagrindinių puslapių „hero“: antraštė, įžanga, banga į kitą sekciją. */
export default function PageHero({ lines, kicker, lead, meta }: { lines: string[]; kicker?: string; lead?: ReactNode; meta?: ReactNode }) {
  return (
    <>
      <section className="shell-bg">
        <div className="container-wide py-section">
          <div className="max-w-3xl">
            {kicker && <p className="mb-4 text-small font-semibold text-tide-text">{kicker}</p>}
            <h1 className="text-display font-black">
              <RevealLines lines={lines} />
            </h1>
            {lead && <p className="muted measure mt-6 text-lead leading-relaxed">{lead}</p>}
            {meta && <p className="muted mt-4 text-small">{meta}</p>}
          </div>
          <TideLine className="mt-12 max-w-xl" />
        </div>
      </section>
      <WaveDivider from="var(--shell)" to="var(--paper)" />
    </>
  )
}
