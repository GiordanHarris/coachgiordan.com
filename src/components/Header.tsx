import { siteConfig } from '../config/siteConfig'
import { DisplayText } from './DisplayText'
import { Portrait } from './Portrait'

export function Header() {
  const { brand, credibility } = siteConfig

  return (
    <header className="section-stack" style={{ gap: '0.9rem', alignItems: 'center', textAlign: 'center' }}>
      <img
        className="logo"
        src={brand.logoSrc}
        alt={brand.logoAlt}
        width={168}
        height={72}
      />
      <Portrait />
      <DisplayText as="h1" text={brand.personName} className="size-display" />
      <DisplayText as="p" text={brand.title} className="size-heading" />
      <p className="size-body muted">{brand.founder}</p>
      <DisplayText as="p" text={brand.promise} className="size-heading" />
      <p className="size-body muted" style={{ maxWidth: '38rem' }}>
        {brand.supporting}
      </p>
      <div className="credibility" style={{ width: '100%' }}>
        {credibility.map((item) => (
          <div className="cred-item" key={item.label}>
            <p className="display size-heading">{item.value}</p>
            <p className="size-label quiet">{item.label}</p>
          </div>
        ))}
      </div>
    </header>
  )
}
