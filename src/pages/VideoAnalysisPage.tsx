import { Link } from 'react-router-dom'
import { DisplayText } from '../components/DisplayText'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import { siteConfig } from '../config/siteConfig'

export function VideoAnalysisPage() {
  const offer = siteConfig.products.videoAnalysis

  return (
    <>
      <PageMeta
        title={siteConfig.meta.videoAnalysisTitle}
        description={siteConfig.meta.videoAnalysisDescription}
      />
      <main className="page-shell section-stack">
        <p>
          <Link className="size-label muted" to="/">
            {siteConfig.products.returnHub}
          </Link>
        </p>

        <section>
          <img
            className="logo"
            src={siteConfig.brand.logoSrc}
            alt={siteConfig.brand.logoAlt}
            width={168}
            height={72}
          />
          <DisplayText as="h1" text={offer.title} className="size-display" />
          <p className="size-body" style={{ marginTop: '0.85rem' }}>
            {offer.purpose}
          </p>
        </section>

        <section className="card">
          <h2 className="display size-heading">{offer.founding.name}</h2>
          <p className="size-body" style={{ marginTop: '0.7rem' }}>
            {offer.founding.price}
          </p>
          <p className="size-body muted" style={{ marginTop: '0.45rem' }}>
            {offer.founding.window}
          </p>
        </section>

        <section className="card">
          <h2 className="display size-heading">{offer.regularTitle}</h2>
          <div className="price-grid" style={{ marginTop: '0.9rem' }}>
            {offer.regular.map((item) => (
              <article className="price-card" key={item.name}>
                <p className="size-body">{item.name}</p>
                <p className="display size-heading" style={{ marginTop: '0.4rem' }}>
                  {item.price}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="display size-heading">{offer.includesTitle}</h2>
          <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
            {offer.includes.map((item) => (
              <li key={item} style={{ marginBottom: '0.4rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="display size-heading">Request</h2>
          <p className="size-body muted" style={{ margin: '0.75rem 0 1rem' }}>
            Requests use the central intake form.
          </p>
          <a
            className="btn btn-primary"
            href={siteConfig.links.application}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.products.requestVideoAnalysis}
          </a>
        </section>

        <nav className="return-row" aria-label="Return links">
          <Link className="btn btn-secondary" to="/">
            {siteConfig.products.returnHub}
          </Link>
          <Link className="btn btn-secondary" to="/?tab=about">
            {siteConfig.products.returnAbout}
          </Link>
          <Link className="btn btn-secondary" to="/recruit-ready">
            {siteConfig.products.siblingRecruitReady}
          </Link>
          <Link className="btn btn-secondary" to="/coaching">
            {siteConfig.products.siblingCoaching}
          </Link>
        </nav>

        <SiteFooter />
      </main>
    </>
  )
}
