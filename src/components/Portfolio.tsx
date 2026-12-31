import { useEffect, useRef, useState } from 'react'
import { useGsapContext, gsap } from '../hooks/useGSAPAnimations'
import ProjectCard, { type Project, type ProjectCategory } from './ProjectCard'

const PROJECTS: Project[] = [
  {
    id: 'brand-launch-film',
    title: 'Brand Launch Film',
    category: 'Video Editing',
    description:
      'A cinematic edit concept built to introduce a brand with pace, mood, and a clear story arc.',
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Film production scene with cinema camera and dramatic lighting',
    video: 'https://videos.pexels.com/video-files/7989682/7989682-sd_960_540_25fps.mp4',
    layout: 'wide',
  },
  {
    id: 'bold-poster-series',
    title: 'Bold Poster Series',
    category: 'Graphic Design',
    description:
      'A promotional poster concept using strong type, contrast, and color to command attention.',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Colorful creative design materials and prints arranged on a surface',
    layout: 'tall',
  },
  {
    id: 'studio-portfolio-website',
    title: 'Studio Portfolio Website',
    category: 'Website Development',
    description:
      'A clean, responsive website concept designed to showcase work with confidence and clarity.',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5c?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Modern website design displayed on a laptop on a desk',
    layout: 'standard',
  },
  {
    id: 'social-campaign-visuals',
    title: 'Social Campaign Visuals',
    category: 'Digital Content',
    description:
      'A cohesive set of social visuals crafted to keep a campaign consistent across platforms.',
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Social media brand content displayed on a mobile phone',
    layout: 'standard',
  },
  {
    id: 'product-highlight-reel',
    title: 'Product Highlight Reel',
    category: 'Video Editing',
    description:
      'A short-form product edit concept focused on detail, rhythm, and a premium feel.',
    image:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Video editor workspace with footage on screen',
    layout: 'wide',
  },
  {
    id: 'brand-identity-visuals',
    title: 'Brand Identity Visuals',
    category: 'Graphic Design',
    description:
      'A visual identity concept that brings typography, color, and layout into one system.',
    image:
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Brand identity elements and stationery laid out on a neutral surface',
    layout: 'standard',
  },
]

const FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Video Editing',
  'Graphic Design',
  'Website Development',
  'Digital Content',
]

export default function Portfolio() {
  const root = useRef<HTMLElement | null>(null)
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  useGsapContext(root, () => {
    gsap.from('[data-work="intro"] > *', {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
    })
  })

  // Close modal on escape + lock scroll
  useEffect(() => {
    if (!activeProject) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveProject(null) }
    window.addEventListener('keydown', onKey)
    // focus close button
    setTimeout(() => closeBtnRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [activeProject])

  const openProject = (project: Project) => setActiveProject(project)
  const closeProject = () => setActiveProject(null)

  return (
    <section
      ref={root}
      id="work"
      className="bg-[#0D0D0D] text-paper py-20 md:py-28 lg:py-36"
      aria-labelledby="work-heading"
    >
      <div className="container-shell">
        <div data-work="intro" className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 md:mb-14">
          <div>
            <p className="section-label mb-8">Selected work</p>
            <h2
              id="work-heading"
              className="display-heading text-[clamp(40px,6.5vw,96px)] text-paper"
            >
              Our work
              <br />
              <span className="text-accent">speaks for itself.</span>
            </h2>
          </div>
          <p className="body-lg max-w-[420px] lg:pb-3">
            A look at the kind of work we create. These sample concepts show the range
            and quality we bring to every project.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-x-2 gap-y-2 mb-10 md:mb-12 border-t border-[#242424] pt-6">
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 border"
                style={{
                  color: active ? '#0A0A0A' : '#A8A6A0',
                  backgroundColor: active ? '#FF5A1F' : 'transparent',
                  borderColor: active ? '#FF5A1F' : '#2E2E2E',
                }}
                aria-pressed={active}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>

        <p className="mt-8 text-[12px] tracking-[0.04em] text-[#7A7874]">
          * Displayed projects are sample concepts for presentation purposes. Real client work can be added here.
        </p>
      </div>

      {/* Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <button
            className="absolute inset-0 bg-[#0A0A0A]/88 backdrop-blur-sm"
            aria-label="Close project details"
            onClick={closeProject}
          />
          <div className="relative z-10 w-full max-w-[1200px] max-h-[90vh] overflow-auto bg-[#111] border border-[#2A2A2A] grid grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-3 bg-[#0A0A0A] min-h-[280px] lg:min-h-[560px] relative">
              {activeProject.video ? (
                <video
                  className="w-full h-full object-cover absolute inset-0"
                  src={activeProject.video}
                  poster={activeProject.image}
                  controls
                  playsInline
                  autoPlay
                  muted
                  loop
                />
              ) : (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="w-full h-full object-cover absolute inset-0"
                />
              )}
            </div>
            <div className="lg:col-span-2 p-7 md:p-10 flex flex-col justify-between min-w-0">
              <div>
                <div className="flex items-start justify-between gap-4 mb-8">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent">
                    {activeProject.category}
                  </p>
                  <button
                    ref={closeBtnRef}
                    onClick={closeProject}
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#3A3A3A] text-paper hover:border-accent hover:text-accent transition-colors duration-300 flex-shrink-0"
                    aria-label="Close"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#888] mb-4">
                  Sample concept
                </p>
                <h3
                  className="font-display font-bold uppercase text-[clamp(32px,4vw,52px)] leading-[0.95] tracking-[-0.02em] text-paper mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeProject.title}
                </h3>
                <p className="text-[16px] leading-[1.85] text-[#C9C6C0] mb-8">
                  {activeProject.description}
                </p>
                <div className="hairline mb-6" />
                <p className="text-[14px] leading-[1.8] text-[#9A9894]">
                  This is a representative sample concept. When real project materials
                  are available, this space can showcase the full case study, deliverables,
                  and outcomes.
                </p>
              </div>
              <div className="mt-10">
                <button
                  onClick={() => {
                    closeProject()
                    window.dispatchEvent(new CustomEvent('select-service', { detail: activeProject.category }))
                    const el = document.getElementById('contact')
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="btn-primary w-full justify-center"
                >
                  <span>Start a project like this</span>
                  <span className="btn-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
