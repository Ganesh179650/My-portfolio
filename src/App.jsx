import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProjectShowcase from './components/ProjectShowcase'
import SkillsBoard from './components/SkillsBoard'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/morphisms.css'
import './styles/animations.css'

function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <ProjectShowcase />
      <SkillsBoard />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
