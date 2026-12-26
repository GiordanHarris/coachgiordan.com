import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  approvedPriceTokens,
  preservedAthleteEntries,
  siteConfig,
} from '../src/config/siteConfig'

const ROOT = join(import.meta.dirname, '..')
const SCAN_DIRS = ['src', 'public', 'index.html', 'scripts']
const SKIP_EXT = new Set(['.png', '.svg', '.jpg', '.jpeg', '.webp', '.ico'])

const REQUIRED_ATHLETE_ENTRIES = [
  '1x NJCAA National Bronze Medalist',
  '13x NJCAA All-Americans',
  '2x Scholastic All-American honors',
  '2x MSHSAA (MO) State Champions',
  '1x MSHSAA (MO) Record Holder',
]

const APPROVED_PRICE_AMOUNTS = new Set([
  '1,800',
  '300',
  '350',
  '2,400',
  '450',
  '225',
  '50',
  '95',
  '75',
])

function collectFiles(target: string): string[] {
  const full = join(ROOT, target)
  const stats = statSync(full)
  if (stats.isFile()) {
    return [full]
  }

  const files: string[] = []
  for (const entry of readdirSync(full)) {
    const next = join(full, entry)
    const nextStats = statSync(next)
    if (nextStats.isDirectory()) {
      files.push(...collectFiles(join(target, entry)))
    } else {
      files.push(next)
    }
  }
  return files
}

function readableProjectFiles(): string[] {
  return SCAN_DIRS.flatMap((entry) => collectFiles(entry)).filter((file) => {
    const ext = file.slice(file.lastIndexOf('.'))
    return !SKIP_EXT.has(ext)
  })
}

