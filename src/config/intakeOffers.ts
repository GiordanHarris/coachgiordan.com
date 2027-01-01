export const INTAKE_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzI2xKwl_tKMUhKQipJFW6rPcfVFJPjz1zsxOLM501ltBR3s1JmuMZ0V0kbI1gQeenk/exec'

export const INTAKE_OFFERS = [
  {
    slug: 'recruit-ready',
    label: 'Recruit Ready (6-Month Program)',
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

export const RECRUIT_READY_OFFER: OfferLabel = 'Recruit Ready (6-Month Program)'

export const VIDEO_OFFERS: readonly OfferLabel[] = [
  'Standalone Video Analysis: Founding Beta ($50)',
  'Standalone Video Analysis: Swim / Race ($95)',
  'Standalone Video Analysis: Lifting ($75)',
]

export function applyHref(slug?: OfferSlug): string {
  return slug ? `/apply/?offer=${slug}` : '/apply/'
}

export function offerLabelFromSlug(slug: string | null): OfferLabel | '' {
  const match = INTAKE_OFFERS.find((offer) => offer.slug === slug)
  return match?.label ?? ''
}

export function isRecruitReadyOffer(label: string): boolean {
  return label === RECRUIT_READY_OFFER
}

export function isVideoOffer(label: string): boolean {
  return VIDEO_OFFERS.includes(label as OfferLabel)
}
