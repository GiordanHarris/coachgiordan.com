import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { DisplayText } from './DisplayText'

export function Offerings() {
  const { offerings, hub } = siteConfig

  return (
    <div
      className="card-stack"
      role="tabpanel"
      id="panel-offerings"
      aria-labelledby="tab-offerings"
    >
      <article className="card card-featured">
        <div className="featured-split">
          <div>
            <span className="badge">{hub.featured.badge}</span>
            <DisplayText
              as="h2"
              text={hub.featured.title}
              className="size-heading"
            />
            <p className="size-body muted featured-copy">
              {hub.featured.description}
            </p>
          </div>
          <div className="featured-actions">
            <Link className="btn btn-primary" to={hub.featured.href}>
              {hub.featured.cta}
            </Link>
            <ul className="size-body muted featured-highlights">
              {hub.whatYouGet.map((item) => (
                <li key={item} style={{ marginBottom: '0.4rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <div className="split-grid">
        <section className="card">
          <h2 className="display size-heading">{hub.whoForTitle}</h2>
          <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
            {hub.whoFor.map((item) => (
              <li key={item} style={{ marginBottom: '0.35rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2 className="display size-heading">{hub.whatYouGetTitle}</h2>
          <ul className="size-body muted" style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem' }}>
            {hub.whatYouGet.map((item) => (
              <li key={item} style={{ marginBottom: '0.35rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card">
        <h2 className="display size-heading">{hub.approachTitle}</h2>
        <p className="display size-heading gold-line" style={{ marginTop: '0.85rem' }}>
          {hub.approach}
        </p>
      </section>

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

        <article className="card offer-card">
          <DisplayText
            as="h2"
            text={offerings.recruitReady.title}
            className="size-heading"
          />
          <p className="size-body muted" style={{ margin: '0.75rem 0 1rem' }}>
            {offerings.recruitReady.description}
          </p>
          <div className="offer-cta">
            <Link className="btn btn-secondary" to={offerings.recruitReady.href}>
              {offerings.recruitReady.cta}
            </Link>
          </div>
        </article>
      </div>

      <section className="card">
        <p className="size-body">{hub.close}</p>
        <p style={{ marginTop: '0.9rem' }}>
          <Link className="btn btn-primary" to={siteConfig.links.application}>
            {hub.closeCta}
          </Link>
        </p>
      </section>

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
