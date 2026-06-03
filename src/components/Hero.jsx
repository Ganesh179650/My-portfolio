import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ThreeBackground from './ThreeBackground'
import LiquidGlassOrbs from './LiquidGlassOrbs'
import '../styles/morphisms.css'

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ThreeBackground />
      <LiquidGlassOrbs />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 mx-auto rounded-full overflow-hidden border-4 border-accent-primary shadow-2xl">
            <img
              src="/gani.jpg"
              alt="Peddireddy Ganesh Reddy"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Peddireddy Ganesh Reddy
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-accent-primary font-semibold mb-6">
            IoT Engineer
          </h2>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto"
        >
          Building Smart Systems | Computer Vision | Full-Stack Web
        </motion.p>
      </div>

      {/* Scroll Indicator */}
     
    </section>
  )
}

export default Hero
