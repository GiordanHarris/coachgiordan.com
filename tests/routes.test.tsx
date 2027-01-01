import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { formatDeliverable, siteConfig } from '../src/config/siteConfig'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

function getParagraphByFullText(text: string) {
  return screen.getByText((_, element) => {
    return element?.tagName === 'P' && element.textContent === text
  })
}

describe('routes', () => {
  it('renders the hub offerings tab by default with no dollar figures', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'GIORDAN HARRIS' })).toBeInTheDocument()
    expect(screen.getByText('2x Olympian')).toBeInTheDocument()
    expect(screen.getByText('Swim & Sports Performance Coach')).toBeInTheDocument()
    expect(screen.getByText('Founder, Gold Medal Performance')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Build skill-based speed, real power, and a smarter path to your next level.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "After two Olympic Games and years coaching college swimmers, I'm opening a small number of virtual coaching spots through Gold Medal Performance.",
      ),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Apply' }).length).toBeGreaterThanOrEqual(2)
    for (const link of screen.getAllByRole('link', { name: 'Apply' })) {
      expect(link).toHaveAttribute('href', '/apply/')
    }
    expect(screen.getByRole('heading', { name: 'VIRTUAL COACHING' })).toBeInTheDocument()
    expect(screen.queryByText('Featured Program')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "Who it's for" })).toBeInTheDocument()
    expect(
      screen.getByText(
        'College, post-grad, and international swimmers who want more speed and power without piling on more yardage.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'High school swimmers who want to be ready to compete at the next level.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What you get' })).toBeInTheDocument()
    expect(
      screen.getByText('Swim-specific strength, dryland, mobility, and recovery.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText("Pool sessions built to sit alongside your team's training."),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Swim and lifting technique video review.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('A plan built around your races, schedule, and goals.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Approach' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'The greatest adaptation with the least wasted volume. Science based, not science bound.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Spots are limited so every athlete gets real attention. If you are under 18, a parent or guardian joins the intro call.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText('Elite coaching. Every level. Built around you.')).not.toBeInTheDocument()
    expect(
      screen.queryByText(
        'Individualized swim coaching and strength & conditioning, built on Olympic experience, sports science, and proven training principles.',
      ),
    ).not.toBeInTheDocument()
    expect(screen.getByText('2x')).toBeInTheDocument()
    expect(screen.getByText('Olympian')).toBeInTheDocument()
    expect(screen.getByText('9+')).toBeInTheDocument()
    expect(screen.getByText('years collegiate swim coaching')).toBeInTheDocument()
    expect(screen.getByText('6+')).toBeInTheDocument()
    expect(
      screen.getByText('years collegiate strength & conditioning coaching'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('ASCA Level 3 | ISCA Bronze | NASM | 2025 Sun Conference Coach of the Year'),
    ).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/)
    expect(screen.getByRole('img', { name: 'Gold Medal Performance' })).toHaveAttribute(
      'src',
      '/gmp-metallic-logo.png',
    )
    expect(screen.getAllByText('Gold Medal Performance').length).toBeGreaterThan(0)
    expect(
      screen.getAllByText(
        'Swim faster. Get stronger. Train smarter. Proven swim and strength coaching.',
      ).length,
    ).toBeGreaterThan(0)
    expect(
      screen.getByText('For high school swimmers preparing for college swimming.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'GMP COLLEGE PREP' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'Virtual swim coaching, strength & conditioning, or a combined program.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/Development preview/i)).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Giordan Harris' })).toHaveAttribute(
      'src',
      '/brand/giordan-headshot.jpg',
    )
    expect(screen.getByRole('img', { name: 'Giordan Harris' })).toHaveAttribute(
      'width',
      '512',
    )
    expect(screen.getByRole('img', { name: 'Giordan Harris' })).toHaveAttribute(
      'height',
      '512',
    )
    expect(screen.queryByText('Photo pending.')).not.toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Offerings' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('link', { name: 'Explore GMP College Prep' })).toHaveAttribute(
      'href',
      '/college-prep/',
    )
    expect(screen.getByRole('link', { name: 'Explore 1:1 Coaching' })).toHaveAttribute(
      'href',
      '/coaching/',
    )
    expect(screen.getByRole('link', { name: 'Explore Video Analysis' })).toHaveAttribute(
      'href',
      '/video-analysis/',
    )
    expect(
      screen.getByText('Single-clip swim or lifting technique breakdown with 72-hour turnaround'),
    ).toBeInTheDocument()
    expect(screen.queryByText(/\$/)).not.toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/\$/)
    expect(
      screen.getByText('Science, research, and talk breakdowns'),
    ).toBeInTheDocument()
    expect(screen.getByText(/Free newsletter/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Subscribe Free on Substack/ })).toHaveAttribute(
      'href',
      'https://coachgiordan.substack.com/subscribe',
    )
    expect(screen.queryByText('Coach Giordan', { exact: true })).not.toBeInTheDocument()
    expect(screen.queryByText(/daily/i)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy/')
    expect(screen.getByRole('link', { name: 'coachgiordan@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:coachgiordan@gmail.com',
    )
    expect(screen.getByText('© 2026 Gold Medal Performance')).toBeInTheDocument()
  })

  it('opens the About Me tab from the #about hash', () => {
    renderAt('/#about')
    expect(screen.getByRole('tab', { name: 'About Me' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('heading', { name: 'Coaching Highlights' })).toBeInTheDocument()
  })

  it('renders About Me with the full athlete inventory when expanded and no dollar figures', async () => {
    const user = userEvent.setup()
    renderAt('/?tab=about')
    expect(screen.queryByText(/Development preview/i)).not.toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'About Me' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(
      screen.getByText(siteConfig.about.experience),
    ).toBeInTheDocument()
    expect(screen.getByText(siteConfig.about.bio)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Coaching Highlights' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Recent Athlete Development Cases' }),
    ).toBeInTheDocument()
    expect(screen.queryByText(/verified, anonymized/i)).not.toBeInTheDocument()
    expect(screen.getByText('Science-based, not science-bound')).toBeInTheDocument()
    expect(
      screen.getByText('Every yard and every rep should serve a purpose.'),
    ).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/\$/)

    const showButtons = screen.getAllByRole('button', { name: /show/i })
    for (const button of showButtons) {
      await user.click(button)
    }

    expect(screen.getByText('1x NJCAA National Bronze Medalist')).toBeInTheDocument()
    expect(screen.getByText('13x NJCAA All-Americans')).toBeInTheDocument()
    expect(screen.getByText('2x Scholastic All-American honors')).toBeInTheDocument()
    expect(screen.getByText('2x MSHSAA (MO) State Champions')).toBeInTheDocument()
    expect(screen.getByText('1x MSHSAA (MO) Record Holder')).toBeInTheDocument()
    expect(screen.getByText('201')).toBeInTheDocument()
    expect(screen.getByText('Record-Breaking Performances')).toBeInTheDocument()
    expect(
      screen.getByText(
        '201 record-breaking performances across D1, D2, NAIA, and NJCAA, including 3 pool records.',
      ),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Sun Conference Coach of the Year').length).toBeGreaterThan(0)
    expect(screen.getByText('100 Breaststroke (Female)')).toBeInTheDocument()
    expect(screen.getByText('1:07.43 to 1:02.73')).toBeInTheDocument()
    expect(screen.getByText('4.70-second drop')).toBeInTheDocument()
    expect(screen.getByText('500 Freestyle (Male)')).toBeInTheDocument()
    expect(screen.getByText('4:44.06 to 4:35.16')).toBeInTheDocument()
    expect(screen.getByText('8.90-second drop')).toBeInTheDocument()
    expect(screen.getByText('100 Breaststroke (Male)')).toBeInTheDocument()
    expect(screen.getByText('57.82 to 54.03')).toBeInTheDocument()
    expect(screen.getByText('3.79-second drop')).toBeInTheDocument()
    expect(screen.queryByText(/Pending athlete approval/)).not.toBeInTheDocument()
    expect(screen.queryByText(/\bSam\b|\bMoana\b|\bEli\b/)).not.toBeInTheDocument()
    expect(screen.getAllByText(/Team Marshall Islands/).length).toBeGreaterThan(0)
    expect(document.body.textContent).not.toMatch(/\$/)
  })

  it('shows a GMP College Prep link on the old Recruit Ready path', () => {
    const replace = vi.fn()
    vi.stubGlobal('location', { ...window.location, replace })
    renderAt('/recruit-ready/')
    expect(replace).toHaveBeenCalledWith('/college-prep/')
    expect(screen.getByRole('link', { name: 'GMP College Prep' })).toHaveAttribute(
      'href',
      '/college-prep/',
    )
    vi.unstubAllGlobals()
  })

  it('renders the GMP College Prep product page with the locked 6-month offer', () => {
    renderAt('/college-prep/')
    expect(screen.queryByText(/Development preview/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/No testimonials are published in this preview/i)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'GMP COLLEGE PREP' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Important limits' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'GMP College Prep supports training and college readiness. It does not promise a roster spot or a scholarship.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Parent or guardian must join the introductory call if the swimmer is under 18.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText('GMP College Prep is explicitly not a recruiting agency.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Who it is for' })).toBeInTheDocument()
    expect(
      screen.getByText(
        '6-month offer: individualized swim and strength training for college readiness, with general education on how the college process works.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText('High school swimmers training to meet college-level standards.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Swimmers building race skills, technique, and strength for a college training load.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Athletes who want general education on how the college process works, including timelines, what to expect, and questions to ask.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/Hands-on recruiting mentorship/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/recruiting coach/i)).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '6-month offer' })).toBeInTheDocument()
    expect(screen.getByText('Founding Rate')).toBeInTheDocument()
    expect(screen.getByText('$1,800 upfront')).toBeInTheDocument()
    expect(screen.getByText('$300/mo equivalent')).toBeInTheDocument()
    expect(screen.getByText('or $350/month for 6 months')).toBeInTheDocument()
    expect(screen.getByText('Standard Rate')).toBeInTheDocument()
    expect(screen.getByText('$2,400 upfront')).toBeInTheDocument()
    expect(screen.getByText('or $450/month for 6 months')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What is included (6 months)' })).toBeInTheDocument()
    expect(
      screen.getByText(
        'ASCA Level 3 | ISCA Bronze | NASM | 2025 Sun Conference Coach of the Year',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Secure Stripe billing for a 6-month coaching commitment. Enrollment and payment happen only after your introductory consultation and signed coaching agreement.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Takes 3 minutes. Applications are reviewed personally for fit, and qualified athletes are invited to an introductory consultation (parent or guardian joins if under 18).',
      ),
    ).toBeInTheDocument()
    for (const item of siteConfig.products.recruitReady.deliverables) {
      expect(getParagraphByFullText(formatDeliverable(item))).toBeInTheDocument()
      expect(screen.getByText(item.benefit).tagName).toBe('STRONG')
    }
    expect(
      screen.queryByText('Swim-specific dryland and strength programming'),
    ).not.toBeInTheDocument()
    expect(screen.getByText('Complete your GMP College Prep application.')).toBeInTheDocument()
    expect(screen.queryByText('1. Complete your GMP College Prep application.')).not.toBeInTheDocument()
    expect(screen.queryByText(/central intake form/i)).not.toBeInTheDocument()
    expect(
      screen.getByText(
        'Click Apply for GMP College Prep to submit your application. Every application is reviewed for fit, and qualified athletes are invited to an introductory consultation. A parent or guardian must join that call if the swimmer is under 18.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: 'Ready to train with a plan for college swimming?',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Founding spots are limited to the first 3 athletes or March 31, 2027, whichever comes first. Submit your application for a personal fit review.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/money-back/i)).not.toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/)
    expect(screen.getByRole('heading', { name: 'Weekly rhythm and communication' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Application process' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Recent Athlete Development Cases' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Verified results' })).not.toBeInTheDocument()
    expect(screen.getByText('100 Breaststroke (Female)')).toBeInTheDocument()
    expect(screen.getByText('1:07.43 to 1:02.73')).toBeInTheDocument()
    expect(screen.getByText('4.70-second drop')).toBeInTheDocument()
    expect(screen.getByText('100 Breaststroke (Male)')).toBeInTheDocument()
    expect(screen.getByText('57.82 to 54.03')).toBeInTheDocument()
    expect(screen.getByText('3.79-second drop')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'FAQ' })).toBeInTheDocument()
    expect(
      screen.getByText('Does GMP College Prep guarantee a college roster spot?'),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Does GMP College Prep guarantee that I will be recruited?'),
    ).not.toBeInTheDocument()
    expect(screen.queryByText('Pricing to be confirmed')).not.toBeInTheDocument()
    expect(screen.queryByText('Performance Coaching')).not.toBeInTheDocument()
    expect(screen.queryByText(/One locked 6-month offer/)).not.toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Apply for GMP College Prep' }).length).toBeGreaterThanOrEqual(3)
    for (const link of screen.getAllByRole('link', { name: 'Apply for GMP College Prep' })) {
      expect(link).toHaveAttribute('href', siteConfig.links.applyRecruitReady)
    }
    expect(screen.getAllByRole('link', { name: 'Back to Hub' })[0]).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: 'About Me' })).toHaveAttribute(
      'href',
      '/?tab=about',
    )
    expect(
      screen.getByRole('link', { name: 'Individualized 1:1 Coaching' }),
    ).toHaveAttribute('href', '/coaching/')
  })

  it('renders the 1:1 coaching product page with published pathway pricing', () => {
    renderAt('/coaching/')
    expect(screen.queryByText(/Development preview/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/No testimonials are published in this preview/i)).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'INDIVIDUALIZED 1:1 COACHING' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Personalized virtual coaching tailored to training needs, ability level, and goals, including athletes who are not focused on college swimming.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Swimmers whose goals are not centered on college swimming.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Athletes whose main goal is preparing for college swimming. GMP College Prep may be a better fit.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('Swim Only 1:1')).toBeInTheDocument()
    expect(screen.getByText('Strength & Conditioning Only 1:1')).toBeInTheDocument()
    expect(screen.getByText('Combined 1:1 (Swim + S&C)')).toBeInTheDocument()
    expect(screen.getAllByText('$225/month')).toHaveLength(2)
    expect(screen.getByText('$300/month')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Does not include recruiting services. GMP College Prep focuses on training and college readiness, with general education on how the college process works.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Recent Athlete Development Cases' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('Pricing to be confirmed')).not.toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Apply for Swim 1:1' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Apply for Swim 1:1' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyCoachingSwim,
    )
    expect(screen.getAllByRole('link', { name: 'Apply for Strength 1:1' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyCoachingStrength,
    )
    expect(screen.getAllByRole('link', { name: 'Apply for Combined 1:1' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyCoachingCombined,
    )
    expect(
      screen.getByText(
        'Use Apply for Swim 1:1, Apply for Strength 1:1, or Apply for Combined 1:1 to open the central intake form. Applications are reviewed, and qualified applicants are invited to an introductory consultation.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/Use Apply for 1:1 Coaching/)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GMP College Prep' })).toHaveAttribute(
      'href',
      '/college-prep/',
    )
  })

  it('renders the standalone video analysis page with locked pricing', () => {
    renderAt('/video-analysis/')
    expect(screen.queryByText(/Development preview/i)).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'STANDALONE VIDEO ANALYSIS' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Founding Beta' })).toBeInTheDocument()
    expect(screen.getByText('$50 per clip')).toBeInTheDocument()
    expect(
      screen.getByText('First 5 clips or January 15, 2027, whichever comes first.'),
    ).toBeInTheDocument()
    expect(screen.getByText('$95')).toBeInTheDocument()
    expect(screen.getByText('$75')).toBeInTheDocument()
    expect(
      screen.getByText(
        '100% of the $50 Founding Beta clip fee is credited toward GMP College Prep if you enroll within 14 days.',
      ),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Request Founding Beta' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyVideoBeta,
    )
    expect(screen.getAllByRole('link', { name: 'Request Swim / Race Analysis' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyVideoSwim,
    )
    expect(screen.getAllByRole('link', { name: 'Request Lifting Analysis' })[0]).toHaveAttribute(
      'href',
      siteConfig.links.applyVideoLifting,
    )
    expect(screen.getAllByRole('link', { name: 'Back to Hub' })[0]).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'About Me' })).toHaveAttribute(
      'href',
      '/?tab=about',
    )
    expect(screen.getByRole('link', { name: 'GMP College Prep' })).toHaveAttribute(
      'href',
      '/college-prep/',
    )
    expect(
      screen.getByRole('link', { name: 'Individualized 1:1 Coaching' }),
    ).toHaveAttribute('href', '/coaching/')
  })

  it('renders the privacy notice and a real not-found page', () => {
    const privacy = renderAt('/privacy/')
    expect(screen.getByRole('heading', { name: 'PRIVACY NOTICE' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Athletes Under 18 / Parent & Guardian Consent' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/never sold to third parties/)).toBeInTheDocument()
    expect(screen.getAllByText(/native intake form on gmpswim.com/).length).toBeGreaterThan(0)
    expect(screen.queryByText(/Google Form/)).not.toBeInTheDocument()
    expect(screen.getByText(/Athletes under 18 should have a parent or legal guardian/)).toBeInTheDocument()
    expect(screen.getAllByText(/Gold Medal Performance/).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'coachgiordan@gmail.com' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Privacy' })[0]).toHaveAttribute(
      'href',
      '/privacy/',
    )
    expect(screen.queryByText(/Terms/)).not.toBeInTheDocument()
    privacy.unmount()

    renderAt('/missing-page')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/')
  })
})
