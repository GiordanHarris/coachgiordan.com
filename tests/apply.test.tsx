import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { INTAKE_OFFERS, INTAKE_ROLES } from '../src/config/intakeOffers'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('apply intake form', () => {
  it('lets a visitor choose any of the 7 offers when no query param is present', () => {
    renderAt('/apply/')
    const select = screen.getByLabelText('Offer Selected')
    expect(select).toHaveValue('')
    for (const offer of INTAKE_OFFERS) {
      expect(screen.getByRole('option', { name: offer.label })).toBeInTheDocument()
    }
    expect(screen.queryByLabelText('Video Link (optional)')).not.toBeInTheDocument()
    expect(
      screen.queryByLabelText('College Swimming Goal & Target Start Year (optional)'),
    ).not.toBeInTheDocument()
    expect(screen.queryByText('About Me')).not.toBeInTheDocument()
    const role = screen.getByLabelText('I am a')
    expect(role).toBeRequired()
    expect(role).toHaveValue('')
    for (const option of INTAKE_ROLES) {
      expect(screen.getByRole('option', { name: option })).toBeInTheDocument()
    }
    expect(screen.queryByRole('option', { name: 'Athlete' })).not.toBeInTheDocument()
    expect(
      screen.queryByRole('option', { name: 'Parent / Guardian' }),
    ).not.toBeInTheDocument()
  })

  it('requires the I am a role before submit', async () => {
    const user = userEvent.setup()
    renderAt('/apply/')
    await user.click(screen.getByRole('button', { name: 'Submit Application' }))
    expect(screen.getByText('Select who you are.')).toBeInTheDocument()
    expect(screen.getByLabelText('Offer Selected')).toHaveValue('')
  })

  it.each(INTAKE_OFFERS)(
    'pre-selects $label from offer=$slug',
    ({ slug, label }) => {
      renderAt(`/apply/?offer=${slug}`)
      expect(screen.getByLabelText('Offer Selected')).toHaveValue(label)
      expect(screen.getByText(label, { selector: '#offer-selected-full' })).toBeInTheDocument()
    },
  )

  it('maps the old recruit-ready offer param to GMP College Prep', () => {
    renderAt('/apply/?offer=recruit-ready')
    expect(screen.getByLabelText('Offer Selected')).toHaveValue(
      'GMP College Prep (6-Month Program)',
    )
    expect(
      screen.getByLabelText('College Swimming Goal & Target Start Year (optional)'),
    ).toBeInTheDocument()
  })

  it('shows College Goal only for GMP College Prep and Video Link only for Video Analysis', async () => {
    const user = userEvent.setup()
    renderAt('/apply/')
    const select = screen.getByLabelText('Offer Selected')

    await user.selectOptions(select, 'GMP College Prep (6-Month Program)')
    expect(
      screen.getByLabelText('College Swimming Goal & Target Start Year (optional)'),
    ).toBeInTheDocument()
    expect(screen.queryByLabelText('Video Link (optional)')).not.toBeInTheDocument()

    await user.selectOptions(select, 'Standalone Video Analysis: Founding Beta ($50)')
    expect(screen.getByLabelText('Video Link (optional)')).toBeInTheDocument()
    expect(
      screen.queryByLabelText('College Swimming Goal & Target Start Year (optional)'),
    ).not.toBeInTheDocument()

    await user.selectOptions(select, 'Standalone Video Analysis: Swim / Race ($95)')
    expect(screen.getByLabelText('Video Link (optional)')).toBeInTheDocument()

    await user.selectOptions(select, 'Standalone Video Analysis: Lifting ($75)')
    expect(screen.getByLabelText('Video Link (optional)')).toBeInTheDocument()

    await user.selectOptions(select, 'Individualized 1:1 Coaching: Swim ($225/mo)')
    expect(screen.queryByLabelText('Video Link (optional)')).not.toBeInTheDocument()
    expect(
      screen.queryByLabelText('College Swimming Goal & Target Start Year (optional)'),
    ).not.toBeInTheDocument()
  })

  it('requires Parent / Guardian contact when the swimmer is under 18', async () => {
    const user = userEvent.setup()
    renderAt('/apply/?offer=recruit-ready')
    expect(
      screen.queryByLabelText('Parent / Guardian Name & Email'),
    ).not.toBeInTheDocument()

    await user.click(screen.getByLabelText('Swimmer is under 18'))
    expect(screen.getByLabelText('Parent / Guardian Name & Email')).toBeInTheDocument()
    expect(
      screen.getByText('Parent or guardian contact is required for athletes under 18.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Submit Application' }))
    expect(
      screen.getByText(
        'Parent / Guardian Name & Email is required for athletes under 18.',
      ),
    ).toBeInTheDocument()
  })

  it('keeps the honeypot field hidden from real users', () => {
    renderAt('/apply/')
    const honeypot = document.querySelector('input[name="website"]')
    expect(honeypot).not.toBeNull()
    expect(honeypot).toHaveAttribute('tabIndex', '-1')
    expect(honeypot).toHaveAttribute('autoComplete', 'off')
    expect(honeypot?.closest('[aria-hidden="true"]')).not.toBeNull()
  })

  it('posts the Apps Script payload as text/plain and shows the confirmation card', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      text: async () => JSON.stringify({ ok: true }),
    })
    vi.stubGlobal('fetch', fetchMock)

    renderAt('/apply/?offer=video-beta')
    await user.type(screen.getByLabelText('Full Name'), 'Alex Swimmer')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.selectOptions(
      screen.getByLabelText('I am a'),
      'Swimmer (high school)',
    )
    await user.type(screen.getByLabelText('Swimmer Age & Grad Year'), '16 / Class of 2028')
    await user.type(screen.getByLabelText('Primary Goal & Events'), 'Drop time in the 100 fly')
    await user.type(
      screen.getByLabelText('Biggest Bottleneck Right Now'),
      'Underwater breakout',
    )
    await user.click(screen.getByRole('button', { name: 'Submit Application' }))

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [, options] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(options.method).toBe('POST')
    expect(options.headers).toEqual({
      'Content-Type': 'text/plain;charset=utf-8',
    })
    const payload = JSON.parse(String(options.body)) as Record<string, unknown>
    expect(payload.offer).toBe('Standalone Video Analysis: Founding Beta ($50)')
    expect(payload.role).toBe('Swimmer (high school)')
    expect(payload.under18).toBe(false)
    expect(payload.website).toBe('')
    expect(payload.collegeGoal).toBe('')
    expect(
      await screen.findByText(
        'Application received. Coach Giordan will follow up within 24 to 48 hours.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/')

    vi.unstubAllGlobals()
  })
})
