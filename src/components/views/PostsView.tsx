import { Link } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection'
import Arrow from '../Arrow'
import PageHero from '../PageHero'
import Picture from '../Picture'
import type { BlogCard } from '../../data/blogMeta'

type Props = {
  kicker: string
  lines: string[]
  lead: string
  posts: BlogCard[]
  basePath: string
  formatDate: (d: string) => string
  readTimeLabel: string
  readMoreLabel: string
}

export default function PostsView({ kicker, lines, lead, posts, basePath, formatDate, readTimeLabel, readMoreLabel }: Props) {
  return (
    <>
      <PageHero kicker={kicker} lines={lines} lead={lead} />
      <section className="container-wide pb-section pt-section-tight">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {posts.map((post, i) => (
            <AnimatedSection as="div" key={post.slug} delay={(i % 3) * 0.06} className="h-full">
              <Link to={`${basePath}/${post.slug}`} className="card-flat group flex h-full flex-col p-3 sm:p-4">
                <div className="mask-zoom wave-mask aspect-[16/9] shrink-0 overflow-hidden bg-shell">
                  <Picture
                    src={post.coverImage}
                    alt={post.title}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 28rem"
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5 sm:px-2">
                  <p className="muted text-micro">
                    <span className="font-semibold text-tide-text">{post.category}</span>
                    {' · '}{formatDate(post.date)}{' · '}{post.readTime} {readTimeLabel}
                  </p>
                  <h2 className="mt-2 text-h3 font-bold leading-snug">{post.title}</h2>
                  {post.excerpt && <p className="muted clamp-3 mt-2 text-small leading-relaxed">{post.excerpt}</p>}
                  <span aria-hidden className="h-5 shrink-0" />
                  <span className="mt-auto flex items-center gap-2 border-t border-hairline pt-4 text-small font-bold text-tide-text">
                    {readMoreLabel}
                    <Arrow />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  )
}
