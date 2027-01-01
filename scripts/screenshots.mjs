import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const BASE = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173'
const OUT = '/opt/cursor/artifacts'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
})

async function capture(path, file, viewport, fullPage) {
  const page = await browser.newPage({ viewport })
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.screenshot({ path: file, fullPage })
  console.log(file)
  await page.close()
}

await capture('/', `${OUT}/hub-desktop-1440.png`, { width: 1440, height: 900 }, true)
await capture(
  '/recruit-ready/',
  `${OUT}/recruit-ready-desktop-1440.png`,
  { width: 1440, height: 900 },
  true,
)
await capture(
  '/recruit-ready/',
  `${OUT}/recruit-ready-mobile-390.png`,
  { width: 390, height: 844 },
  true,
)
await capture(
  '/coaching/',
  `${OUT}/coaching-desktop-1440.png`,
  { width: 1440, height: 900 },
  true,
)
await capture('/', `${OUT}/hub-mobile-390.png`, { width: 390, height: 844 }, false)
await capture(
  '/apply/',
  `${OUT}/apply-mobile-390.png`,
  { width: 390, height: 844 },
  true,
)

await browser.close()
