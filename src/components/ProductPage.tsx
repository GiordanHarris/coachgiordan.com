import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { DisplayText } from './DisplayText'
import { PageMeta } from './PageMeta'
import { SiteFooter } from './SiteFooter'

type ProductKind = 'recruitReady' | 'coaching'

type ProductPageProps = {
  kind: ProductKind
}

export function ProductPage({ kind }: ProductPageProps) {
  const isRecruitReady = kind === 'recruitReady'
  const applyLabel = isRecruitReady
    ? siteConfig.products.applyRecruitReady
    : siteConfig.products.applyCoaching
  const siblingHref = isRecruitReady ? '/coaching' : '/recruit-ready'
  const siblingLabel = isRecruitReady
    ? siteConfig.products.siblingCoaching
    : siteConfig.products.siblingRecruitReady
  const metaTitle = isRecruitReady
    ? siteConfig.meta.recruitReadyTitle
    : siteConfig.meta.coachingTitle
  const metaDescription = isRecruitReady
    ? siteConfig.meta.recruitReadyDescription
    : siteConfig.meta.coachingDescription
  const product = isRecruitReady
    ? siteConfig.products.recruitReady
    : siteConfig.products.coaching

  return (
    <>
      <PageMeta title={metaTitle} description={metaDescription} />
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
          <DisplayText as="h1" text={product.title} className="size-display" />
          <p className="size-body" style={{ marginTop: '0.85rem' }}>
            {product.purpose}
          </p>
          <p className="size-body muted" style={{ marginTop: '0.65rem' }}>
            {product.audience}
          </p>
        </section>

        {isRecruitReady ? (
          <section className="card">
            <h2 className="display size-heading">
              {siteConfig.products.recruitReady.guardrailsTitle}
            </h2>
            <ul className="size-body" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
              {siteConfig.products.recruitReady.guardrails.map((item) => (
                <li key={item} style={{ marginBottom: '0.45rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="card">
          <h2 className="display size-heading">Who it is for</h2>
          <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
            {product.whoFor.map((item) => (
              <li key={item} style={{ marginBottom: '0.4rem' }}>
                {item}
              </li>
            ))}
          </ul>
          <h3 className="display size-heading" style={{ marginTop: '1rem' }}>
            Who may not need it
          </h3>
          <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
            {product.whoNot.map((item) => (
              <li key={item} style={{ marginBottom: '0.4rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {isRecruitReady ? <RecruitReadyOffer /> : <CoachingOffer />}

        <section className="card">
          <h2 className="display size-heading">Application process</h2>
          <ol className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.2rem' }}>
            {siteConfig.products.process.map((step) => (
              <li key={step} style={{ marginBottom: '0.4rem' }}>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="card">
          <h2 className="display size-heading">Verified results</h2>
          <p className="size-body muted" style={{ marginTop: '0.75rem' }}>
            {product.results}
          </p>
          <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
            {siteConfig.about.caseStudies.map((study) => (
              <li key={study.id} style={{ marginBottom: '0.45rem' }}>
                {study.event}: {study.start} to {study.end} in {study.timeframe} ({study.drop}).
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '0.85rem' }}>
            <Link className="size-body" to="/?tab=about">
              View About Me
            </Link>
          </p>
        </section>

        <section className="card">
          <h2 className="display size-heading">FAQ</h2>
          <div className="card-stack" style={{ marginTop: '0.85rem' }}>
            {product.faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="size-body">{faq.question}</h3>
                <p className="size-body muted" style={{ marginTop: '0.35rem' }}>
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="display size-heading">Apply</h2>
          <p className="size-body muted" style={{ margin: '0.75rem 0 1rem' }}>
            Applications use the central intake form.
          </p>
          <a
            className="btn btn-primary"
            href={siteConfig.links.application}
            target="_blank"
            rel="noreferrer"
          >
            {applyLabel}
          </a>
        </section>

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
          <Link className="btn btn-secondary" to="/video-analysis">
            {siteConfig.products.siblingVideoAnalysis}
          </Link>
        </nav>

        <SiteFooter />
      </main>
    </>
  )
}

function RecruitReadyOffer() {
  const offer = siteConfig.products.recruitReady

  return (
    <>
      <section className="card">
        <h2 className="display size-heading">{offer.offerTitle}</h2>
        <div className="price-grid" style={{ marginTop: '0.9rem' }}>
          <article className="price-card">
            <p className="display size-heading">{offer.founding.name}</p>
            <p className="size-label muted" style={{ marginTop: '0.45rem' }}>
              {offer.founding.window}
            </p>
            <p className="size-body" style={{ marginTop: '0.7rem' }}>
              {offer.founding.upfront}
            </p>
            <p className="size-label quiet">{offer.founding.upfrontNote}</p>
            <p className="size-body" style={{ marginTop: '0.45rem' }}>
              or {offer.founding.monthly}
            </p>
          </article>
          <article className="price-card">
            <p className="display size-heading">{offer.standard.name}</p>
            <p className="size-label muted" style={{ marginTop: '0.45rem' }}>
              {offer.standard.window}
            </p>
            <p className="size-body" style={{ marginTop: '0.7rem' }}>
              {offer.standard.upfront}
            </p>
            <p className="size-body" style={{ marginTop: '0.45rem' }}>
              or {offer.standard.monthly}
            </p>
          </article>
        </div>
      </section>

      <section className="card">
        <h2 className="display size-heading">{offer.deliverablesTitle}</h2>
        <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
          {offer.deliverables.map((item) => (
            <li key={item} style={{ marginBottom: '0.4rem' }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="display size-heading">{offer.rhythmTitle}</h2>
        <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
          {offer.rhythm.map((item) => (
            <li key={item} style={{ marginBottom: '0.4rem' }}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function CoachingOffer() {
  const offer = siteConfig.products.coaching

  return (
    <>
      <section className="card">
        <h2 className="display size-heading">{offer.pricingTitle}</h2>
        <div className="card-stack" style={{ marginTop: '0.9rem' }}>
          {offer.pathways.map((pathway) => (
            <article className="price-card" key={pathway.name}>
              <p className="display size-heading">{pathway.name}</p>
              <p className="size-body" style={{ marginTop: '0.45rem' }}>
                {pathway.price}
              </p>
              <p className="size-body muted" style={{ marginTop: '0.35rem' }}>
                {pathway.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="display size-heading">{offer.includedTitle}</h2>
        <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
          {offer.included.map((item) => (
            <li key={item} style={{ marginBottom: '0.4rem' }}>
              {item}
            </li>
          ))}
        </ul>
        <p className="size-body" style={{ marginTop: '0.85rem' }}>
          {offer.exclusion}
        </p>
      </section>
    </>
  )
}
