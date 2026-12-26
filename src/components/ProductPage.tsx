import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { BrandLockup } from './BrandLockup'
import { DisplayText } from './DisplayText'
import { PageMeta } from './PageMeta'
import { SiteFooter } from './SiteFooter'

type ProductKind = 'recruitReady' | 'coaching'

type ProductPageProps = {
  kind: ProductKind
}

function RecruitReadyApplyCard() {
  return (
    <section className="card">
      <h2 className="display size-heading">Apply</h2>
      <p className="size-body muted" style={{ margin: '0.65rem 0 0.9rem' }}>
        {siteConfig.products.recruitReady.applySupport}
      </p>
      <Link className="btn btn-primary" to={siteConfig.links.applyRecruitReady}>
        {siteConfig.products.applyRecruitReady}
      </Link>
    </section>
  )
}

function RecruitReadyBottomCta() {
  const cta = siteConfig.products.recruitReady.bottomCta
  return (
    <section className="card bottom-cta">
      <h2 className="display size-heading">{cta.heading}</h2>
      <p className="size-body muted" style={{ margin: '0.65rem 0 0.9rem' }}>
        {cta.support}
      </p>
      <Link className="btn btn-primary" to={siteConfig.links.applyRecruitReady}>
        {cta.button}
      </Link>
    </section>
  )
}

function CredentialsStrip() {
  return <p className="credentials-strip">{siteConfig.credentialsStrip}</p>
}

function CoachingApplyCard() {
  return (
    <section className="card">
      <h2 className="display size-heading">Apply</h2>
      <p className="size-body muted" style={{ margin: '0.65rem 0 0.9rem' }}>
        Applications use the central intake form. Choose the 1:1 pathway that matches the athlete.
      </p>
      <div className="return-row">
        {siteConfig.products.coaching.pathways.map((pathway) => (
          <Link className="btn btn-primary" key={pathway.name} to={pathway.applyHref}>
            {pathway.applyLabel}
          </Link>
        ))}
      </div>
    </section>
  )
}

function CaseStudyCards() {
  return (
    <div className="case-grid" style={{ marginTop: '0.85rem' }}>
      {siteConfig.about.caseStudies.map((study) => (
        <article className="case-card" key={study.id}>
          <p className="display size-heading">{study.event}</p>
          <p className="size-body" style={{ marginTop: '0.55rem' }}>
            {study.start} to {study.end}
          </p>
          <p className="size-label muted" style={{ marginTop: '0.4rem' }}>
            {study.timeframe}
          </p>
          <p
            className="size-label"
            style={{ color: 'var(--white)', fontWeight: 600, marginTop: '0.4rem' }}
          >
            {study.drop}
          </p>
        </article>
      ))}
    </div>
  )
}

