import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import Process from '../components/Process'
import WhyLegacy from '../components/WhyLegacy'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  const location = useLocation()

  // Handle hash on initial load / navigation
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
      }
    }
  }, [location.hash])

  return (
    <div className="min-h-screen bg-ink text-paper">
      <a
        href="#main-content"
        className="sr-only sr-only-focusable"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <WhyLegacy />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
