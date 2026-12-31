export type ProjectCategory = 'Video Editing' | 'Graphic Design' | 'Website Development' | 'Digital Content'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  description: string
  image: string
  imageAlt: string
  video?: string
  layout: 'wide' | 'tall' | 'standard'
}

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const isTall = project.layout === 'tall'
  const isWide = project.layout === 'wide'

  return (
    <article
      className={[
        'group relative overflow-hidden bg-[#141414] border border-[#242424] cursor-pointer min-w-0',
        isWide ? 'md:col-span-2 md:row-span-1' : '',
        isTall ? 'md:row-span-2' : '',
      ].join(' ')}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project) } }}
      tabIndex={0}
      role="button"
      aria-label={`View project: ${project.title}`}
    >
      <div className={`relative overflow-hidden ${isTall ? 'aspect-[3/4] md:aspect-auto md:h-full min-h-[420px]' : isWide ? 'aspect-[16/9] md:aspect-[16/8]' : 'aspect-[4/5] md:aspect-[4/5]'}`}>
        {project.video ? (
          <video
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            src={project.video}
            poster={project.image}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        <div className="absolute inset-0 bg-[#0A0A0A]/0 transition-colors duration-500 group-hover:bg-[#0A0A0A]/20" />

        {/* Top meta */}
        <div className="absolute top-5 left-5 right-5 md:top-6 md:left-6 md:right-6 flex items-start justify-between gap-4">
          <span className="inline-flex items-center px-3 py-2 bg-[#0A0A0A]/55 backdrop-blur-sm border border-[#F5F5F0]/10 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8E6E0]">
            {project.category}
          </span>
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F5F5F0]/25 bg-[#0A0A0A]/30 backdrop-blur-sm text-paper transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
            Sample concept
          </p>
          <h3
            className="font-display font-bold uppercase tracking-[-0.01em] text-paper text-[26px] md:text-[32px] leading-[0.95] mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h3>
          <p className="text-[14px] leading-[1.7] text-[#D2CFC9] max-w-[38ch] transition-all duration-500 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0">
            {project.description}
          </p>
          <div className="mt-5 inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-paper">
            <span>View project</span>
            <span className="block w-8 h-px bg-accent transition-all duration-300 group-hover:w-12" aria-hidden="true" />
          </div>
        </div>
      </div>
    </article>
  )
}
