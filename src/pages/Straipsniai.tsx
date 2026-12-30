import SEO from '../components/SEO'
import PostsView from '../components/views/PostsView'
import { BLOG_CARDS, formatDate } from '../data/blogMeta'

export default function Straipsniai() {
  return (
    <>
      <SEO
        title="Straipsniai apie dantų sveikatą | Bangų klinika"
        description="Naudinga informacija apie dantų sveikatą, gydymą ir priežiūrą. Odontologų patarimai, atsakymai į dažniausius klausimus ir aktualios temos iš Bangų klinikos."
        lang="lt"
      />
      <PostsView
        kicker="Bangų klinikos blogas"
        lines={['Straipsniai apie', 'dantų sveikatą']}
        lead="Naudinga informacija, odontologų patarimai ir atsakymai į dažniausius klausimus apie dantų gydymą ir priežiūrą."
        posts={BLOG_CARDS}
        basePath="/straipsniai"
        formatDate={formatDate}
        readTimeLabel="min. skaitymas"
        readMoreLabel="Skaityti daugiau"
      />
    </>
  )
}
