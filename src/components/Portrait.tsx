import { siteConfig } from '../config/siteConfig'

export function Portrait() {
  const { photoUrl, photoAlt, monogram } = siteConfig.brand

  return (
    <div className="portrait" data-photo-ready={photoUrl ? 'true' : 'false'}>
      {photoUrl ? (
        <img src={photoUrl} alt={photoAlt} width={1024} height={1024} />
      ) : (
        <span className="portrait-fallback" aria-label={`${photoAlt} portrait placeholder`}>
          {monogram}
        </span>
      )}
    </div>
  )
}
