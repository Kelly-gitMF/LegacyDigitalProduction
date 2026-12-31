import { useEffect, useRef, useState } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'

type FormState = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL: FormState = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
}

const SERVICES = [
  'Video Editing',
  'Graphic Design',
  'Website Development',
  'Digital Content Production',
  'Multiple Services',
  'Not sure yet',
]

/**
 * Optional: set this to a real form endpoint (e.g. Formspree, Web3Forms, your API).
 * When empty, the form falls back to opening the visitor's email client (mailto).
 */
const FORM_ENDPOINT = '' // e.g. 'https://formspree.io/f/yourFormId'

const BUSINESS_EMAIL = 'hello@legacydigitalproduction.com'

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.service) errors.service = 'Please select the service you need.'
  if (!values.message.trim()) {
    errors.message = 'Please tell us a bit about your project.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please add a bit more detail (at least 20 characters).'
  }
  return errors
}

export default function Contact() {
  const root = useRef<HTMLElement | null>(null)
  const [values, setValues] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [honeypot, setHoneypot] = useState('')

  useGsapContext(root, () => {
    gsap.from('[data-contact="intro"] > *', {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
    })
    gsap.from('[data-contact="panel"]', {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '[data-contact="panel"]', start: 'top 80%', once: true },
    })
  })

  // Listen for service pre-selection from other sections
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail === 'string') {
        // Map portfolio categories to service options where possible
        const mapped =
          detail === 'Video Editing' ? 'Video Editing'
          : detail === 'Graphic Design' ? 'Graphic Design'
          : detail === 'Website Development' ? 'Website Development'
          : detail === 'Digital Content' ? 'Digital Content Production'
          : detail === 'Digital Content Production' ? 'Digital Content Production'
          : SERVICES.includes(detail) ? detail
          : ''
        if (mapped) {
          setValues((v) => ({ ...v, service: mapped }))
        }
        // focus the form a moment later (after scroll)
        setTimeout(() => {
          const nameInput = document.getElementById('name') as HTMLInputElement | null
          if (nameInput) nameInput.focus({ preventScroll: true })
        }, 500)
      }
    }
    window.addEventListener('select-service', handler as EventListener)
    return () => window.removeEventListener('select-service', handler as EventListener)
  }, [])

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => {
      if (!prev[name as keyof FormState]) return prev
      const next = { ...prev }
      delete next[name as keyof FormState]
      return next
    })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback('')
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFeedback('Please fix the highlighted fields and try again.')
      // focus first invalid field
      const firstKey = Object.keys(nextErrors)[0] as keyof FormState
      const el = document.getElementById(firstKey)
      if (el) el.focus()
      return
    }

    // Honeypot
    if (honeypot) {
      setStatus('success')
      setFeedback('Thank you — your inquiry has been received.')
      setValues(INITIAL)
      return
    }

    setStatus('submitting')

    // If a real endpoint is configured, POST to it.
    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            company: values.company,
            service: values.service,
            message: values.message,
            _subject: `New inquiry from ${values.name} — ${values.service}`,
          }),
        })
        if (!res.ok) throw new Error('Network response was not ok')
        setStatus('success')
        setFeedback('Thank you. Your inquiry has been sent — we’ll get back to you soon.')
        setValues(INITIAL)
      } catch {
        setStatus('error')
        setFeedback(
          `Something went wrong while sending your inquiry. Please try again, or email us directly at ${BUSINESS_EMAIL}.`
        )
      }
      return
    }

    // Fallback: open mail client with a composed message (honest, functional)
    const subject = encodeURIComponent(`Project inquiry — ${values.service}`)
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nCompany/Brand: ${values.company || '—'}\nService needed: ${values.service}\n\nProject details:\n${values.message}`
    )
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`
    setStatus('success')
    setFeedback(
      `Your email app should open with your inquiry details. If it doesn’t, you can email us directly at ${BUSINESS_EMAIL}.`
    )
  }

  return (
    <section
      ref={root}
      id="contact"
      className="bg-[#0D0D0D] text-paper py-20 md:py-28 lg:py-36"
      aria-labelledby="contact-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left */}
          <div className="lg:col-span-5" data-contact="intro">
            <p className="section-label mb-8">Get in touch</p>
            <h2
              id="contact-heading"
              className="display-heading text-[clamp(40px,5.8vw,88px)] text-paper mb-8"
            >
              Let&rsquo;s create
              <br />
              something
              <br />
              <span className="text-accent">meaningful.</span>
            </h2>
            <p className="body-lg max-w-[440px] mb-12">
              Have a project in mind? Let&rsquo;s discuss your ideas and turn them into
              something exceptional.
            </p>

            <div className="space-y-8">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#888] mb-3">
                  Email
                </p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="text-[17px] md:text-[18px] text-paper hover:text-accent transition-colors duration-300 break-words"
                >
                  {BUSINESS_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#888] mb-3">
                  Location
                </p>
                <p className="text-[17px] text-[#D2CFC9]">Available for projects worldwide</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#888] mb-4">
                  Follow
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Instagram', href: 'https://www.instagram.com/' },
                    { name: 'Facebook', href: 'https://www.facebook.com/' },
                    { name: 'TikTok', href: 'https://www.tiktok.com/' },
                    { name: 'YouTube', href: 'https://www.youtube.com/' },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#2E2E2E] text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B8B5AF] hover:text-accent hover:border-accent transition-colors duration-300"
                    >
                      {s.name}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-[12px] text-[#6F6D69] leading-relaxed">
                  Social links are placeholders — swap in your official profiles.
                </p>
              </div>
            </div>
          </div>

          {/* Right / Form */}
          <div className="lg:col-span-6 lg:col-start-7" data-contact="panel">
            <div className="bg-[#111111] border border-[#242424] p-6 md:p-10 lg:p-12">
              <p className="font-display font-semibold text-[24px] md:text-[28px] tracking-[-0.01em] text-paper mb-2">
                Start a project
              </p>
              <p className="text-[15px] leading-[1.7] text-[#9A9894] mb-10">
                Tell us what you&rsquo;re building. We&rsquo;ll get back to you to talk through the details.
              </p>

              <form onSubmit={onSubmit} noValidate>
                {/* Honeypot */}
                <div className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
                  <div>
                    <label htmlFor="name" className="field-label">
                      Full name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={`field-input ${errors.name ? 'field-error' : ''}`}
                      placeholder="Your name"
                      value={values.name}
                      onChange={onChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      required
                    />
                    <p id="name-error" className="error-msg" role="status" aria-live="polite">
                      {errors.name || ''}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="email" className="field-label">
                      Email address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      className={`field-input ${errors.email ? 'field-error' : ''}`}
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={onChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      required
                    />
                    <p id="email-error" className="error-msg" role="status" aria-live="polite">
                      {errors.email || ''}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="company" className="field-label">
                      Company or brand <span className="text-[#666]">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      className="field-input"
                      placeholder="Your brand name"
                      value={values.company}
                      onChange={onChange}
                    />
                    <p className="error-msg" aria-hidden="true">&nbsp;</p>
                  </div>

                  <div>
                    <label htmlFor="service" className="field-label">
                      Service needed <span className="text-accent">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      className={`field-input field-select ${errors.service ? 'field-error' : ''}`}
                      value={values.service}
                      onChange={onChange}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      required
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <p id="service-error" className="error-msg" role="status" aria-live="polite">
                      {errors.service || ''}
                    </p>
                  </div>
                </div>

                <div className="mt-2">
                  <label htmlFor="message" className="field-label">
                    Project description <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`field-input field-textarea ${errors.message ? 'field-error' : ''}`}
                    placeholder="Tell us about your project, goals, timeline, or any ideas you have in mind."
                    value={values.message}
                    onChange={onChange}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    required
                  />
                  <p id="message-error" className="error-msg" role="status" aria-live="polite">
                    {errors.message || ''}
                  </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
                  <button
                    type="submit"
                    className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    disabled={status === 'submitting'}
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Submit inquiry'}</span>
                    {status !== 'submitting' && (
                      <span className="btn-arrow" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    )}
                  </button>
                  <p className="text-[12px] text-[#7E7C78] leading-relaxed max-w-[280px]">
                    By submitting, you agree to be contacted back about your inquiry.
                  </p>
                </div>

                <div className="mt-6 min-h-[24px]" aria-live="polite" role="status">
                  {feedback && (
                    <p
                      className={`text-[14px] leading-[1.7] ${
                        status === 'success' ? 'text-[#B9D7A3]' : 'text-[#F08A7A]'
                      }`}
                    >
                      {feedback}
                    </p>
                  )}
                </div>

                {!FORM_ENDPOINT && (
                  <p className="mt-4 text-[12px] leading-[1.7] text-[#6F6D69]">
                    This form opens your email app with the inquiry details. To receive
                    submissions directly on the website, connect a form endpoint in{' '}
                    <code className="text-[#A8A6A0]">src/components/Contact.tsx</code>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
