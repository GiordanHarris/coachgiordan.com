import { Link } from 'react-router-dom'
import { formatDeliverable, siteConfig } from '../config/siteConfig'
import { DisplayText } from './DisplayText'

export function Offerings() {
  const { offerings, brand, products } = siteConfig
  const recruitHighlights = [
    products.recruitReady.purpose,
    formatDeliverable(products.recruitReady.deliverables[0]),
    formatDeliverable(products.recruitReady.deliverables[4]),
  ]

  return (
    <div
      className="card-stack"
      role="tabpanel"
      id="panel-offerings"
      aria-labelledby="tab-offerings"
    >
      <p className="display size-heading tagline" style={{ textAlign: 'center' }}>
        {brand.slogan}
      </p>

      <article className="card card-featured">
        <div className="featured-split">
          <div>
            <span className="badge">{offerings.recruitReady.badge}</span>
            <DisplayText
              as="h2"
              text={offerings.recruitReady.title}
              className="size-heading"
            />
            <p className="size-body muted featured-copy">
              {offerings.recruitReady.description}
            </p>
          </div>
          <div className="featured-actions">
            <Link className="btn btn-primary" to={offerings.recruitReady.href}>
              {offerings.recruitReady.cta}
            </Link>
            <ul className="size-body muted featured-highlights">
              {recruitHighlights.map((item) => (
                <li key={item} style={{ marginBottom: '0.4rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <div className="offer-grid">
        <article className="card offer-card">
          <DisplayText as="h2" text={offerings.oneToOne.title} className="size-heading" />
          <p className="size-body muted" style={{ margin: '0.75rem 0' }}>
            {offerings.oneToOne.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
            {offerings.oneToOne.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="offer-cta">
            <Link className="btn btn-secondary" to={offerings.oneToOne.href}>
              {offerings.oneToOne.cta}
            </Link>
          </div>
        </article>

        <article className="card offer-card">
          <DisplayText
            as="h2"
            text={offerings.videoAnalysis.title}
            className="size-heading"
          />
          <p className="size-body muted" style={{ margin: '0.75rem 0 1rem' }}>
            {offerings.videoAnalysis.description}
          </p>
          <div className="offer-cta">
            <Link className="btn btn-secondary" to={offerings.videoAnalysis.href}>
              {offerings.videoAnalysis.cta}
            </Link>
          </div>
        </article>
      </div>

      <section className="card">
        <h2 className="display size-heading">{offerings.resourcesTitle}</h2>
        <div className="resource-grid" style={{ marginTop: '0.9rem' }}>
          {offerings.resources.map((resource) => (
            <a
              key={resource.id}
              className="resource-link"
              href={resource.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="display size-heading">{resource.title}</span>
              <span className="size-body muted">{resource.description}</span>
              <span className="size-label resource-cta">
                {resource.cta}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="display size-heading">{offerings.socialTitle}</h2>
        <div className="social-grid" style={{ marginTop: '0.9rem' }}>
          {offerings.socials.map((social) => (
            <a
              key={social.id}
              className="social-link"
              href={social.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="size-body">{social.name}</span>
              <span className="size-label quiet">
                {social.handle}. {social.description}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
