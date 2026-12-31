import { useEffect, useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const location = useLocation()
  const navigate = useNavigate()
  const navRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Track active section
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(`#${id}`)
          })
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [location.pathname])

  const goTo = useCallback((href: string) => {
    setOpen(false)
    const id = href.replace('#', '')
    if (location.pathname !== '/') {
      navigate('/')
      // wait for home to mount
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 120)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.pathname, navigate])

  const handleQuote = () => goTo('#contact')

  return (
    <>
    <header
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
      style={{
        backgroundColor: scrolled || open ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled || open ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(245,245,240,0.08)' : '1px solid transparent',
      }}
    >
      <div className="container-shell flex items-center justify-between" style={{ height: 'var(--nav-height)' }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); goTo('#home') }}
          className="flex flex-col leading-none group relative z-[110]"
          aria-label="Legacy Digital Production home"
        >
          <span
            className="font-display font-extrabold tracking-[-0.02em] text-[22px] md:text-[26px] text-paper uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Legacy<span className="text-accent">.</span>
          </span>
          <span className="text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-[#A8A6A0] mt-1 font-medium">
            Digital Production
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); goTo(link.href) }}
                className="relative text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 py-2 text-[#A8A6A0] hover:text-paper"
                style={{ color: isActive ? '#F5F5F0' : undefined }}
              >
                {link.label}
                <span
                  className="absolute left-0 -bottom-0.5 h-[2px] bg-accent transition-all duration-300"
                  style={{ width: isActive ? '100%' : '0%' }}
                />
              </a>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={handleQuote}
            className="inline-flex items-center gap-3 text-[12px] font-bold tracking-[0.16em] uppercase text-ink bg-accent px-6 py-3 border border-accent transition-all duration-300 hover:bg-transparent hover:text-accent"
          >
            <span>Get a Quote</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden relative z-[110] w-11 h-11 flex flex-col items-end justify-center gap-[6px]"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(v => !v)}
        >
          <span
            className="block h-[1.5px] bg-paper transition-all duration-300 origin-center"
            style={{ width: '28px', transform: open ? 'translateY(7.5px) rotate(45deg)' : 'none' }}
          />
          <span
            className="block h-[1.5px] bg-paper transition-all duration-300"
            style={{ width: open ? '28px' : '18px', opacity: open ? 0 : 1 }}
          />
          <span
            className="block h-[1.5px] bg-paper transition-all duration-300 origin-center"
            style={{ width: '28px', transform: open ? 'translateY(-7.5px) rotate(-45deg)' : 'none' }}
          />
        </button>
      </div>
    </header>

    {/* Mobile menu overlay — deliberately a sibling of <header>, not a child:
        the header's backdrop-filter creates a containing block for fixed
        descendants, which trapped this overlay inside the navbar's 88px box so
        its background only covered the navbar while the links spilled over the
        page. z-[90] keeps it above page content but below the header. */}
    <div
      id="mobile-nav"
      className="lg:hidden fixed inset-0 z-[90] bg-[#0A0A0A] transition-all duration-500"
      style={{
        opacity: open ? 1 : 0,
        visibility: open ? 'visible' : 'hidden',
        pointerEvents: open ? 'auto' : 'none',
        transform: open ? 'translateY(0)' : 'translateY(-8px)',
      }}
      aria-hidden={!open}
    >
      <div className="container-shell h-full flex flex-col justify-between pt-28 pb-10">
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); goTo(link.href) }}
              className="group flex items-baseline gap-5 py-5 border-b border-[#222] text-paper"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] text-accent w-6">
                0{i + 1}
              </span>
              <span
                className="font-display font-bold uppercase tracking-[-0.01em] text-[clamp(28px,7vw,48px)] leading-none transition-colors duration-300 group-hover:text-accent"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {link.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="pt-8">
          <button
            onClick={handleQuote}
            className="w-full inline-flex items-center justify-center gap-3 text-[13px] font-bold tracking-[0.16em] uppercase text-ink bg-accent px-6 py-5 border border-accent transition-all duration-300 hover:bg-transparent hover:text-accent"
          >
            <span>Get a Quote</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <p className="mt-8 text-[12px] tracking-[0.08em] text-[#888] uppercase">
            Creative Digital Production Agency
          </p>
        </div>
      </div>
    </div>
    </>
  )
}

