import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

type AboutProps = {
  expandAll?: boolean
}

export function About({ expandAll = false }: AboutProps) {
  const { about } = siteConfig
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(about.athleteGroups.map((group) => [group.id, expandAll])),
  )

  useEffect(() => {
    if (expandAll) {
      setOpenGroups(
        Object.fromEntries(about.athleteGroups.map((group) => [group.id, true])),
      )
    }
  }, [expandAll, about.athleteGroups])

  function toggleGroup(id: string) {
    setOpenGroups((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <div
      className="card-stack"
      role="tabpanel"
      id="panel-about"
      aria-labelledby="tab-about"
    >
      <div className="about-intro-grid">
        <section>
          <p className="size-body">{about.experience}</p>
          <p className="size-body" style={{ marginTop: '0.85rem' }}>
            {about.bio}
          </p>
        </section>

        <section>
          <h2 className="display size-heading">{about.highlightsTitle}</h2>
          <div className="highlight-grid" style={{ marginTop: '0.9rem' }}>
            {about.highlights.map((item) => (
              <article className="card" key={item.label}>
                <p className="display size-heading">{item.value}</p>
                <p className="size-label" style={{ marginTop: '0.35rem' }}>
                  {item.label}
                </p>
                <p className="size-label quiet" style={{ marginTop: '0.45rem' }}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section>
        <h2 className="display size-heading">{about.athletesTitle}</h2>
        <p className="size-body muted" style={{ margin: '0.75rem 0 0.9rem' }}>
          {about.athletesIntro}
        </p>
        <div className="section-stack" style={{ gap: '0.75rem' }}>
          {about.athleteGroups.map((group) => {
            const open = Boolean(openGroups[group.id])
            return (
              <article className="card card-credential" key={group.id}>
                <button
                  type="button"
                  className="accordion-btn"
                  aria-expanded={open}
                  aria-controls={`athlete-group-${group.id}`}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="display size-heading">{group.title}</span>
                  <span className="size-label credential-toggle">{open ? 'Hide' : 'Show'}</span>
                </button>
                {open ? (
                  <ul
                    id={`athlete-group-${group.id}`}
                    className="size-body credential-list"
                    style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}
                  >
                    {group.items.map((item) => (
                      <li key={item} style={{ marginBottom: '0.4rem' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="display size-heading">{about.caseStudiesTitle}</h2>
        {about.caseStudiesIntro ? (
          <p className="size-body muted" style={{ margin: '0.75rem 0 0.9rem' }}>
            {about.caseStudiesIntro}
          </p>
        ) : null}
        <div
          className="case-grid"
          style={{ marginTop: about.caseStudiesIntro ? 0 : '0.9rem' }}
        >
          {about.caseStudies.map((study) => (
            <article className="card case-card" key={study.id}>
              <p className="display size-heading">{study.event}</p>
              <p className="size-body" style={{ marginTop: '0.55rem' }}>
                {study.start} to {study.end}
              </p>
              <p className="size-label muted" style={{ marginTop: '0.4rem' }}>
                {study.timeframe}
              </p>
              <p className="size-label" style={{ color: 'var(--white)', fontWeight: 600, marginTop: '0.4rem' }}>
                {study.drop}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="display size-heading">{about.philosophyTitle}</h2>
        <p className="display size-heading gold-line" style={{ marginTop: '0.85rem' }}>
          {about.philosophyAnchor}
        </p>
        {about.philosophyBody.map((paragraph) => (
          <p className="size-body muted" key={paragraph} style={{ marginTop: '0.75rem' }}>
            {paragraph}
          </p>
        ))}
        <p className="display size-heading gold-line" style={{ marginTop: '1rem' }}>
          {about.trainingAnchor}
        </p>
        {about.trainingLines.map((line) => (
          <p className="size-body muted" key={line} style={{ marginTop: '0.55rem' }}>
            {line}
          </p>
        ))}
      </section>

      <section>
        <h2 className="display size-heading">{about.credentialsTitle}</h2>
        <ul className="size-body muted" style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem' }}>
          {about.credentials.map((item) => (
            <li key={item} style={{ marginBottom: '0.45rem' }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <p className="size-body">{about.ctaLead}</p>
        <div className="return-row" style={{ marginTop: '0.9rem' }}>
          <Link className="btn btn-primary" to={siteConfig.links.application}>
            {about.ctaApply}
          </Link>
          <Link className="btn btn-secondary" to="/coaching/">
            {about.ctaCoaching}
          </Link>
          <Link className="btn btn-secondary" to="/recruit-ready/">
            {about.ctaRecruitReady}
          </Link>
          <Link className="btn btn-secondary" to="/">
            {about.ctaOfferings}
          </Link>
        </div>
      </section>
    </div>
  )
}
