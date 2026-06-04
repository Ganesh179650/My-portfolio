import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ThreeBackground from './ThreeBackground'
import Marquee from './Marquee'

const Hero = () => {
  const [scrollOpacity, setScrollOpacity] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const fadeThreshold = window.innerHeight * 0.5
      if (scrollY < fadeThreshold) {
        setScrollOpacity(1 - scrollY / fadeThreshold)
      } else {
        setScrollOpacity(0)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])



  // Heading character split animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  }

  const wordVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1], // Expo-like easing
      },
    },
  }

  return (
    <div className="relative bg-[#050508] overflow-hidden flex flex-col justify-between">
      {/* 3D WebGL Canvas */}
      <ThreeBackground />

      {/* Hero Section Container */}
      <section className="relative z-10 w-full min-h-[calc(100vh-60px)] flex flex-col justify-center items-center px-6 py-20 text-center">
        {/* Subtle Tech Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[10px] md:text-xs font-mono tracking-widest text-[#38bdf8] uppercase"
        >

        </motion.div>

        {/* Heading Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center select-none"
        >
          <div className="overflow-hidden mb-1 md:mb-2">
            <motion.h1
              variants={wordVariants}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[8.5vw] font-display font-extrabold leading-[0.9] tracking-tighter text-white"
            >
              PEDDIREDDY
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              variants={wordVariants}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[8.5vw] font-display font-extrabold leading-[0.9] tracking-tighter bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-pink bg-clip-text text-transparent"
            >
              GANESH REDDY
            </motion.h1>
          </div>
        </motion.div>

        {/* Description & Role */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-center space-y-4"
        >
          <h2 className="text-sm md:text-base font-mono font-semibold tracking-widest text-text-secondary">
            IoT ENGINEER • COMPUTER VISION DEVELOPER • FULL STACK DEVELOPER
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Building intelligent systems that bridge the physical and digital worlds through IoT, AI, Embedded Systems, and Modern Web Technologies.
          </p>
        </motion.div>

        {/* Scroll down Indicator */}
        <div
          className="absolute bottom-16 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-300"
          style={{ opacity: scrollOpacity }}
        >
          <span className="text-[9px] font-mono tracking-widest text-text-muted">SCROLL TO DISCOVER</span>
        </div>
      </section>

      {/* Infinite scrolling ticker */}
      <Marquee text="IOT • COMPUTER VISION • EMBEDDED SYSTEMS • AI • FULL STACK • REACT • PYTHON • OPENCV • ESP32 • " speed={22} />
    </div>
  )
}

export default Hero
