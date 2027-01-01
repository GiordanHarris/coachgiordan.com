import { chromium } from 'playwright'

const BASE = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173'
const WIDTHS = [320, 360, 390, 768, 1280, 1440]
const VIEWS = [
  { name: 'offerings', path: '/' },
  { name: 'about', path: '/?tab=about' },
  { name: 'about-hash', path: '/#about' },
  { name: 'about-expanded', path: '/?tab=about&expand=1' },
  { name: 'college-prep', path: '/college-prep/' },
  { name: 'recruit-ready-redirect', path: '/recruit-ready/' },
  { name: 'coaching', path: '/coaching/' },
  { name: 'video-analysis', path: '/video-analysis/' },
  { name: 'privacy', path: '/privacy/' },
  { name: 'apply', path: '/apply/?offer=recruit-ready' },
  { name: 'apply-college-prep', path: '/apply/?offer=college-prep' },
  { name: 'apply-default', path: '/apply/' },
]

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
})

const failures = []

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  for (const view of VIEWS) {
    await page.goto(`${BASE}${view.path}`, { waitUntil: 'networkidle' })
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    const overflow = metrics.scrollWidth - metrics.innerWidth
    const line = `${view.name} @ ${width}px: scrollWidth=${metrics.scrollWidth} innerWidth=${metrics.innerWidth} overflow=${overflow}`
    console.log(line)
    if (metrics.scrollWidth > metrics.innerWidth) {
      failures.push(line)
    }
  }
  await page.close()
}

await browser.close()

if (failures.length > 0) {
  console.error('Horizontal overflow detected:')
  for (const failure of failures) {
    console.error(failure)
  }
  process.exit(1)
}

console.log('Zero horizontal overflow across required views.')
