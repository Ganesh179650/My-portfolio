import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProjectShowcase from './components/ProjectShowcase'
import SkillsBoard from './components/SkillsBoard'
import Certifications from './components/Certifications'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import Lenis from 'lenis'

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Scroll to top on refresh
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary overflow-x-hidden font-body selection:bg-accent-primary/30 selection:text-white relative">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <ProjectShowcase />
      <SkillsBoard />
      <Certifications />
      <Experience />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
