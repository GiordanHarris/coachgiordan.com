import { Link } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
import { PageMeta } from '../components/PageMeta'
import { siteConfig } from '../config/siteConfig'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={siteConfig.meta.notFoundTitle}
        description={siteConfig.meta.notFoundDescription}
        path="/"
      />
      <main className="page-shell not-found">
        <BrandLockup />
        <h1 className="display size-display">Page not found</h1>
        <p className="size-body muted">
          The page you requested is not available.
        </p>
        <Link className="btn btn-primary" to="/">
          Back to Home
        </Link>
      </main>
    </>
  )
}
