import React from 'react'
import { motion } from 'framer-motion'
import ThreeBackground from './ThreeBackground'
import '../styles/morphisms.css'

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-clay-grad-1 py-20">
      {/* 3D Toy Clay Background Scene */}
      <ThreeBackground />
      
      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Soft Sculpted Profile Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
          className="mb-8 p-3 clay-profile-frame"
        >
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-accent-highlight/40 shadow-inner">
            <img
              src="/gani.jpg"
              alt="Peddireddy Ganesh Reddy"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Failback to a placeholder if image doesn't exist
                e.target.src = "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Ganesh";
              }}
            />
          </div>
        </motion.div>

        {/* Large Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, type: 'spring' }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-2 drop-shadow-lg"
        >
          Peddireddy Ganesh Reddy
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent-primary to-accent-highlight bg-clip-text text-transparent mb-6"
        >
          IoT Engineer
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mb-10 leading-relaxed"
        >
          Building Smart Systems, Computer Vision & Full Stack Applications
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto"
        >
          <button
            onClick={scrollToProjects}
            className="clay-btn clay-btn-primary text-lg w-full sm:w-auto"
          >
            Explore Projects
          </button>
          <button
            onClick={scrollToContact}
            className="clay-btn clay-btn-secondary text-lg w-full sm:w-auto"
          >
            Contact Me
          </button>
        </motion.div>
      </div>
      
      {/* Decorative floating background elements embedded in CSS */}
      <div className="absolute top-1/4 left-10 w-8 h-8 rounded-full bg-accent-secondary opacity-25 animate-clay-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/4 right-12 w-12 h-12 rounded-full bg-accent-primary opacity-20 animate-clay-float" style={{ animationDelay: '1.2s' }} />
    </section>
  )
}

export default Hero
