import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const BASE = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173'
const OUT = '/opt/cursor/artifacts'
mkdirSync(OUT, { recursive: true })

const VIEWS = [
  { name: 'hub-offerings', path: '/' },
  { name: 'hub-about-expanded', path: '/?tab=about&expand=1' },
  { name: 'recruit-ready', path: '/recruit-ready' },
  { name: 'coaching', path: '/coaching' },
]
const WIDTHS = [
  { width: 390, height: 844, label: '390' },
  { width: 1280, height: 900, label: '1280' },
]

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
})

for (const size of WIDTHS) {
  const page = await browser.newPage({
    viewport: { width: size.width, height: size.height },
  })
  for (const view of VIEWS) {
    await page.goto(`${BASE}${view.path}`, { waitUntil: 'networkidle' })
    const file = `${OUT}/gmp-${view.name}-${size.label}.png`
    await page.screenshot({ path: file, fullPage: true })
    console.log(file)
  }
  await page.close()
}

await browser.close()
