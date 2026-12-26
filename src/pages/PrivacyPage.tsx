import { Link } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
import { DisplayText } from '../components/DisplayText'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import { siteConfig } from '../config/siteConfig'

export function PrivacyPage() {
  const { privacy } = siteConfig

  return (
    <>
      <PageMeta
        title={siteConfig.meta.privacyTitle}
        description={siteConfig.meta.privacyDescription}
        path="/privacy/"
      />
      <main className="page-shell page-shell-privacy privacy-stack">
        <div className="product-intro">
          <p>
            <Link className="size-label muted" to="/">
              {siteConfig.products.returnHub}
            </Link>
          </p>

          <section className="product-hero">
            <BrandLockup />
            <DisplayText as="h1" text={privacy.title} className="size-display" />
            <p className="size-body" style={{ marginTop: '0.75rem' }}>
              {privacy.intro}
            </p>
          </section>
        </div>

        {privacy.sections.map((section) => (
          <section className="card" key={section.title}>
            <h2 className="display size-heading">{section.title}</h2>
            <p className="size-body muted" style={{ marginTop: '0.7rem' }}>
              {section.body}
            </p>
          </section>
        ))}

        <p className="size-body">
          Email{' '}
          <a href={`mailto:${siteConfig.links.email}`}>{siteConfig.links.email}</a> with
          privacy questions.
        </p>

        <SiteFooter />
      </main>
    </>
  )
}
