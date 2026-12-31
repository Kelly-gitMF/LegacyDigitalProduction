import { useRef } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'

export default function About() {
  const root = useRef<HTMLElement | null>(null)

  useGsapContext(root, () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: 'top 75%',
        once: true,
      },
    })

    tl.from('[data-about="label"]', { y: 20, autoAlpha: 0, duration: 0.7, ease: 'power3.out' })
      .from('[data-about="heading"]', { y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out' }, '-=0.4')
      .from('[data-about="rule"]', { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power3.inOut' }, '-=0.6')
      .from('[data-about="copy"]', { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.5')
      .from('[data-about="aside"]', { y: 30, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, '-=0.7')

    // Image reveal
    const imgWrap = root.current?.querySelector('[data-about="image"]') as HTMLElement | null
    const img = imgWrap?.querySelector('img')
    if (imgWrap && img) {
      gsap.set(imgWrap, { clipPath: 'inset(0 0 100% 0)' })
      gsap.set(img, { scale: 1.15 })
      gsap.to(imgWrap, {
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: imgWrap, start: 'top 80%', once: true },
      })
      gsap.to(img, {
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: imgWrap, start: 'top 80%', once: true },
      })
    }
  })

  return (
    <section
      ref={root}
      id="about"
      className="bg-paper text-ink py-20 md:py-28 lg:py-36"
      aria-labelledby="about-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            <p data-about="label" className="section-label mb-8">
              About the studio
            </p>
            <h2
              id="about-heading"
              data-about="heading"
              className="display-heading text-[clamp(36px,6vw,92px)] text-ink max-w-[900px]"
            >
              Creative minds.
              <br />
              Digital solutions.
              <br />
              <span className="text-accent">Lasting impact.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p data-about="copy" className="text-[17px] md:text-[18px] leading-[1.85] text-[#3F3D3A] mb-6">
              Legacy Digital Production is a creative studio built for brands and
              individuals who want their ideas to be seen, felt, and remembered. We
              bring together video, design, and web development under one roof to
              craft work that looks sharp and communicates with purpose.
            </p>
            <p data-about="copy" className="text-[17px] md:text-[18px] leading-[1.85] text-[#3F3D3A]">
              Every project starts with listening. We take the time to understand
              your vision, then shape it into digital work that reflects your
              identity and connects with the people you want to reach.
            </p>
            <div data-about="aside" className="mt-10 flex items-center gap-5">
              <span className="block w-12 h-px bg-accent" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#5A5854]">
                Built to make ideas matter
              </span>
            </div>
          </div>
        </div>

        <div data-about="rule" className="hairline-light mt-14 md:mt-20 mb-0" />

        {/* Image + statement row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-10 md:mt-14 items-end">
          <div className="lg:col-span-8">
            <div data-about="image" className="relative overflow-hidden bg-[#D8D6D0] aspect-[16/9] lg:aspect-[16/8.5]">
              <img
                src={ABOUT_IMAGE}
                alt="A creative team collaborating around a laptop in a bright studio workspace"
                className="w-full h-full object-cover grayscale-[20%]"
                style={{ objectPosition: 'center 40%' }}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/20 to-transparent pointer-events-none" />
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end pb-2">
            <p className="font-display text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] text-ink font-semibold">
              We don&rsquo;t just produce content.
              <span className="text-accent"> We build the visuals your brand deserves.</span>
            </p>
            <div className="mt-8 flex gap-10">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#6A6864] mb-2 font-semibold">Focus</p>
                <p className="text-[15px] text-[#2A2928] leading-relaxed">Quality over noise</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#6A6864] mb-2 font-semibold">Approach</p>
                <p className="text-[15px] text-[#2A2928] leading-relaxed">Thoughtful &amp; collaborative</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
