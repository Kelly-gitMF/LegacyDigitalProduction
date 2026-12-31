import { useRef } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'
import ServiceCard, { type Service } from './ServiceCard'

const SERVICES: Service[] = [
  {
    id: 'video-editing',
    number: '01',
    title: 'Video Editing',
    description:
      'Sharp, story-driven edits that hold attention and give your content the polish it deserves.',
    items: [
      'Short-form videos',
      'Instagram Reels',
      'TikTok videos',
      'YouTube Shorts',
      'Long-form YouTube',
      'Promotional videos',
      'Product videos',
    ],
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Video editing timeline displayed on a professional monitor in a dark studio',
  },
  {
    id: 'graphic-design',
    number: '02',
    title: 'Graphic Design',
    description:
      'Visuals built to stop the scroll, communicate clearly, and make your brand look unmistakably its own.',
    items: [
      'Social media graphics',
      'Promotional posters',
      'Marketing materials',
      'Digital advertisements',
      'Brand visuals',
      'Creative layouts',
    ],
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bold graphic design posters and color swatches arranged on a creative desk',
  },
  {
    id: 'website-development',
    number: '03',
    title: 'Website Development',
    description:
      'Modern, responsive websites designed to represent your brand with clarity, character, and confidence.',
    items: [
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Responsive websites',
      'Custom interfaces',
    ],
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'A clean website layout displayed on a laptop screen on a desk',
  },
  {
    id: 'digital-content',
    number: '04',
    title: 'Digital Content Production',
    description:
      'Cohesive content built for the platforms that matter, from concept to the final post-ready asset.',
    items: [
      'Social media content',
      'Creative campaigns',
      'Digital promotional materials',
      'Visual storytelling',
    ],
    image:
      'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Social media content planning displayed on a smartphone screen',
  },
]

export default function Services() {
  const root = useRef<HTMLElement | null>(null)

  useGsapContext(root, () => {
    gsap.from('[data-services="intro"] > *', {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: root.current,
        start: 'top 75%',
        once: true,
      },
    })

    const cards = gsap.utils.toArray<HTMLElement>('[data-services="card"]')
    cards.forEach((card) => {
      gsap.from(card, {
        y: 50,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 82%',
          once: true,
        },
      })
    })
  })

  const handleInquire = (serviceTitle: string) => {
    window.dispatchEvent(new CustomEvent('select-service', { detail: serviceTitle }))
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={root}
      id="services"
      className="bg-ink text-paper py-20 md:py-28 lg:py-36"
      aria-labelledby="services-heading"
    >
      <div className="container-shell">
        <div data-services="intro" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <p className="section-label mb-8">What we do</p>
            <h2
              id="services-heading"
              className="display-heading text-[clamp(40px,6.5vw,96px)] text-paper"
            >
              What we
              <br />
              <span className="text-accent">create.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="body-lg max-w-[420px]">
              Four disciplines, one creative standard. We shape ideas into digital work
              that looks considered and feels alive.
            </p>
          </div>
        </div>

        <div className="hairline mb-10 md:mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} data-services="card" className="min-w-0">
              <ServiceCard service={service} onInquire={handleInquire} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
