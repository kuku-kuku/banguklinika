import SEO from '../../components/SEO'
import PostsView from '../../components/views/PostsView'
import { BLOG_CARDS_LV, formatDateLv } from '../../data/blogLvMeta'
import { SITE_URL } from '../../i18n/lv'

export default function RakstiLv() {
  return (
    <>
      <SEO
        lang="lv"
        title="Raksti par zobu veselību | Bangų klīnika"
        description="Noderīga informācija par zobu veselību, ārstniecību un aprūpi. Zobārstu padomi, atbildes uz biežāk uzdotajiem jautājumiem un aktuālas tēmas no Bangų klīnikas."
        canonical={`${SITE_URL}/lv/raksti`}
      />
      <PostsView
        kicker="Bangų klīnikas blogs"
        lines={['Raksti par', 'zobu veselību']}
        lead="Noderīga informācija, zobārstu padomi un atbildes uz biežāk uzdotajiem jautājumiem par zobu ārstniecību un aprūpi."
        posts={BLOG_CARDS_LV}
        basePath="/lv/raksti"
        formatDate={formatDateLv}
        readTimeLabel="min. lasījums"
        readMoreLabel="Lasīt vairāk"
      />
    </>
  )
}
