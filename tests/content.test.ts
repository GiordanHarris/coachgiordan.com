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
    expect(siteConfig.links.applyRecruitReady).toBe('/apply/?offer=college-prep')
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
      'https://gmpswim.com/college-prep/',
      'https://gmpswim.com/coaching/',
      'https://gmpswim.com/video-analysis/',
      'https://gmpswim.com/privacy/',
      'https://gmpswim.com/apply/',
    ]) {
      expect(sitemap).toContain(url)
    }
    expect(sitemap).not.toContain('https://gmpswim.com/recruit-ready/')
    const redirectHtml = readFileSync(join(ROOT, 'public/recruit-ready/index.html'), 'utf8')
    expect(redirectHtml).toContain('http-equiv="refresh"')
    expect(redirectHtml).toContain('url=/college-prep/')
    expect(redirectHtml).toContain("window.location.replace('/college-prep/')")
    expect(redirectHtml).toContain('rel="canonical" href="https://gmpswim.com/college-prep/"')
    expect(redirectHtml).toContain('name="robots" content="noindex"')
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
      'Swim faster. Get stronger. Train smarter. Proven swim and strength coaching.',
    )
    expect(siteConfig.offerings.recruitReady.description).toBe(
      'For high school swimmers preparing for college swimming.',
    )
    expect(siteConfig.hub.featured.title).toBe('VIRTUAL COACHING')
    expect(siteConfig.hub.featured.href).toBe('/apply/')
    expect(siteConfig.hub.approach).toBe(
      'The greatest adaptation with the least wasted volume. Science based, not science bound.',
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
    expect(siteConfig.brand.promise).toBe(
      'Build skill-based speed, real power, and a smarter path to your next level.',
    )
    expect(siteConfig.brand.supporting).toBe(
      "After two Olympic Games and years coaching college swimmers, I'm opening a small number of virtual coaching spots through Gold Medal Performance.",
    )
    expect(siteConfig.meta.hubTitle).toBe(
      'Gold Medal Performance | Giordan Harris | Virtual Swim Coaching',
    )
    expect(siteConfig.meta.hubDescription).toBe(
      'Virtual high-performance swim coaching through Gold Medal Performance, led by two-time Olympian Giordan Harris.',
    )
    expect(siteConfig.credentialsStrip).toBe(
      'ASCA Level 3 | ISCA Bronze | NASM | 2025 Sun Conference Coach of the Year',
    )
    expect(siteConfig.products.recruitReady.billingNote).toBe(
      'Secure Stripe billing for a 6-month coaching commitment. Enrollment and payment happen only after your introductory consultation and signed coaching agreement.',
    )
    expect(siteConfig.products.recruitReady.applySupport).toBe(
      'Takes 3 minutes. Applications are reviewed personally for fit, and qualified athletes are invited to an introductory consultation (parent or guardian joins if under 18).',
    )
    expect(siteConfig.products.recruitReady.process[0]).toBe(
      'Complete your GMP College Prep application.',
    )
    expect(siteConfig.products.recruitReady.faqs[3]?.answer).toBe(
      'Click Apply for GMP College Prep to submit your application. Every application is reviewed for fit, and qualified athletes are invited to an introductory consultation. A parent or guardian must join that call if the swimmer is under 18.',
    )
    expect(siteConfig.products.recruitReady.bottomCta).toEqual({
      heading: 'Ready to train with a plan for college swimming?',
      support:
        'Founding spots are limited to the first 3 athletes or March 31, 2027, whichever comes first. Submit your application for a personal fit review.',
      button: 'Apply for GMP College Prep',
    })
    expect(siteConfig.products.recruitReady.deliverables).toEqual([
      {
        benefit: 'Build explosive power for starts, turns, and finishes:',
        detail:
          'Individualized, swim-specific dryland and strength programming built around progressive overload.',
      },
      {
        benefit: 'Stay healthy and recover faster between heavy training blocks:',
        detail: 'Targeted mobility and recovery protocols matched to your weekly workload.',
      },
      {
        benefit:
          'Sharpen race skills without adding junk yardage or conflicting with your team:',
        detail:
          'Focused swim add-ons designed to complement club practice (never replaces your club coach).',
      },
      {
        benefit:
          'Fix technical leaks in the water and weight room before they become habits:',
        detail: 'Regular swim and strength technique video reviews with a 72-hour turnaround.',
      },
      {
        benefit: 'Learn how the college process works:',
        detail:
          'General education on timelines, what to expect, and questions to ask. This is educational guidance, not personal outreach or advocacy.',
      },
      {
        benefit: 'Understand the US college pathway as an international athlete:',
        detail:
          'General education on the US college process and timeline for international swimmers, with official eligibility and visa rules directed to official sources.',
      },
    ])
    expect(JSON.stringify(siteConfig.products.recruitReady)).not.toContain(
      'central intake form',
    )
    expect(siteConfig.products.recruitReady.founding.upfront).toBe('$1,800 upfront')
    expect(siteConfig.products.recruitReady.founding.upfrontNote).toBe('$300/mo equivalent')
    expect(siteConfig.products.recruitReady.founding.monthly).toBe('$350/month for 6 months')
    expect(siteConfig.products.recruitReady.standard.upfront).toBe('$2,400 upfront')
    expect(siteConfig.products.recruitReady.standard.monthly).toBe('$450/month for 6 months')
    expect(siteConfig.products.recruitReady.guardrailsTitle).toBe('Important limits')
    expect(siteConfig.products.recruitReady.faqs[0]?.question).toBe(
      'Does GMP College Prep guarantee a college roster spot?',
    )
    expect(siteConfig.products.coaching.purpose).toBe(
      'Personalized virtual coaching tailored to training needs, ability level, and goals, including athletes who are not focused on college swimming.',
    )
    expect(siteConfig.products.coaching.whoFor[3]).toBe(
      'Swimmers whose goals are not centered on college swimming.',
    )
    expect(siteConfig.products.coaching.whoNot[0]).toBe(
      'Athletes whose main goal is preparing for college swimming. GMP College Prep may be a better fit.',
    )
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
