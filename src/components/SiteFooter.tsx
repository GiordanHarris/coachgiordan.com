import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export function SiteFooter() {
  return (
    <footer className="section-stack" style={{ gap: '0.85rem', paddingTop: '0.5rem' }}>
      <p className="display size-heading">{siteConfig.footer.owner}</p>
      <p className="size-body tagline">{siteConfig.footer.slogan}</p>
      <div className="return-row">
        <a
          className="size-label muted"
          href={siteConfig.links.instagramScg}
          target="_blank"
          rel="noreferrer"
        >
          {siteConfig.handles.instagramScg}
        </a>
        <a
          className="size-label muted"
          href={siteConfig.links.instagramGmp}
          target="_blank"
          rel="noreferrer"
        >
          {siteConfig.handles.instagramGmp}
        </a>
        <a
          className="size-label muted"
          href={siteConfig.links.youtube}
          target="_blank"
          rel="noreferrer"
        >
          {siteConfig.handles.youtube}
        </a>
        <Link className="size-label muted" to="/">
          Hub
        </Link>
      </div>
    </footer>
  )
}
