import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink text-paper flex items-center justify-center px-6">
      <div className="max-w-[720px]">
        <p className="section-label mb-8">404</p>
        <h1
          className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(48px,9vw,120px)] mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          This page
          <br />
          <span className="text-accent">doesn&rsquo;t exist.</span>
        </h1>
        <p className="text-[18px] leading-[1.8] text-[#B9B6B0] mb-10 max-w-[480px]">
          The page you&rsquo;re looking for may have been moved or doesn&rsquo;t exist.
          Let&rsquo;s get you back on track.
        </p>
        <Link to="/" className="btn-primary inline-flex">
          <span>Back to home</span>
          <span className="btn-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  )
}