describe('content rules', () => {
  it('keeps every live athlete achievement entry, including the five omitted from the handoff screenshots', () => {
    for (const entry of REQUIRED_ATHLETE_ENTRIES) {
      expect(preservedAthleteEntries).toContain(entry)
    }
    expect(preservedAthleteEntries).toHaveLength(22)
  })

  it('uses the exact approved prices and no invented dollar amounts', () => {
    const blob = JSON.stringify(siteConfig)
    for (const token of [
      '$350/month',
      '$1,800',
      '$450/month',
      '$2,400',
      '$225/month',
      '$300/month',
      '$50',
    ]) {
      expect(blob).toContain(token)
    }
    expect(blob).not.toContain('Pricing to be confirmed')
    expect(blob.toLowerCase()).not.toContain('most popular')

    for (const file of readableProjectFiles()) {
      const text = readFileSync(file, 'utf8')
      const amounts = [...text.matchAll(/\$([0-9][0-9,]*)/g)].map((match) => match[1])
      for (const amount of amounts) {
        expect(APPROVED_PRICE_AMOUNTS.has(amount), `${file} has unapproved price $${amount}`).toBe(
          true,
        )
      }
    }
    expect(approvedPriceTokens.length).toBeGreaterThan(0)
  })

  it('contains zero em dashes or en dashes and no banned phrases', () => {
    for (const file of readableProjectFiles()) {
      const text = readFileSync(file, 'utf8')
      expect(text, file).not.toMatch(/\u2014|\u2013/)
      expect(text, file).not.toMatch(/Olympic Coach/)
      expect(text.toLowerCase(), file).not.toContain('clinic')
      expect(text, file).not.toContain('Development preview. Not published. Pending owner approval.')
      expect(text, file).not.toContain('No testimonials are published in this preview.')
    }
  })

  it('preserves locked destinations and brand assets', () => {
    expect(siteConfig.links.application).toBe('/apply/')
    expect(siteConfig.links.applyRecruitReady).toBe('/apply/?offer=recruit-ready')
    expect(siteConfig.links.applyCoachingSwim).toBe('/apply/?offer=coaching-swim')
    expect(siteConfig.links.applyCoachingStrength).toBe(
      '/apply/?offer=coaching-strength',
    )
    expect(siteConfig.links.applyCoachingCombined).toBe(
      '/apply/?offer=coaching-combined',
    )
    expect(siteConfig.links.applyVideoBeta).toBe('/apply/?offer=video-beta')
    expect(siteConfig.links.applyVideoSwim).toBe('/apply/?offer=video-swim')
    expect(siteConfig.links.applyVideoLifting).toBe('/apply/?offer=video-lifting')
    expect(siteConfig.links.substack).toBe('https://coachgiordan.substack.com/')
    expect(siteConfig.links.substackSubscribe).toBe(
      'https://coachgiordan.substack.com/subscribe',
    )
    expect(siteConfig.links.youtube).toBe('https://www.youtube.com/@coachgiordan')
    expect(siteConfig.links.instagramScg).toBe(
      'https://www.instagram.com/swimcoachgiordan/',
    )
    expect(siteConfig.links.instagramGmp).toBe(
      'https://www.instagram.com/goldmedalperformance/',
    )
    expect(siteConfig.links.email).toBe('coachgiordan@gmail.com')
    expect(siteConfig.brand.logoSrc).toBe('/gmp-metallic-logo.png')
    expect(existsSync(join(ROOT, 'public/gmp-metallic-logo.png'))).toBe(true)
    expect(siteConfig.brand.photoUrl).toBe('/brand/giordan-headshot.jpg')
    const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8')
    expect(indexHtml).toContain('GMP_logo-one-colour_white_v0.2.svg')
    expect(indexHtml).not.toContain('GMP_logo-one-colour_black_v0.2.svg')
    expect(indexHtml).not.toContain('GMP_avatar-1080_gold-on-onyx_v0.2.png')
    expect(indexHtml).not.toContain('noindex')
    expect(indexHtml).not.toContain('nofollow')
    expect(indexHtml).toContain('rel="canonical" href="https://gmpswim.com/"')
    expect(indexHtml).toContain('property="og:url" content="https://gmpswim.com/"')
    expect(indexHtml).toContain('property="og:image" content="https://gmpswim.com/og-image.png"')
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"')
    expect(indexHtml).toContain('rel="manifest" href="/site.webmanifest"')
    expect(indexHtml).toContain('"@type": "Person"')
    expect(indexHtml).toContain('"@type": "Organization"')
    expect(indexHtml).toContain('coachgiordan@gmail.com')
    expect(readFileSync(join(ROOT, 'public/CNAME'), 'utf8')).toBe('gmpswim.com\n')
    expect(readFileSync(join(ROOT, 'public/robots.txt'), 'utf8')).toContain(
      'Sitemap: https://gmpswim.com/sitemap.xml',
    )
    const sitemap = readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8')
    for (const url of [
      'https://gmpswim.com/',
      'https://gmpswim.com/recruit-ready/',
      'https://gmpswim.com/coaching/',
      'https://gmpswim.com/video-analysis/',
      'https://gmpswim.com/privacy/',
      'https://gmpswim.com/apply/',
    ]) {
      expect(sitemap).toContain(url)
    }
    expect(existsSync(join(ROOT, 'public/og-image.png'))).toBe(true)
    expect(existsSync(join(ROOT, 'public/404.html'))).toBe(true)
    expect(readFileSync(join(ROOT, 'public/404.html'), 'utf8')).toContain('Page not found')
    expect(readFileSync(join(ROOT, 'public/404.html'), 'utf8')).toContain('Back to Home')
    const css = readFileSync(join(ROOT, 'src/index.css'), 'utf8')
    expect(css).toContain('--page-max: 70rem')
    expect(css).toContain('--page-max-apply: 46rem')
    expect(css).toContain('--page-max-privacy: 50rem')
    expect(css).toContain('--ink: #0b0d10')
    expect(css).toContain('--card: #14181d')
    expect(css).toContain('--white: #f7f8fa')
    expect(css).toContain('--gold: #c9a32c')
    expect(css).toContain('--border: #3a434d')
    expect(css).toContain('--muted: #9aa4ae')
    expect(css).toContain('--secondary: #b9c2cb')
    expect(css).not.toContain('.accent-bar')
    expect(css.toLowerCase()).not.toContain('#ffd60a')
    expect(css.toLowerCase()).not.toContain('#1478b0')
    expect(css).not.toMatch(/linear-gradient|radial-gradient/)
    expect(siteConfig.offerings.resources[0]?.title).toBe(
      'Science, research, and talk breakdowns',
    )
    expect(siteConfig.offerings.resources[0]?.cta).toBe('Subscribe Free on Substack')
    expect(siteConfig.offerings.resources[0]?.url).toBe(
      'https://coachgiordan.substack.com/subscribe',
    )
    expect(siteConfig.brand.slogan).toBe(
      'Swim faster. Get stronger. Train smarter. Science-based, not science-bound. Proven swim and strength coaching.',
    )
    expect(siteConfig.offerings.recruitReady.description).toBe(
      'For club, high school, and international athletes aspiring to swim in college.',
    )
    expect(siteConfig.products.recruitReady.audience).toBe(
      'For club, high school, and international athletes aspiring to swim in college.',
    )
    expect(siteConfig.offerings.oneToOne.description).toBe(
      'Virtual swim coaching, strength & conditioning, or a combined program.',
    )
    expect(siteConfig.about.highlightsTitle).toBe('Coaching Highlights')
    expect(siteConfig.about.caseStudiesTitle).toBe(
      'Recent Athlete Development Cases',
    )
    expect(siteConfig.about.philosophyAnchor).toBe(
      'Science-based, not science-bound',
    )
    expect(JSON.stringify(siteConfig).toLowerCase()).not.toContain(
      'verified anonymized',
    )
    expect(JSON.stringify(siteConfig).toLowerCase()).not.toContain(
      'verified, anonymized',
    )
    expect(siteConfig.about.bio).toContain(
      'I trained and competed in over 26 countries with coaches around the world',
    )
    expect(siteConfig.offerings.videoAnalysis.href).toBe('/video-analysis/')
    expect(siteConfig.offerings.videoAnalysis.cta).toBe('Explore Video Analysis')
    expect(siteConfig.products.recruitReady.purpose.startsWith('6-month offer')).toBe(true)
    expect(siteConfig.products.recruitReady.deliverablesTitle).toBe(
      'What is included (6 months)',
    )
    expect(siteConfig.products.recruitReady.guardrailsTitle).toBe('Important limits')
    expect(JSON.stringify(siteConfig)).not.toContain('/terms')
  })

  it('keeps zero old Google Form URLs and zero em dashes in src and public', () => {
    for (const dir of ['src', 'public']) {
      for (const file of collectFiles(dir)) {
        const ext = file.slice(file.lastIndexOf('.'))
        if (SKIP_EXT.has(ext)) {
          continue
        }
        const text = readFileSync(file, 'utf8')
        expect(text, file).not.toContain('docs.google.com/forms')
        expect(text, file).not.toMatch(/\u2014/)
      }
    }
  })

  it('uses the confirmed award title, 201 record-breaking scope, and verified case studies', () => {
    const blob = JSON.stringify(siteConfig)
    expect(blob).toContain('Sun Conference Coach of the Year')
    expect(blob).not.toContain("Women's Swimming")
    expect(siteConfig.about.highlights[0]?.value).toBe('201')
    expect(siteConfig.about.highlights[0]?.label).toBe('Record-Breaking Performances')
    expect(siteConfig.about.highlights[0]?.detail).toContain(
      'D1, D2, NAIA, and NJCAA, including 3 pool records',
    )
    expect(siteConfig.about.highlights[0]?.detail.toLowerCase()).not.toContain('program record')
    expect(siteConfig.about.highlights[2]?.detail).toContain('10+ straight semesters')
    expect(siteConfig.about.athleteGroups[1]?.items).toContain('5x NAIA All-Americans')
    expect(siteConfig.about.caseStudies).toEqual([
      {
        id: '100-breaststroke-female',
        event: '100 Breaststroke (Female)',
        start: '1:07.43',
        end: '1:02.73',
        timeframe: '2 seasons',
        drop: '4.70-second drop',
      },
      {
        id: '500-freestyle-male',
        event: '500 Freestyle (Male)',
        start: '4:44.06',
        end: '4:35.16',
        timeframe: '1 season of swim and strength training',
        drop: '8.90-second drop',
      },
      {
        id: '100-breaststroke-male',
        event: '100 Breaststroke (Male)',
        start: '57.82',
        end: '54.03',
        timeframe: '3 seasons',
        drop: '3.79-second drop',
      },
    ])
    expect(blob).not.toMatch(/\bSam\b|\bMoana\b|\bEli\b/)
    expect(blob).not.toContain('Pending athlete approval')
  })
})
