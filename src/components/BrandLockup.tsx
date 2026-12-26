import { siteConfig } from '../config/siteConfig'

export function BrandLockup() {
  const { brand } = siteConfig

  return (
    <div className="brand-lockup">
      <img
        className="logo"
        src={brand.logoSrc}
        alt={brand.logoAlt}
        width={966}
        height={331}
      />
      <p className="brand-name">{brand.name}</p>
    </div>
  )
}
