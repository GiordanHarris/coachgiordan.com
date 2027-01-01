import { useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BrandLockup } from '../components/BrandLockup'
import { DisplayText } from '../components/DisplayText'
import { PageMeta } from '../components/PageMeta'
import { SiteFooter } from '../components/SiteFooter'
import {
  INTAKE_ENDPOINT,
  INTAKE_OFFERS,
  INTAKE_ROLES,
  isRecruitReadyOffer,
  isVideoOffer,
  offerLabelFromSlug,
  type IntakeRole,
  type OfferLabel,
} from '../config/intakeOffers'
import { siteConfig } from '../config/siteConfig'

type RoleValue = '' | IntakeRole

type FormState = {
  offer: OfferLabel | ''
  name: string
  email: string
  role: RoleValue
  under18: boolean
  parentContact: string
  ageGradYear: string
  primaryGoal: string
  bottleneck: string
  collegeGoal: string
  videoLink: string
  website: string
}

type FieldErrors = Partial<Record<keyof FormState, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readSourcePage(): string {
  const path = `${window.location.pathname}${window.location.search}`
  if (path) {
    return path
  }
  return document.referrer || '/apply/'
}

function emptyForm(offer: OfferLabel | ''): FormState {
  return {
    offer,
    name: '',
    email: '',
    role: '',
    under18: false,
    parentContact: '',
    ageGradYear: '',
    primaryGoal: '',
    bottleneck: '',
    collegeGoal: '',
    videoLink: '',
    website: '',
  }
}

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {}
  if (!form.offer) {
    errors.offer = 'Select an offer.'
  }
  if (!form.name.trim()) {
    errors.name = 'Enter your full name.'
  }
  if (!form.email.trim()) {
    errors.email = 'Enter your email.'
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!INTAKE_ROLES.includes(form.role as IntakeRole)) {
    errors.role = 'Select who you are.'
  }
  if (form.under18 && !form.parentContact.trim()) {
    errors.parentContact =
      'Parent / Guardian Name & Email is required for athletes under 18.'
  }
  if (!form.ageGradYear.trim()) {
    errors.ageGradYear = 'Enter swimmer age and grad year.'
  }
  if (!form.primaryGoal.trim()) {
    errors.primaryGoal = 'Enter the primary goal and events.'
  }
  if (!form.bottleneck.trim()) {
    errors.bottleneck = 'Enter the biggest bottleneck right now.'
  }
  return errors
}

