import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const indexHtmlPath = join(dist, 'index.html')

if (!existsSync(indexHtmlPath)) {
  throw new Error('dist/index.html is missing. Run vite build first.')
}

const pages = [
  {
    dir: 'college-prep',
    title: 'GMP College Prep | Gold Medal Performance',
    description:
      'Individualized swim and strength coaching for club and high school swimmers preparing for collegiate and higher-level competition.',
    url: 'https://gmpswim.com/college-prep/',
  },
  {
    dir: 'coaching',
    title: 'Individualized Swim & Strength Coaching | Gold Medal Performance',
    description:
      'Personalized virtual swim coaching, swim-specific strength and conditioning, or both, built around the athlete.',
    url: 'https://gmpswim.com/coaching/',
  },
  {
    dir: 'video-analysis',
    title: 'Standalone Video Analysis | Gold Medal Performance',
    description:
      'Single-clip swim or lifting technique breakdown with 72-hour turnaround.',
    url: 'https://gmpswim.com/video-analysis/',
  },
  {
    dir: 'privacy',
    title: 'Privacy Notice | Gold Medal Performance',
    description:
      'How Gold Medal Performance collects, uses, and protects inquiry and application information.',
    url: 'https://gmpswim.com/privacy/',
  },
  {
    dir: 'apply',
    title: 'Apply | Gold Medal Performance',
    description:
      'Submit a Gold Medal Performance intake application for virtual coaching, Video Analysis, or GMP College Prep.',
    url: 'https://gmpswim.com/apply/',
  },
]

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Missing expected tag for ${replacement}`)
  }
  return html.replace(pattern, replacement)
}

function applyMeta(html, page) {
  let next = html
  next = replaceTag(next, /<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${page.description}" />`,
  )
  next = replaceTag(
    next,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${page.url}" />`,
  )
  next = replaceTag(
    next,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${page.url}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${page.title}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${page.description}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${page.title}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${page.description}" />`,
  )
  return next
}

const indexHtml = readFileSync(indexHtmlPath, 'utf8')

for (const page of pages) {
  const routeDir = join(dist, page.dir)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(join(routeDir, 'index.html'), applyMeta(indexHtml, page))
}

const redirectSource = join(process.cwd(), 'public/recruit-ready/index.html')
const redirectDir = join(dist, 'recruit-ready')
mkdirSync(redirectDir, { recursive: true })
writeFileSync(join(redirectDir, 'index.html'), readFileSync(redirectSource, 'utf8'))

if (!existsSync(join(dist, '404.html'))) {
  throw new Error('dist/404.html is missing. Keep the real not-found page in public/.')
}

if (!existsSync(join(dist, 'recruit-ready/index.html'))) {
  throw new Error('dist/recruit-ready/index.html is missing. Keep the static redirect page.')
}

console.log('Prepared GitHub Pages route files with per-page metadata.')
