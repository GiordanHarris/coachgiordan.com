import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { About } from '../components/About'
import { Header } from '../components/Header'
import { Offerings } from '../components/Offerings'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import { TabNav } from '../components/TabNav'
import { siteConfig, type TabId } from '../config/siteConfig'

function readTab(value: string | null): TabId {
  return value === 'about' ? 'about' : 'offerings'
}

export function HubPage() {
  const [params, setParams] = useSearchParams()
  const tab = readTab(params.get('tab'))
  const expandAll = params.get('expand') === '1'

  const setTab = useMemo(
    () => (next: TabId) => {
      const nextParams = new URLSearchParams(params)
      if (next === 'about') {
        nextParams.set('tab', 'about')
      } else {
        nextParams.delete('tab')
        nextParams.delete('expand')
      }
      setParams(nextParams, { replace: true })
    },
    [params, setParams],
  )

  return (
    <>
      <PageMeta
        title={siteConfig.meta.hubTitle}
        description={siteConfig.meta.hubDescription}
      />
      <main className="page-shell section-stack">
        <Header />
        <TabNav active={tab} onChange={setTab} />
        {tab === 'about' ? <About expandAll={expandAll} /> : <Offerings />}
        <SiteFooter />
      </main>
    </>
  )
}
