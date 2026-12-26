import type { TabId } from '../config/siteConfig'
import { siteConfig } from '../config/siteConfig'

type TabNavProps = {
  active: TabId
  onChange: (tab: TabId) => void
}

export function TabNav({ active, onChange }: TabNavProps) {
  return (
    <div className="tabs" role="tablist" aria-label="Hub sections">
      <button
        type="button"
        className="tab"
        role="tab"
        id="tab-offerings"
        aria-controls="panel-offerings"
        aria-selected={active === 'offerings'}
        onClick={() => onChange('offerings')}
      >
        {siteConfig.tabs.offerings}
      </button>
      <button
        type="button"
        className="tab"
        role="tab"
        id="tab-about"
        aria-controls="panel-about"
        aria-selected={active === 'about'}
        onClick={() => onChange('about')}
      >
        {siteConfig.tabs.about}
      </button>
    </div>
  )
}
