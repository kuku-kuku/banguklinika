import SEO from '../components/SEO'
import ContactView from '../components/views/ContactView'
import contact from '../content/contact.json'

export default function Contact() {
  return (
    <>
      <SEO
        title={contact.seo?.title ?? 'Kontaktai'}
        description={contact.seo?.description}
        keywords={contact.seo?.keywords}
        canonical={contact.seo?.canonical}
      />
      <ContactView lang="lt" />
    </>
  )
}
