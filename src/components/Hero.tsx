import { useRef } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=80'

export default function Hero() {
  const root = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)

  useGsapContext(root, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from('[data-hero="label"]', { y: 24, autoAlpha: 0, duration: 0.9 })
      .from(
        '[data-hero="line"]',
        { yPercent: 110, duration: 1.1, stagger: 0.12 },
        '-=0.5'
      )
      .from(
        '[data-hero="body"]',
        { y: 24, autoAlpha: 0, duration: 0.9 },
        '-=0.55'
      )
      .fromTo(
        '[data-hero="cta"]',
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12, clearProps: 'transform' },
        '-=0.6'
      )
      .from(
        '[data-hero="meta"]',
        { autoAlpha: 0, duration: 1 },
        '-=0.6'
      )
      .from(
        '[data-hero="scroll"]',
        { autoAlpha: 0, y: -10, duration: 0.8 },
        '-=0.6'
      )

    // Subtle background drift
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }
  })

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={root}
      id="home"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div ref={bgRef} className="absolute inset-0 scale-100 will-change-transform">
          <img
            src={HERO_IMAGE}
            alt=""
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 40%' }}
            loading="eager"
            decoding="async"
          />
        </div>
        {/* Overlays */}
        <div className="absolute inset-0 bg-[#0A0A0A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-[#0A0A0A]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/70 via-[#0A0A0A]/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-shell relative z-10 pt-32 pb-16 md:pb-20 lg:pb-24">
        <div className="max-w-[1280px]">
          <p data-hero="label" className="section-label mb-8 md:mb-10">
            A Creative Digital Production Agency
          </p>

          <h1 className="display-heading text-paper max-w-[1180px]">
            <span className="block overflow-hidden">
              <span data-hero="line" className="block text-[clamp(42px,8.5vw,148px)]">
                We Turn
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero="line" className="block text-[clamp(42px,8.5vw,148px)]">
                Ideas <span className="text-accent">Into</span>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero="line" className="block text-[clamp(42px,8.5vw,148px)]">
                Digital
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero="line" className="block text-[clamp(42px,8.5vw,148px)]">
                Experiences<span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-10 md:mt-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <p
              data-hero="body"
              className="max-w-[560px] text-[16px] md:text-[18px] leading-[1.8] text-[#D6D2CB]"
            >
              From compelling videos and creative visuals to modern websites, we help
              brands bring their ideas to life through digital production and design.
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-5">
              <button
                data-hero="cta"
                onClick={() => scrollTo('work')}
                className="btn-primary"
              >
                <span>Explore Our Work</span>
                <span className="btn-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
              <button
                data-hero="cta"
                onClick={() => scrollTo('contact')}
                className="btn-outline"
              >
                <span>Start a Project</span>
                <span className="btn-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom meta row */}
        <div
          data-hero="meta"
          className="mt-16 md:mt-20 pt-6 border-t border-[#F5F5F0]/15 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div className="flex flex-wrap gap-x-10 gap-y-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A8A6A0]">
            <span>Video</span>
            <span className="text-accent" aria-hidden="true">/</span>
            <span>Design</span>
            <span className="text-accent" aria-hidden="true">/</span>
            <span>Web</span>
            <span className="text-accent" aria-hidden="true">/</span>
            <span>Digital Content</span>
          </div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#A8A6A0]">
            Scroll to explore
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        data-hero="scroll"
        className="absolute right-6 md:right-10 bottom-8 md:bottom-10 z-10 hidden md:flex flex-col items-center gap-4 text-[#A8A6A0]"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
        <span className="w-px h-14 bg-gradient-to-b from-accent to-transparent block" />
      </div>
    </section>
  )
}
