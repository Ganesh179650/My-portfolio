import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import SkillsBoard from './components/SkillsBoard'
import Experience from './components/Experience'
import ProjectShowcase from './components/ProjectShowcase'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  return (
    <div className="relative bg-nb-black font-body">
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Fixed Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main>
        <Hero />
        <About />
        <SkillsBoard />
        <Experience />
        <ProjectShowcase />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
