const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  'Video Editing',
  'Graphic Design',
  'Website Development',
  'Digital Content Production',
]

const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/' },
  { name: 'YouTube', href: 'https://www.youtube.com/' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const goTo = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[#070707] text-paper pt-16 md:pt-20 pb-8 border-t border-[#1C1C1C]">
      <div className="container-shell">
        {/* Top CTA strip */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 md:pb-16 border-b border-[#1E1E1E]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-5">
              Ready when you are
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(36px,6vw,88px)] text-paper"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&rsquo;s build your
              <br />
              <span className="text-[#6E6C68]">next visual story.</span>
            </h2>
          </div>
          <button
            onClick={() => goTo('#contact')}
            className="btn-primary self-start lg:self-auto"
          >
            <span>Start a project</span>
            <span className="btn-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </span>
          </button>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-10 xl:gap-8 py-12 md:py-16">
          {/* Brand */}
          <div className="xl:col-span-4">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); goTo('#home') }}
              className="inline-flex flex-col leading-none mb-6"
              aria-label="Legacy Digital Production home"
            >
              <span
                className="font-display font-extrabold tracking-[-0.02em] text-[30px] md:text-[36px] text-paper uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Legacy<span className="text-accent">.</span>
              </span>
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#8A8884] mt-2 font-medium">
                Digital Production
              </span>
            </a>
            <p className="text-[15px] leading-[1.85] text-[#A8A6A1] max-w-[340px] mb-6">
              A creative digital production agency crafting video, design, web, and
              digital content that leaves a lasting mark.
            </p>
            <p className="text-[13px] text-[#7E7C78]">
              <a href="mailto:hello@legacydigitalproduction.com" className="hover:text-accent transition-colors duration-300">
                hello@legacydigitalproduction.com
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="xl:col-span-2 xl:col-start-6">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7E7C78] mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); goTo(item.href) }}
                    className="text-[15px] text-[#C9C6C0] hover:text-accent transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="xl:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7E7C78] mb-5">
              Services
            </p>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('select-service', { detail: s }))
                      goTo('#contact')
                    }}
                    className="text-left text-[15px] text-[#C9C6C0] hover:text-accent transition-colors duration-300"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="xl:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7E7C78] mb-5">
              Follow
            </p>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] text-[#C9C6C0] hover:text-accent transition-colors duration-300"
                  >
                    <span>{s.name}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="opacity-60">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#1E1E1E] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[13px] text-[#7A7874]">
            &copy; {year} Legacy Digital Production. All rights reserved.
          </p>
          <p className="text-[12px] tracking-[0.08em] text-[#666460] uppercase">
            Creating digital experiences that leave a legacy.
          </p>
        </div>
      </div>

      {/* Big background wordmark */}
      <div className="container-shell mt-10 md:mt-14 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        <p
          className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.8] text-[#141414] text-[clamp(56px,13vw,240px)] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Legacy
        </p>
      </div>
    </footer>
  )
}
