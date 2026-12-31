import { useRef } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'

const REASONS = [
  {
    title: 'Creative approach',
    description:
      'Every project starts with an idea shaped around your goals, your audience, and the message you want to deliver.',
  },
  {
    title: 'Attention to detail',
    description:
      'From the first draft to the final export, the small decisions get the same care as the big ones.',
  },
  {
    title: 'Flexible creative solutions',
    description:
      'Every brief is different. We adapt our process and output to fit what the project actually needs.',
  },
  {
    title: 'Professional presentation',
    description:
      'Clean, considered work that helps your brand show up with confidence across every platform.',
  },
  {
    title: 'Commitment to quality',
    description:
      'We care about how the work looks, how it feels, and how clearly it communicates.',
  },
  {
    title: 'All under one roof',
    description:
      'Video, design, web, and digital content — handled by one creative team with a consistent standard.',
  },
]

const WHY_IMAGE =
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80'

export default function WhyLegacy() {
  const root = useRef<HTMLElement | null>(null)

  useGsapContext(root, () => {
    gsap.from('[data-why="intro"] > *', {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
    })

    gsap.from('[data-why="item"]', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '[data-why="list"]', start: 'top 80%', once: true },
    })

    const imgWrap = root.current?.querySelector('[data-why="image"]') as HTMLElement | null
    const img = imgWrap?.querySelector('img')
    if (imgWrap && img) {
      gsap.set(imgWrap, { clipPath: 'inset(0 100% 0 0)' })
      gsap.set(img, { scale: 1.12 })
      gsap.to(imgWrap, {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: imgWrap, start: 'top 78%', once: true },
      })
      gsap.to(img, {
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: imgWrap, start: 'top 78%', once: true },
      })
    }
  })

  return (
    <section
      ref={root}
      id="why"
      className="bg-ink text-paper py-20 md:py-28 lg:py-36"
      aria-labelledby="why-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-5" data-why="intro">
            <p className="section-label mb-8">Why Legacy</p>
            <h2
              id="why-heading"
              className="display-heading text-[clamp(40px,5.8vw,88px)] text-paper mb-10"
            >
              Built on
              <br />
              creativity.
              <br />
              <span className="text-accent">Driven by quality.</span>
            </h2>
            <p className="body-lg max-w-[440px] mb-10">
              We&rsquo;re a creative partner for people who care about how their brand
              looks, sounds, and shows up in the world.
            </p>
            <div data-why="image" className="relative overflow-hidden aspect-[4/5] bg-[#1a1a1a]">
              <img
                src={WHY_IMAGE}
                alt="Close-up of a camera lens in a moody studio setting"
                className="w-full h-full object-cover grayscale-[100%] contrast-[1.1]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display text-[20px] md:text-[24px] text-paper font-semibold tracking-[-0.01em] leading-tight">
                  Work that looks good.
                  <br />
                  <span className="text-accent">And works hard.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <div data-why="list" className="divide-y divide-[#2A2A2A] border-t border-b border-[#2A2A2A]">
              {REASONS.map((reason, index) => (
                <div
                  key={reason.title}
                  data-why="item"
                  className="grid grid-cols-[auto_1fr] gap-5 md:gap-8 py-7 md:py-8"
                >
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-accent pt-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3
                      className="font-display font-semibold text-[22px] md:text-[24px] tracking-[-0.01em] text-paper mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {reason.title}
                    </h3>
                    <p className="text-[15px] leading-[1.8] text-[#B5B2AC] max-w-[46ch]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
