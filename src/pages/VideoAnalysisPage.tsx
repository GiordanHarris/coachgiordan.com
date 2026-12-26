import { Link } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
import { DisplayText } from '../components/DisplayText'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import { siteConfig } from '../config/siteConfig'

export function VideoAnalysisPage() {
  const offer = siteConfig.products.videoAnalysis
  const tiers = [
    {
      name: offer.founding.name,
      price: offer.founding.price,
      detail: offer.founding.window,
      applyHref: offer.foundingApplyHref,
      applyLabel: offer.foundingApplyLabel,
    },
    ...offer.regular.map((item) => ({
      name: item.name,
      price: item.price,
      detail: '',
      applyHref: item.applyHref,
      applyLabel: item.applyLabel,
    })),
  ]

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
          <div className="tier-grid">
            {tiers.map((tier) => (
              <article className="price-card tier-card" key={tier.name}>
                {tier.name === offer.founding.name ? (
                  <h2 className="display size-heading">{tier.name}</h2>
                ) : (
                  <p className="display size-heading">{tier.name}</p>
                )}
                <p className="display size-heading" style={{ marginTop: '0.35rem' }}>
                  {tier.price}
                </p>
                {tier.detail ? (
                  <p className="size-body muted" style={{ marginTop: '0.4rem' }}>
                    {tier.detail}
                  </p>
                ) : null}
                <p className="tier-cta">
                  <Link className="btn btn-primary" to={tier.applyHref}>
                    {tier.applyLabel}
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="split-grid">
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
        </div>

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
