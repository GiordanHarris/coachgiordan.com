import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const indexHtml = join(dist, 'index.html')

if (!existsSync(indexHtml)) {
  throw new Error('dist/index.html is missing. Run vite build first.')
}

copyFileSync(indexHtml, join(dist, '404.html'))

for (const route of ['recruit-ready', 'coaching', 'video-analysis']) {
  const routeDir = join(dist, route)
  mkdirSync(routeDir, { recursive: true })
  copyFileSync(indexHtml, join(routeDir, 'index.html'))
}

console.log('Prepared GitHub Pages route files and 404.html.')
