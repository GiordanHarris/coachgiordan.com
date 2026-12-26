import { useMemo } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { About } from '../components/About'
import { Header } from '../components/Header'
import { Offerings } from '../components/Offerings'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import { TabNav } from '../components/TabNav'
import { siteConfig, type TabId } from '../config/siteConfig'

function readTab(value: string | null, hash: string): TabId {
  if (value === 'about' || hash === '#about') {
    return 'about'
  }
  return 'offerings'
}

export function HubPage() {
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const tab = readTab(params.get('tab'), location.hash)
  const expandAll = params.get('expand') === '1'

  const setTab = useMemo(
    () => (next: TabId) => {
      if (next === 'about') {
        navigate({ pathname: '/', search: '?tab=about', hash: '' }, { replace: true })
      } else {
        navigate({ pathname: '/', search: '', hash: '' }, { replace: true })
      }
    },
    [navigate],
  )

  return (
    <>
      <PageMeta
        title={siteConfig.meta.hubTitle}
        description={siteConfig.meta.hubDescription}
        path="/"
      />
      <main className="page-shell hub-page hub-stack">
        <Header />
        <TabNav active={tab} onChange={setTab} />
        {tab === 'about' ? <About expandAll={expandAll} /> : <Offerings />}
        <SiteFooter />
      </main>
    </>
  )
}
