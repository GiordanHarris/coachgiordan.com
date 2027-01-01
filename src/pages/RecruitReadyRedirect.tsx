import { useEffect } from 'react'

export function RecruitReadyRedirect() {
  useEffect(() => {
    window.location.replace('/college-prep/')
  }, [])

  return (
    <main className="page-shell">
      <p className="size-body">
        This page has moved to <a href="/college-prep/">GMP College Prep</a>.
      </p>
    </main>
  )
}
