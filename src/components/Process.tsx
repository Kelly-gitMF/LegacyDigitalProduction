import { useRef } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We listen first. Understanding your goals, audience, and vision sets the foundation for everything that follows.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We shape the creative direction, define the approach, and map out a clear path from idea to execution.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'This is where ideas take form. We design, edit, build, and refine with care and craft at every step.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'We finalize the details, polish the work, and hand over something you’re proud to put your name on.',
  },
]

export default function Process() {
  const root = useRef<HTMLElement | null>(null)

  useGsapContext(root, () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: 'top 72%',
        once: true,
      },
    })

    tl.from('[data-process="label"]', { y: 20, autoAlpha: 0, duration: 0.7, ease: 'power3.out' })
      .from('[data-process="heading"]', { y: 50, autoAlpha: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
      .from('[data-process="line"]', { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.inOut' }, '-=0.4')
      .from('[data-process="step"]', { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.6')
  })

  return (
    <section
      ref={root}
      id="process"
      className="bg-paper text-ink py-20 md:py-28 lg:py-36 overflow-hidden"
      aria-labelledby="process-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p data-process="label" className="section-label mb-8">
              Our process
            </p>
            <h2
              id="process-heading"
              data-process="heading"
              className="display-heading text-[clamp(40px,6.5vw,96px)] text-ink"
            >
              From concept
              <br />
              <span className="text-accent">to creation.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[17px] md:text-[18px] leading-[1.85] text-[#3F3D3A] max-w-[420px]">
              A clear process keeps the work focused, collaborative, and moving in the
              right direction from the first conversation to the final delivery.
            </p>
          </div>
        </div>

        <div data-process="line" className="hairline-light mb-0" />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              data-process="step"
              className={[
                'relative pt-10 md:pt-12 pb-10 md:pb-0',
                index < STEPS.length - 1 ? 'xl:border-r xl:border-[#D8D6D0]' : '',
                'md:px-0 xl:px-8',
                index === 0 ? 'xl:pl-0' : '',
                index === STEPS.length - 1 ? 'xl:pr-0' : '',
                index < STEPS.length - 1 ? 'border-b border-[#D8D6D0] xl:border-b-0' : '',
              ].join(' ')}
            >
              <div className="flex items-start justify-between gap-4 mb-10 md:mb-16">
                <span
                  className="font-display font-bold text-[64px] md:text-[80px] leading-none tracking-[-0.04em] text-[#D9D6D0]"
                  style={{ fontFamily: 'var(--font-display)' }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <span className="mt-2 text-accent" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </span>
              </div>
              <h3
                className="font-display font-bold uppercase text-[28px] md:text-[30px] tracking-[-0.01em] text-ink mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.8] text-[#4A4845] max-w-[32ch]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
