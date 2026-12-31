export interface Service {
  id: string
  number: string
  title: string
  description: string
  items: string[]
  image: string
  imageAlt: string
}

interface ServiceCardProps {
  service: Service
  onInquire: (serviceTitle: string) => void
}

export default function ServiceCard({ service, onInquire }: ServiceCardProps) {
  return (
    <article className="group relative flex flex-col bg-[#121212] border border-[#242424] overflow-hidden min-w-0">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-[#1a1a1a]">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] grayscale-[30%] group-hover:grayscale-0"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-70" />
        <div className="absolute top-5 left-5 md:top-6 md:left-6">
          <span className="inline-flex items-center justify-center min-w-[44px] h-[44px] px-3 border border-[#F5F5F0]/25 bg-[#0A0A0A]/40 backdrop-blur-sm text-[11px] font-semibold tracking-[0.18em] text-paper">
            {service.number}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3
            className="font-display font-bold uppercase tracking-[-0.01em] text-[28px] md:text-[32px] leading-[0.95] text-paper"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {service.title}
          </h3>
          <span className="mt-1 text-accent flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </span>
        </div>

        <p className="text-[15px] leading-[1.8] text-[#B9B6B0] mb-6 max-w-[38ch]">
          {service.description}
        </p>

        <ul className="flex flex-wrap gap-x-4 gap-y-2 mb-8 mt-auto">
          {service.items.map((item) => (
            <li key={item} className="text-[12px] tracking-[0.04em] text-[#8E8C87] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <div className="pt-5 border-t border-[#2A2A2A]">
          <button
            onClick={() => onInquire(service.title)}
            className="inline-flex items-center gap-3 text-[12px] font-bold tracking-[0.16em] uppercase text-paper transition-colors duration-300 hover:text-accent group/btn"
          >
            <span>Learn more</span>
            <svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
              className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
