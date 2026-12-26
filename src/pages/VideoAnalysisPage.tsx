import { Link } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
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
        path="/video-analysis/"
      />
      <main className="page-shell product-stack">
        <div className="product-intro">
          <p>
            <Link className="size-label muted" to="/">
              {siteConfig.products.returnHub}
            </Link>
          </p>

          <section className="product-hero">
            <BrandLockup />
            <DisplayText as="h1" text={offer.title} className="size-display" />
            <p className="size-body" style={{ marginTop: '0.75rem' }}>
              {offer.purpose}
            </p>
          </section>
        </div>

        <section className="card">
          <h2 className="display size-heading">{offer.founding.name}</h2>
          <p className="size-body" style={{ marginTop: '0.6rem' }}>
            {offer.founding.price}
          </p>
          <p className="size-body muted" style={{ marginTop: '0.4rem' }}>
            {offer.founding.window}
          </p>
          <p style={{ marginTop: '0.85rem' }}>
            <Link className="btn btn-primary" to={offer.foundingApplyHref}>
              {offer.foundingApplyLabel}
            </Link>
          </p>
        </section>

        <section className="card">
          <h2 className="display size-heading">{offer.regularTitle}</h2>
          <div className="price-grid" style={{ marginTop: '0.8rem' }}>
            {offer.regular.map((item) => (
              <article className="price-card" key={item.name}>
                <p className="size-body">{item.name}</p>
                <p className="display size-heading" style={{ marginTop: '0.35rem' }}>
                  {item.price}
                </p>
                <p style={{ marginTop: '0.75rem' }}>
                  <Link className="btn btn-primary" to={item.applyHref}>
                    {item.applyLabel}
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="display size-heading">{offer.includesTitle}</h2>
          <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
            {offer.includes.map((item) => (
              <li key={item} style={{ marginBottom: '0.35rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="display size-heading">Request</h2>
          <p className="size-body muted" style={{ margin: '0.65rem 0 0.9rem' }}>
            Requests use the central intake form. Choose the video analysis offer that matches the clip.
          </p>
          <div className="return-row">
            <Link className="btn btn-primary" to={offer.foundingApplyHref}>
              {offer.foundingApplyLabel}
            </Link>
            {offer.regular.map((item) => (
              <Link className="btn btn-primary" key={item.name} to={item.applyHref}>
                {item.applyLabel}
              </Link>
            ))}
          </div>
        </section>

        <nav className="return-row" aria-label="Return links">
          <Link className="btn btn-secondary" to="/">
            {siteConfig.products.returnHub}
          </Link>
          <Link className="btn btn-secondary" to="/?tab=about">
            {siteConfig.products.returnAbout}
          </Link>
          <Link className="btn btn-secondary" to="/recruit-ready/">
            {siteConfig.products.siblingRecruitReady}
          </Link>
          <Link className="btn btn-secondary" to="/coaching/">
            {siteConfig.products.siblingCoaching}
          </Link>
        </nav>

        <SiteFooter />
      </main>
    </>
  )
}
