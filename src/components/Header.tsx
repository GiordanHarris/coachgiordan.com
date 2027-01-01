import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { BrandLockup } from './BrandLockup'
import { DisplayText } from './DisplayText'
import { Portrait } from './Portrait'

export function Header() {
  const { brand, credibility } = siteConfig

  return (
    <header className="hero-header">
      <BrandLockup />
      <Portrait />
      <DisplayText as="h1" text={brand.personName} className="size-display hero-name" />
      <DisplayText as="p" text={brand.title} className="size-heading" />
      <p className="size-body muted">{brand.founder}</p>
      <DisplayText as="p" text={brand.promise} className="size-heading hero-promise" />
      <p className="size-body muted hero-supporting">{brand.supporting}</p>
      <p className="hero-apply">
        <Link className="btn btn-primary" to={siteConfig.links.application}>
          {brand.applyCta}
        </Link>
      </p>
      <div className="credibility">
        {credibility.map((item) => (
          <div className="cred-item" key={item.label}>
            <p className="display size-heading">{item.value}</p>
            <p className="size-label quiet">{item.label}</p>
          </div>
        ))}
      </div>
      <p className="credentials-strip">{siteConfig.credentialsStrip}</p>
    </header>
  )
}
