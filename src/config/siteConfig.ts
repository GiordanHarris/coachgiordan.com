export type TabId = 'offerings' | 'about'

export type AthleteGroup = {
  id: string
  title: string
  items: string[]
}

export type CareerHighlight = {
  value: string
  label: string
  detail: string
}

export type CaseStudy = {
  id: string
  event: string
  start: string
  end: string
  timeframe: string
  drop: string
}

export type FaqItem = {
  question: string
  answer: string
}

export const siteConfig = {
  brand: {
    name: 'Gold Medal Performance',
    shortName: 'GMP',
    logoSrc: '/gmp-metallic-logo.png',
    logoAlt: 'Gold Medal Performance',
    logoBlackSrc: '/brand/GMP_logo-one-colour_black_v0.2.svg',
    scgLogoSrc: '/brand/SCG_logo-horizontal_white_v0.2.svg',
    avatarSrc: '/brand/GMP_avatar-1080_gold-on-onyx_v0.2.png',
    monogram: 'GH',
    photoUrl: '/brand/giordan-headshot.jpg',
    photoAlt: 'Giordan Harris',
    personName: 'GIORDAN HARRIS',
    title: '2x Olympian | Swim & Sports Performance Coach',
    founder: 'Founder, Gold Medal Performance',
    promise: 'Build skill-based speed, real power, and a smarter path to your next level.',
    supporting:
      "After two Olympic Games and years coaching college swimmers, I'm opening a small number of virtual coaching spots through Gold Medal Performance.",
    slogan:
      'Swim faster. Get stronger. Train smarter. Proven swim and strength coaching.',
    applyCta: 'Apply',
  },
  meta: {
    hubTitle: 'Gold Medal Performance | Giordan Harris | Virtual Swim Coaching',
    hubDescription:
      'Virtual high-performance swim coaching through Gold Medal Performance, led by two-time Olympian Giordan Harris.',
    recruitReadyTitle: 'GMP College Prep | Gold Medal Performance',
    recruitReadyDescription:
      'Individualized swim and strength coaching for club and high school swimmers preparing for collegiate and higher-level competition.',
    coachingTitle: 'Individualized Swim & Strength Coaching | Gold Medal Performance',
    coachingDescription:
      'Personalized virtual swim coaching, swim-specific strength and conditioning, or both, built around the athlete.',
    videoAnalysisTitle: 'Standalone Video Analysis | Gold Medal Performance',
    videoAnalysisDescription:
      'Single-clip swim or lifting technique breakdown with 72-hour turnaround.',
    privacyTitle: 'Privacy Notice | Gold Medal Performance',
    privacyDescription:
      'How Gold Medal Performance collects, uses, and protects inquiry and application information.',
    applyTitle: 'Apply | Gold Medal Performance',
    applyDescription:
      'Submit a Gold Medal Performance intake application for virtual coaching, Video Analysis, or GMP College Prep.',
    notFoundTitle: 'Page not found | Gold Medal Performance',
    notFoundDescription: 'The page you requested could not be found.',
    ogImage: 'https://gmpswim.com/og-image.png',
    siteUrl: 'https://gmpswim.com',
  },
  credibility: [
    { value: '2x', label: 'Olympian' },
    { value: '9+', label: 'years collegiate swim coaching' },
    { value: '6+', label: 'years collegiate strength & conditioning coaching' },
  ],
  credentialsStrip:
    'ASCA Level 3 | ISCA Bronze | NASM | 2025 Sun Conference Coach of the Year',
  tabs: {
    offerings: 'Offerings',
    about: 'About Me',
  },
  links: {
    application: '/apply/',
    applyRecruitReady: '/apply/?offer=college-prep',
    applyCoachingSwim: '/apply/?offer=coaching-swim',
    applyCoachingStrength: '/apply/?offer=coaching-strength',
    applyCoachingCombined: '/apply/?offer=coaching-combined',
    applyVideoBeta: '/apply/?offer=video-beta',
    applyVideoSwim: '/apply/?offer=video-swim',
    applyVideoLifting: '/apply/?offer=video-lifting',
    substack: 'https://coachgiordan.substack.com/',
    substackSubscribe: 'https://coachgiordan.substack.com/subscribe',
    youtube: 'https://www.youtube.com/@coachgiordan',
    instagramScg: 'https://www.instagram.com/swimcoachgiordan/',
    instagramGmp: 'https://www.instagram.com/goldmedalperformance/',
    email: 'coachgiordan@gmail.com',
    privacy: '/privacy/',
  },
  handles: {
    youtube: '@coachgiordan',
    instagramScg: '@swimcoachgiordan',
    instagramGmp: '@goldmedalperformance',
  },
  hub: {
    featured: {
      badge: 'Now Open',
      title: 'VIRTUAL COACHING',
      description:
        'A small number of virtual coaching spots through Gold Medal Performance for swimmers who want more speed and power with a plan built around their races, schedule, and goals.',
      cta: 'Apply',
      href: '/apply/',
    },
    whoForTitle: "Who it's for",
    whoFor: [
      'College, post-grad, and international swimmers who want more speed and power without piling on more yardage.',
      'High school swimmers who want to be ready to compete at the next level.',
    ],
    whatYouGetTitle: 'What you get',
    whatYouGet: [
      'Swim-specific strength, dryland, mobility, and recovery.',
      "Pool sessions built to sit alongside your team's training.",
      'Swim and lifting technique video review.',
      'A plan built around your races, schedule, and goals.',
    ],
    approachTitle: 'Approach',
    approach:
      'The greatest adaptation with the least wasted volume. Science based, not science bound.',
    close:
      'Spots are limited so every athlete gets real attention. If you are under 18, a parent or guardian joins the intro call.',
    closeCta: 'Apply',
  },
  offerings: {
    recruitReady: {
      title: 'GMP COLLEGE PREP',
      description:
        'For high school swimmers preparing for college swimming.',
      cta: 'Explore GMP College Prep',
      href: '/college-prep/',
    },
    oneToOne: {
      title: 'INDIVIDUALIZED 1:1 COACHING',
      description:
        'Virtual swim coaching, strength & conditioning, or a combined program.',
      tags: ['Swim', 'Strength', 'Combined'],
      cta: 'Explore 1:1 Coaching',
      href: '/coaching/',
    },
    videoAnalysis: {
      title: 'STANDALONE VIDEO ANALYSIS',
      description:
        'Single-clip swim or lifting technique breakdown with 72-hour turnaround',
      cta: 'Explore Video Analysis',
      href: '/video-analysis/',
    },
    resourcesTitle: 'Free Resources',
    resources: [
      {
        id: 'substack',
        title: 'Science, research, and talk breakdowns',
        description:
          'Free newsletter with evidence-based swimming research, training physiology, strength development and practical coaching insights.',
        cta: 'Subscribe Free on Substack',
        url: 'https://coachgiordan.substack.com/subscribe',
      },
      {
        id: 'youtube',
        title: 'YouTube',
        description:
          'Technique analysis, training methods, race strategy and sports performance insights from @coachgiordan.',
        cta: 'Watch on YouTube',
        url: 'https://www.youtube.com/@coachgiordan',
      },
    ],
    socialTitle: 'Follow',
    socials: [
      {
        id: 'scg',
        name: 'Swim Coach Giordan',
        handle: '@swimcoachgiordan',
        description: 'Swimming science, training and technique.',
        url: 'https://www.instagram.com/swimcoachgiordan/',
      },
      {
        id: 'gmp',
        name: 'Gold Medal Performance',
        handle: '@goldmedalperformance',
        description: 'Strength, power and athletic development.',
        url: 'https://www.instagram.com/goldmedalperformance/',
      },
    ],
  },
  about: {
    experience:
      'Nearly two decades of experience as an Olympic athlete and collegiate and club coach, distilled into individualized training built around you.',
    bio: "I'm Giordan Harris, a two-time Olympian representing the Marshall Islands, former collegiate head swim coach, international national-team coach, and sports performance coach. I founded Gold Medal Performance to bring an integrated approach to swimming and athletic development, with training built around the athlete, not a one-size-fits-all system. I trained and competed in over 26 countries with coaches around the world and incorporate the best of everything I learned for my athletes. I built GMP to give athletes the coaching, training, and knowledge I felt was missing so they can reach the next level.",
    highlightsTitle: 'Coaching Highlights',
    highlights: [
      {
        value: '201',
        label: 'Record-Breaking Performances',
        detail:
          '201 record-breaking performances across D1, D2, NAIA, and NJCAA, including 3 pool records.',
      },
      {
        value: '96%+',
        label: 'Athlete Retention',
        detail:
          '96.9% and 97.4% retention across the last 2 college seasons.',
      },
      {
        value: '10+',
        label: 'Consecutive Semesters',
        detail:
          'CSCAA Scholar All-America team recognition across 10+ straight semesters.',
      },
      {
        value: '2025',
        label: 'Sun Conference Coach of the Year',
        detail: 'Sun Conference Coach of the Year.',
      },
    ] satisfies CareerHighlight[],
    athletesTitle: 'Athlete Results & Achievements',
    athletesIntro:
      'Athletes coached and worked with. Some athletes may appear in more than one category. Counts do not claim sole responsibility for every result.',
    athleteGroups: [
      {
        id: 'international',
        title: 'International & National',
        items: [
          '1x Tokyo 2020 Olympic athlete',
          '1x Paris 2024 Olympic athlete',
          '1x 2018 FINA World Championships athlete',
          '1x 2022 FINA World Junior Championships qualifier',
          '1x 2022 Pan Am Age Group Championships qualifier',
          '2x U.S. Olympic Trials qualifiers',
          '3x U.S. Open qualifiers',
          '1x Canadian Olympic Trials qualifier',
          '13x Futures qualifiers',
          '5x Winter Juniors qualifiers',
          '2x NCSA qualifiers',
        ],
      },
      {
        id: 'collegiate',
        title: 'Collegiate & High School',
        items: [
          '1x NCAA D2 National Qualifier',
          '5x NAIA All-Americans',
          '1x Sun Conference Champion',
          '5x NAIA Champions of Character awards',
          '2x NJCAA National Champion',
          '1x NJCAA National Runner-Up',
          '1x NJCAA National Bronze Medalist',
          '13x NJCAA All-Americans',
          '2x Scholastic All-American honors',
          '2x MSHSAA (MO) State Champions',
          '1x MSHSAA (MO) Record Holder',
        ],
      },
    ] satisfies AthleteGroup[],
    caseStudiesTitle: 'Recent Athlete Development Cases',
    caseStudiesIntro: '',
    caseStudies: [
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
    ] satisfies CaseStudy[],
    philosophyTitle: 'How I Coach',
    philosophyAnchor: 'Science-based, not science-bound',
    philosophyBody: [
      'I combine technical skill development, targeted energy-system training, progressive overload, and individualized periodization in the pool and weight room.',
      "The goal is not simply to train harder or accumulate more volume. It's to create the right adaptations at the right time, based on the individual athlete and their goals.",
    ],
    trainingAnchor: 'Every yard and every rep should serve a purpose.',
    trainingLines: [
      "We don't chase volume.",
      'No mindless yardage. No sprint-only shortcuts.',
      'We train for adaptation, not exhaustion.',
    ],
    credentialsTitle: 'Credentials',
    credentials: [
      '2x Olympian, Team Marshall Islands (London 2012, Rio 2016)',
      'Head Coach, Team Marshall Islands, 2024 World Aquatics Long Course Championships',
      'Assistant National Team Coach, Team Marshall Islands, 2018 FINA Short Course World Championships',
      '2025 Sun Conference Coach of the Year',
      '9+ years collegiate swim coaching',
      '6+ years collegiate strength and conditioning coaching',
    ],
    ctaLead: 'Ready to explore coaching built around you?',
    ctaOfferings: 'View Offerings',
    ctaApply: 'Apply',
    ctaRecruitReady: 'Explore GMP College Prep',
    ctaCoaching: 'Explore 1:1 Coaching',
  },
  products: {
    applyRecruitReady: 'Apply for GMP College Prep',
    applyCoaching: 'Apply for 1:1 Coaching',
    requestVideoAnalysis: 'Request Video Analysis',
    returnHub: 'Back to Hub',
    returnAbout: 'About Me',
    siblingRecruitReady: 'GMP College Prep',
    siblingCoaching: 'Individualized 1:1 Coaching',
    siblingVideoAnalysis: 'Video Analysis',
    process: [
      'Submit the central intake form.',
      'Applications are reviewed for fit.',
      'Qualified applicants are invited to an introductory consultation.',
      'Enrollment follows the published offer after the consultation and agreement.',
      'Onboarding begins after enrollment.',
    ],
    recruitReady: {
      title: 'GMP COLLEGE PREP',
      audience:
        'For club, high school, and international athletes aspiring to swim in college.',
      purpose:
        '6-month offer: individualized swim and strength training for college readiness, with general education on how the college process works.',
      whoFor: [
        'High school swimmers training to meet college-level standards.',
        'Swimmers building race skills, technique, and strength for a college training load.',
        'Athletes who want general education on how the college process works, including timelines, what to expect, and questions to ask.',
      ],
      whoNot: [
        'Swimmers who want a recruiting agency to contact schools, negotiate scholarships, or promise placement.',
        'Athletes whose main goal is general improvement without a collegiate or higher-level focus. Individualized 1:1 Coaching may be a better fit.',
      ],
      offerTitle: '6-month offer',
      founding: {
        name: 'Founding Rate',
        window: 'First 3 athletes or March 31, 2027, whichever comes first.',
        upfront: '$1,800 upfront',
        upfrontNote: '$300/mo equivalent',
        monthly: '$350/month for 6 months',
      },
      standard: {
        name: 'Standard Rate',
        window: 'After the 3 founding spots.',
        upfront: '$2,400 upfront',
        monthly: '$450/month for 6 months',
      },
      billingNote:
        'Secure Stripe billing for a 6-month coaching commitment. Enrollment and payment happen only after your introductory consultation and signed coaching agreement.',
      applySupport:
        'Takes 3 minutes. Applications are reviewed personally for fit, and qualified athletes are invited to an introductory consultation (parent or guardian joins if under 18).',
      process: [
        'Complete your GMP College Prep application.',
        'Applications are reviewed for fit.',
        'Qualified applicants are invited to an introductory consultation.',
        'Enrollment follows the published offer after the consultation and agreement.',
        'Onboarding begins after enrollment.',
      ],
      deliverablesTitle: 'What is included (6 months)',
      deliverables: [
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
      ],
      rhythmTitle: 'Weekly rhythm and communication',
      rhythm: [
        'Workouts delivered Sunday by 6:00 PM ET.',
        'Friday check-in with Sunday adjustments.',
        '24-hour weekday and 48-hour weekend replies in one dedicated channel.',
      ],
      guardrailsTitle: 'Important limits',
      guardrails: [
        'GMP College Prep supports training and college readiness. It does not promise a roster spot or a scholarship.',
        'Parent or guardian must join the introductory call if the swimmer is under 18.',
        'GMP College Prep is explicitly not a recruiting agency.',
      ],
      results:
        'Recent athlete development cases are listed below and on the About Me tab.',
      bottomCta: {
        heading: 'Ready to train with a plan for college swimming?',
        support:
          'Founding spots are limited to the first 3 athletes or March 31, 2027, whichever comes first. Submit your application for a personal fit review.',
        button: 'Apply for GMP College Prep',
      },
      faqs: [
        {
          question: 'Does GMP College Prep guarantee a college roster spot?',
          answer:
            'No. GMP College Prep supports training and college readiness. It does not promise a roster spot or a scholarship.',
        },
        {
          question: 'Is GMP College Prep a recruiting agency?',
          answer:
            'No. GMP College Prep is athlete development. It does not recruit athletes for schools, negotiate scholarships, or contact coaches on an athlete\'s behalf. The athlete remains the voice.',
        },
        {
          question: 'Does this replace my club coach?',
          answer:
            'No. Swim add-ons are built to work alongside club practice and do not replace your club coach.',
        },
        {
          question: 'How do I apply?',
          answer:
            'Click Apply for GMP College Prep to submit your application. Every application is reviewed for fit, and qualified athletes are invited to an introductory consultation. A parent or guardian must join that call if the swimmer is under 18.',
        },
      ] satisfies FaqItem[],
    },
    coaching: {
      title: 'INDIVIDUALIZED 1:1 COACHING',
      audience:
        'For swimmers at varied ability and competitive levels who want individualized swim coaching, strength and conditioning, or both.',
      purpose:
        'Personalized virtual coaching tailored to training needs, ability level, and goals, including athletes who are not focused on college swimming.',
      whoFor: [
        'Swimmers seeking specific improvement in swim training.',
        'Athletes who want swim-specific strength and conditioning.',
        'Athletes who want an integrated pool and weight-room approach.',
        'Swimmers whose goals are not centered on college swimming.',
      ],
      whoNot: [
        'Athletes whose main goal is preparing for college swimming. GMP College Prep may be a better fit.',
      ],
      pricingTitle: 'Published monthly pricing',
      pathways: [
        {
          name: 'Swim Only 1:1',
          price: '$225/month',
          detail: 'Personalized virtual swim coaching built around the athlete.',
          applyHref: '/apply/?offer=coaching-swim',
          applyLabel: 'Apply for Swim 1:1',
        },
        {
          name: 'Strength & Conditioning Only 1:1',
          price: '$225/month',
          detail: 'Swim-specific strength and conditioning built around the athlete.',
          applyHref: '/apply/?offer=coaching-strength',
          applyLabel: 'Apply for Strength 1:1',
        },
        {
          name: 'Combined 1:1 (Swim + S&C)',
          price: '$300/month',
          detail: 'An integrated approach combining swim coaching with strength and conditioning.',
          applyHref: '/apply/?offer=coaching-combined',
          applyLabel: 'Apply for Combined 1:1',
        },
      ],
      includedTitle: 'Included across pathways',
      included: [
        'Custom weekly programming delivered Sunday by 6:00 PM ET.',
        'Friday check-in with Sunday adjustments.',
        '72-hour technique video review for the selected track(s).',
        '1-channel messaging with 24-hour weekday and 48-hour weekend replies.',
        'Built to complement existing team or club training.',
      ],
      exclusion:
        'Does not include recruiting services. GMP College Prep focuses on training and college readiness, with general education on how the college process works.',
      results:
        'Recent athlete development cases are listed below and on the About Me tab.',
      faqs: [
        {
          question: 'What is the difference between Swim, Strength, and Combined?',
          answer:
            'Swim Only 1:1 is $225/month. Strength & Conditioning Only 1:1 is $225/month. Combined 1:1 (Swim + S&C) is $300/month.',
        },
        {
          question: 'Is this the same as GMP College Prep?',
          answer:
            'No. Individualized 1:1 Coaching is broader and is not recruitment-focused. GMP College Prep is the 6-month program for swimmers preparing for college swimming, with training for college readiness and general education on how the college process works.',
        },
        {
          question: 'Can I keep training with my team coach?',
          answer:
            'Yes. 1:1 Coaching is built to complement existing team or club training.',
        },
        {
          question: 'How do I apply?',
          answer:
            'Use Apply for Swim 1:1, Apply for Strength 1:1, or Apply for Combined 1:1 to open the central intake form. Applications are reviewed, and qualified applicants are invited to an introductory consultation.',
        },
      ] satisfies FaqItem[],
    },
    videoAnalysis: {
      title: 'STANDALONE VIDEO ANALYSIS',
      purpose:
        'Single-clip swim or lifting technique breakdown with 72-hour turnaround.',
      founding: {
        name: 'Founding Beta',
        price: '$50 per clip',
        window: 'First 5 clips or January 15, 2027, whichever comes first.',
      },
      regularTitle: 'Regular Pricing',
      regular: [
        {
          name: 'Swim/race analysis',
          price: '$95',
          applyHref: '/apply/?offer=video-swim',
          applyLabel: 'Request Swim / Race Analysis',
        },
        {
          name: 'Lifting/strength technique analysis',
          price: '$75',
          applyHref: '/apply/?offer=video-lifting',
          applyLabel: 'Request Lifting Analysis',
        },
      ],
      foundingApplyHref: '/apply/?offer=video-beta',
      foundingApplyLabel: 'Request Founding Beta',
      includesTitle: 'What you get',
      includes: [
        '1 video clip under 2 minutes.',
        'Detailed coaching breakdown with 72-hour turnaround.',
        '100% of the $50 Founding Beta clip fee is credited toward GMP College Prep if you enroll within 14 days.',
      ],
    },
  },
  footer: {
    owner: 'Gold Medal Performance',
    slogan:
      'Swim faster. Get stronger. Train smarter. Proven swim and strength coaching.',
    copyright: '© 2026 Gold Medal Performance',
    privacyLabel: 'Privacy',
    contactLabel: 'Contact',
  },
  privacy: {
    title: 'PRIVACY NOTICE',
    intro:
      'This notice explains how Gold Medal Performance handles information from coaching inquiries and applications.',
    sections: [
      {
        title: 'What we collect',
        body: 'When an athlete or parent submits an inquiry or coaching application through the native intake form on gmpswim.com, or emails coachgiordan@gmail.com, we may receive a name, contact details, swimming and training goals, and any video clips shared voluntarily.',
      },
      {
        title: 'How we use it',
        body: 'We use this information to respond to coaching inquiries, evaluate fit, and deliver coaching or video analysis. Personal information is never sold to third parties.',
      },
      {
        title: 'Athletes Under 18 / Parent & Guardian Consent',
        body: 'Athletes under 18 should have a parent or legal guardian review and submit inquiries and applications, and approve coaching communication.',
      },
      {
        title: 'Intake form and Substack',
        body: 'Inquiries are submitted through the native intake form on gmpswim.com and received by Gold Medal Performance. Newsletter sign-ups through Substack are subject to Substack\'s privacy policy.',
      },
      {
        title: 'Privacy questions and requests',
        body: 'For privacy questions, or to ask that submitted information be updated or deleted, email coachgiordan@gmail.com.',
      },
    ],
  },
  apply: {
    title: 'APPLY',
    intro:
      'Submit this intake form to apply for virtual coaching through Gold Medal Performance. Apply for Individualized 1:1 Coaching, Standalone Video Analysis, or GMP College Prep. It\'s free and doesn\'t commit you to anything.',
    submit: 'Submit Application',
    successTitle: 'Application received',
    successBody:
      'Application received. Coach Giordan will follow up within 24 to 48 hours.',
    successCta: 'Back to Home',
  },
  futureProducts: {
    enabled: false,
  },
} as const

export const preservedAthleteEntries = siteConfig.about.athleteGroups.flatMap(
  (group) => group.items,
)

export const approvedPriceTokens = [
  '$1,800',
  '$300/mo',
  '$350/month',
  '$2,400',
  '$450/month',
  '$225/month',
  '$300/month',
  '$50',
  '$95',
  '$75',
] as const

export function formatDeliverable(item: { benefit: string; detail: string }): string {
  return `${item.benefit} ${item.detail}`
}

export function isLiveUrl(url: string): boolean {
  return url.trim().length > 0
}