export function ApplyPage() {
  const [params] = useSearchParams()
  const presetOffer = offerLabelFromSlug(params.get('offer'))
  const [form, setForm] = useState<FormState>(() => emptyForm(presetOffer))
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const showCollegeGoal = isRecruitReadyOffer(form.offer)
  const showVideoLink = isVideoOffer(form.offer)

  const sourcePage = useMemo(() => readSourcePage(), [])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) {
        return current
      }
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    if (form.website.trim()) {
      setSubmitted(true)
      return
    }

    const payload = {
      offer: form.offer,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      under18: form.under18,
      parentContact: form.under18 ? form.parentContact.trim() : '',
      ageGradYear: form.ageGradYear.trim(),
      primaryGoal: form.primaryGoal.trim(),
      bottleneck: form.bottleneck.trim(),
      collegeGoal: showCollegeGoal ? form.collegeGoal.trim() : '',
      videoLink: showVideoLink ? form.videoLink.trim() : '',
      sourcePage,
      website: '',
    }

    setSubmitting(true)
    try {
      const response = await fetch(INTAKE_ENDPOINT, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      const text = await response.text()
      const data = JSON.parse(text) as { ok?: boolean }
      if (data.ok === true) {
        setSubmitted(true)
        return
      }
      setSubmitError(
        `We could not submit this application. Email ${siteConfig.links.email} and we will follow up.`,
      )
    } catch {
      setSubmitError(
        `We could not submit this application. Email ${siteConfig.links.email} and we will follow up.`,
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta
        title={siteConfig.meta.applyTitle}
        description={siteConfig.meta.applyDescription}
        path="/apply/"
      />
      <main className="page-shell page-shell-apply apply-stack">
        <div className="product-intro">
          <p>
            <Link className="size-label muted" to="/">
              {siteConfig.products.returnHub}
            </Link>
          </p>

          <section className="product-hero">
            <BrandLockup />
            <DisplayText as="h1" text={siteConfig.apply.title} className="size-display" />
            <p className="size-body" style={{ marginTop: '0.75rem' }}>
              {siteConfig.apply.intro}
            </p>
          </section>
        </div>

        {submitted ? (
          <section className="card confirmation-card" aria-live="polite">
            <h2 className="display size-heading">{siteConfig.apply.successTitle}</h2>
            <p className="size-body" style={{ marginTop: '0.7rem' }}>
              {siteConfig.apply.successBody}
            </p>
            <p style={{ marginTop: '1rem' }}>
              <Link className="btn btn-primary" to="/">
                {siteConfig.apply.successCta}
              </Link>
            </p>
          </section>
        ) : (
          <section className="card">
            <form className="apply-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="offer">Offer Selected</label>
                <select
                  id="offer"
                  name="offer"
                  required
                  value={form.offer}
                  onChange={(event) =>
                    update('offer', event.target.value as OfferLabel | '')
                  }
                  aria-invalid={Boolean(errors.offer)}
                  aria-describedby={
                    [
                      form.offer ? 'offer-selected-full' : '',
                      errors.offer ? 'offer-error' : '',
                    ]
                      .filter(Boolean)
                      .join(' ') || undefined
                  }
                >
                  <option value="">Select an offer</option>
                  {INTAKE_OFFERS.map((offer) => (
                    <option key={offer.slug} value={offer.label}>
                      {offer.label}
                    </option>
                  ))}
                </select>
                {form.offer ? (
                  <p className="size-body muted offer-selected-full" id="offer-selected-full">
                    {form.offer}
                  </p>
                ) : null}
                {errors.offer ? (
                  <p className="field-error" id="offer-error">
                    {errors.offer}
                  </p>
                ) : null}
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name ? (
                    <p className="field-error" id="name-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email ? (
                    <p className="field-error" id="email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="role">I am a</label>
                <select
                  id="role"
                  name="role"
                  required
                  value={form.role}
                  onChange={(event) =>
                    update('role', event.target.value as RoleValue)
                  }
                  aria-invalid={Boolean(errors.role)}
                  aria-describedby={errors.role ? 'role-error' : undefined}
                >
                  <option value="">Select one</option>
                  {INTAKE_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                {errors.role ? (
                  <p className="field-error" id="role-error">
                    {errors.role}
                  </p>
                ) : null}
              </div>

              <div className="field field-check">
                <label htmlFor="under18">
                  <input
                    id="under18"
                    name="under18"
                    type="checkbox"
                    checked={form.under18}
                    onChange={(event) => update('under18', event.target.checked)}
                  />
                  Swimmer is under 18
                </label>
              </div>

              {form.under18 ? (
                <div className="field">
                  <label htmlFor="parentContact">Parent / Guardian Name & Email</label>
                  <p className="size-label muted" id="parent-note">
                    Parent or guardian contact is required for athletes under 18.
                  </p>
                  <input
                    id="parentContact"
                    name="parentContact"
                    type="text"
                    required
                    value={form.parentContact}
                    onChange={(event) => update('parentContact', event.target.value)}
                    aria-invalid={Boolean(errors.parentContact)}
                    aria-describedby={
                      errors.parentContact
                        ? 'parent-note parentContact-error'
                        : 'parent-note'
                    }
                  />
                  {errors.parentContact ? (
                    <p className="field-error" id="parentContact-error">
                      {errors.parentContact}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div className="field">
                <label htmlFor="ageGradYear">Swimmer Age & Grad Year</label>
                <input
                  id="ageGradYear"
                  name="ageGradYear"
                  type="text"
                  required
                  placeholder="16 / Class of 2028"
                  value={form.ageGradYear}
                  onChange={(event) => update('ageGradYear', event.target.value)}
                  aria-invalid={Boolean(errors.ageGradYear)}
                  aria-describedby={errors.ageGradYear ? 'ageGradYear-error' : undefined}
                />
                {errors.ageGradYear ? (
                  <p className="field-error" id="ageGradYear-error">
                    {errors.ageGradYear}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="primaryGoal">Primary Goal & Events</label>
                <textarea
                  id="primaryGoal"
                  name="primaryGoal"
                  required
                  rows={3}
                  value={form.primaryGoal}
                  onChange={(event) => update('primaryGoal', event.target.value)}
                  aria-invalid={Boolean(errors.primaryGoal)}
                  aria-describedby={errors.primaryGoal ? 'primaryGoal-error' : undefined}
                />
                {errors.primaryGoal ? (
                  <p className="field-error" id="primaryGoal-error">
                    {errors.primaryGoal}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="bottleneck">Biggest Bottleneck Right Now</label>
                <textarea
                  id="bottleneck"
                  name="bottleneck"
                  required
                  rows={3}
                  value={form.bottleneck}
                  onChange={(event) => update('bottleneck', event.target.value)}
                  aria-invalid={Boolean(errors.bottleneck)}
                  aria-describedby={errors.bottleneck ? 'bottleneck-error' : undefined}
                />
                {errors.bottleneck ? (
                  <p className="field-error" id="bottleneck-error">
                    {errors.bottleneck}
                  </p>
                ) : null}
              </div>

              {showCollegeGoal ? (
                <div className="field">
                  <label htmlFor="collegeGoal">
                    College Swimming Goal & Target Start Year (optional)
                  </label>
                  <textarea
                    id="collegeGoal"
                    name="collegeGoal"
                    rows={3}
                    value={form.collegeGoal}
                    onChange={(event) => update('collegeGoal', event.target.value)}
                  />
                </div>
              ) : null}

              {showVideoLink ? (
                <div className="field">
                  <label htmlFor="videoLink">Video Link (optional)</label>
                  <input
                    id="videoLink"
                    name="videoLink"
                    type="url"
                    value={form.videoLink}
                    onChange={(event) => update('videoLink', event.target.value)}
                  />
                </div>
              ) : null}

              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => update('website', event.target.value)}
                />
              </div>

              {submitError ? (
                <p className="field-error" role="alert">
                  {submitError}
                </p>
              ) : null}

              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : siteConfig.apply.submit}
              </button>
            </form>
          </section>
        )}

        <SiteFooter />
      </main>
    </>
  )
}
