export const INTAKE_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzI2xKwl_tKMUhKQipJFW6rPcfVFJPjz1zsxOLM501ltBR3s1JmuMZ0V0kbI1gQeenk/exec'

export const INTAKE_OFFERS = [
  {
    slug: 'college-prep',
    label: 'GMP College Prep (6-Month Program)',
  },
  {
    slug: 'coaching-swim',
    label: 'Individualized 1:1 Coaching: Swim ($225/mo)',
  },
  {
    slug: 'coaching-strength',
    label: 'Individualized 1:1 Coaching: Strength ($225/mo)',
  },
  {
    slug: 'coaching-combined',
    label: 'Individualized 1:1 Coaching: Combined Swim & Strength ($300/mo)',
  },
  {
    slug: 'video-beta',
    label: 'Standalone Video Analysis: Founding Beta ($50)',
  },
  {
    slug: 'video-swim',
    label: 'Standalone Video Analysis: Swim / Race ($95)',
  },
  {
    slug: 'video-lifting',
    label: 'Standalone Video Analysis: Lifting ($75)',
  },
] as const

export type OfferSlug = (typeof INTAKE_OFFERS)[number]['slug']
export type OfferLabel = (typeof INTAKE_OFFERS)[number]['label']

export const INTAKE_ROLES = [
  'Swimmer (college/post-grad)',
  'Swimmer (high school)',
  'Swimmer (international)',
  'Parent',
  'Coach',
] as const

export type IntakeRole = (typeof INTAKE_ROLES)[number]

export const COLLEGE_PREP_OFFER: OfferLabel = 'GMP College Prep (6-Month Program)'

const OFFER_SLUG_ALIASES: Record<string, OfferSlug> = {
  'recruit-ready': 'college-prep',
}

export const VIDEO_OFFERS: readonly OfferLabel[] = [
  'Standalone Video Analysis: Founding Beta ($50)',
  'Standalone Video Analysis: Swim / Race ($95)',
  'Standalone Video Analysis: Lifting ($75)',
]

export function applyHref(slug?: OfferSlug): string {
  return slug ? `/apply/?offer=${slug}` : '/apply/'
}

export function offerLabelFromSlug(slug: string | null): OfferLabel | '' {
  const normalized = slug ? (OFFER_SLUG_ALIASES[slug] ?? slug) : slug
  const match = INTAKE_OFFERS.find((offer) => offer.slug === normalized)
  return match?.label ?? ''
}

export function isCollegePrepOffer(label: string): boolean {
  return label === COLLEGE_PREP_OFFER
}

export function isVideoOffer(label: string): boolean {
  return VIDEO_OFFERS.includes(label as OfferLabel)
}