export function ProductPage({ kind }: ProductPageProps) {
  const isRecruitReady = kind === 'recruitReady'
  const siblingHref = isRecruitReady ? '/coaching/' : '/recruit-ready/'
  const siblingLabel = isRecruitReady
    ? siteConfig.products.siblingCoaching
    : siteConfig.products.siblingRecruitReady
  const metaTitle = isRecruitReady
    ? siteConfig.meta.recruitReadyTitle
    : siteConfig.meta.coachingTitle
  const metaDescription = isRecruitReady
    ? siteConfig.meta.recruitReadyDescription
    : siteConfig.meta.coachingDescription
  const canonicalPath = isRecruitReady ? '/recruit-ready/' : '/coaching/'
  const product = isRecruitReady
    ? siteConfig.products.recruitReady
    : siteConfig.products.coaching

  return (
    <>
      <PageMeta title={metaTitle} description={metaDescription} path={canonicalPath} />
      <main className="page-shell product-stack">
        <div className="product-intro">
          <p>
            <Link className="size-label muted" to="/">
              {siteConfig.products.returnHub}
            </Link>
          </p>

          <section className="product-hero">
            <BrandLockup />
            <DisplayText as="h1" text={product.title} className="size-display" />
            <p className="size-body" style={{ marginTop: '0.75rem' }}>
              {product.purpose}
            </p>
            <p className="size-body muted" style={{ marginTop: '0.55rem' }}>
              {product.audience}
            </p>
          </section>
        </div>

        {isRecruitReady ? (
          <section className="card">
            <h2 className="display size-heading">
              {siteConfig.products.recruitReady.guardrailsTitle}
            </h2>
            <div className="limit-strip" style={{ marginTop: '0.85rem' }}>
              {siteConfig.products.recruitReady.guardrails.map((item) => (
                <article className="limit-item" key={item}>
                  <p className="size-body">{item}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <div className="split-grid">
          <section className="card">
            <h2 className="display size-heading">Who it is for</h2>
            <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
              {product.whoFor.map((item) => (
                <li key={item} style={{ marginBottom: '0.35rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="card">
            <h2 className="display size-heading">Who may not need it</h2>
            <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
              {product.whoNot.map((item) => (
                <li key={item} style={{ marginBottom: '0.35rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {isRecruitReady ? <CredentialsStrip /> : null}

        {isRecruitReady ? <RecruitReadyPricing /> : <CoachingPricing />}

        {isRecruitReady ? <RecruitReadyApplyCard /> : <CoachingApplyCard />}

        {isRecruitReady ? <RecruitReadyDetails /> : <CoachingDetails />}

        <section className="card">
          <h2 className="display size-heading">Recent Athlete Development Cases</h2>
          <p className="size-body muted" style={{ marginTop: '0.65rem' }}>
            {product.results}
          </p>
          <CaseStudyCards />
          <p style={{ marginTop: '0.75rem' }}>
            <Link className="size-body" to="/?tab=about">
              View About Me
            </Link>
          </p>
        </section>

        <section className="card">
          <h2 className="display size-heading">FAQ</h2>
          <div className="faq-grid" style={{ marginTop: '0.75rem' }}>
            {product.faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="size-body">{faq.question}</h3>
                <p className="size-body muted" style={{ marginTop: '0.3rem' }}>
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {isRecruitReady ? <RecruitReadyBottomCta /> : <CoachingApplyCard />}

        <nav className="return-row" aria-label="Return links">
          <Link className="btn btn-secondary" to="/">
            {siteConfig.products.returnHub}
          </Link>
          <Link className="btn btn-secondary" to="/?tab=about">
            {siteConfig.products.returnAbout}
          </Link>
          <Link className="btn btn-secondary" to={siblingHref}>
            {siblingLabel}
          </Link>
          <Link className="btn btn-secondary" to="/video-analysis/">
            {siteConfig.products.siblingVideoAnalysis}
          </Link>
        </nav>

        <SiteFooter />
      </main>
    </>
  )
}

function RecruitReadyPricing() {
  const offer = siteConfig.products.recruitReady

  return (
    <section className="card">
      <h2 className="display size-heading">{offer.offerTitle}</h2>
      <div className="price-grid" style={{ marginTop: '0.8rem' }}>
        <article className="price-card">
          <p className="display size-heading">{offer.founding.name}</p>
          <p className="size-label muted" style={{ marginTop: '0.4rem' }}>
            {offer.founding.window}
          </p>
          <p className="size-body" style={{ marginTop: '0.6rem' }}>
            {offer.founding.upfront}
          </p>
          <p className="size-label quiet">{offer.founding.upfrontNote}</p>
          <p className="size-body" style={{ marginTop: '0.4rem' }}>
            or {offer.founding.monthly}
          </p>
        </article>
        <article className="price-card">
          <p className="display size-heading">{offer.standard.name}</p>
          <p className="size-label muted" style={{ marginTop: '0.4rem' }}>
            {offer.standard.window}
          </p>
          <p className="size-body" style={{ marginTop: '0.6rem' }}>
            {offer.standard.upfront}
          </p>
          <p className="size-body" style={{ marginTop: '0.4rem' }}>
            or {offer.standard.monthly}
          </p>
        </article>
      </div>
      <p className="billing-note">{offer.billingNote}</p>
      <div className="cta-bar">
        <Link className="btn btn-primary" to={siteConfig.links.applyRecruitReady}>
          {siteConfig.products.applyRecruitReady}
        </Link>
      </div>
    </section>
  )
}

function RecruitReadyDetails() {
  const offer = siteConfig.products.recruitReady

  return (
    <>
      <section className="card">
        <h2 className="display size-heading">{offer.deliverablesTitle}</h2>
        <div className="deliverable-grid" style={{ marginTop: '0.85rem' }}>
          {offer.deliverables.map((item) => (
            <article className="deliverable-card" key={item.benefit}>
              <p className="size-body muted">
                <strong className="deliverable-benefit">{item.benefit}</strong>{' '}
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="split-grid">
        <section className="card">
          <h2 className="display size-heading">{offer.rhythmTitle}</h2>
          <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
            {offer.rhythm.map((item) => (
              <li key={item} style={{ marginBottom: '0.35rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="display size-heading">Application process</h2>
          <ol className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.2rem' }}>
            {offer.process.map((step) => (
              <li key={step} style={{ marginBottom: '0.35rem' }}>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  )
}

function CoachingPricing() {
  const offer = siteConfig.products.coaching

  return (
    <section className="card">
      <h2 className="display size-heading">{offer.pricingTitle}</h2>
      <div className="tier-grid" style={{ marginTop: '0.8rem' }}>
        {offer.pathways.map((pathway) => (
          <article className="price-card tier-card" key={pathway.name}>
            <p className="display size-heading">{pathway.name}</p>
            <p className="size-body" style={{ marginTop: '0.4rem' }}>
              {pathway.price}
            </p>
            <p className="size-body muted" style={{ marginTop: '0.3rem' }}>
              {pathway.detail}
            </p>
            <p className="tier-cta">
              <Link className="btn btn-primary" to={pathway.applyHref}>
                {pathway.applyLabel}
              </Link>
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

function CoachingDetails() {
  const offer = siteConfig.products.coaching

  return (
    <div className="split-grid">
      <section className="card">
        <h2 className="display size-heading">{offer.includedTitle}</h2>
        <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
          {offer.included.map((item) => (
            <li key={item} style={{ marginBottom: '0.35rem' }}>
              {item}
            </li>
          ))}
        </ul>
        <p className="size-body" style={{ marginTop: '0.75rem' }}>
          {offer.exclusion}
        </p>
      </section>

      <section className="card">
        <h2 className="display size-heading">Application process</h2>
        <ol className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.2rem' }}>
          {siteConfig.products.process.map((step) => (
            <li key={step} style={{ marginBottom: '0.35rem' }}>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
