import AnimatedSection from '../AnimatedSection'
import CtaPanel from '../CtaPanel'
import PageHero from '../PageHero'
import Picture from '../Picture'

/** Naujausi darbai viršuje. */
const IMAGES = [
  '/musu-darbai/256.jpg', '/musu-darbai/255.jpg', '/musu-darbai/254.jpg', '/musu-darbai/06.jpg',
  '/musu-darbai/41.jpg', '/musu-darbai/20.jpg', '/1.jpg', '/2.jpg',
]

type Props = {
  title: string; lead: string; alt: string; methodTitle: string; method: string
  cta: { title: string; text: string; button: string }
}

export default function CasesView({ title, lead, alt, methodTitle, method, cta }: Props) {
  return (
    <>
      <PageHero lines={[title]} lead={lead} />
      <div className="container-wide pb-section pt-section-tight">
        {/* Visi atvejai – ta pati metodika, todėl ji aprašoma vieną kartą. */}
        <div className="grid gap-4 border-b border-hairline pb-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-h2 font-extrabold lg:col-span-4">{methodTitle}</h2>
          <p className="muted measure text-lead leading-relaxed lg:col-span-8">{method}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {IMAGES.map((src, i) => (
            <AnimatedSection as="div" className="" key={src} delay={(i % 3) * 0.06}>
              <div className="mask-zoom overflow-hidden rounded-image border border-hairline">
                <Picture src={src} alt={`${alt} (${i + 1})`} sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 28rem"
                  className="block" imgClassName="block h-auto w-full" />
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection as="div" className="mt-section">
          <CtaPanel title={cta.title} text={cta.text} cta={cta.button} call />
        </AnimatedSection>
      </div>
    </>
  )
}
