import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ThreeBackground from './ThreeBackground'
import '../styles/morphisms.css'

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-clay-grad-1 py-20">
      {/* 3D Toy Clay Background Scene */}
      <ThreeBackground />
      
      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Soft Sculpted Profile Frame */}
        <motion.div
          initial={{ opacity: 0, y: -150, rotate: -15 }}
          animate={inView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -150, rotate: -15 }}
          transition={inView 
            ? { duration: 1.2, type: 'spring', damping: 15, stiffness: 60 }
            : { duration: 1.5, ease: 'easeOut' }
          }
          className="mb-8 p-3 clay-profile-frame animate-clay-float"
        >
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-lg overflow-hidden border-2 border-accent-primary/20 shadow-inner">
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
          initial={{ opacity: 0, x: -120 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -120 }}
          transition={inView
            ? { duration: 1.0, delay: 0.1, type: 'spring', damping: 20, stiffness: 70 }
            : { duration: 1.5, ease: 'easeOut' }
          }
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-2 drop-shadow-lg"
        >
          Peddireddy Ganesh Reddy
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, x: 120 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 120 }}
          transition={inView
            ? { duration: 1.0, delay: 0.2, type: 'spring', damping: 20, stiffness: 70 }
            : { duration: 1.5, ease: 'easeOut' }
          }
          className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent-primary to-accent-highlight bg-clip-text text-transparent mb-6"
        >
          IoT Engineer
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={inView
            ? { duration: 1.0, delay: 0.3, type: 'spring', damping: 20, stiffness: 70 }
            : { duration: 1.5, ease: 'easeOut' }
          }
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mb-10 leading-relaxed"
        >
          Building Smart Systems, Computer Vision & Full Stack Applications
        </motion.p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto">
          <motion.button
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
            transition={inView
              ? { duration: 0.8, delay: 0.4, type: 'spring', damping: 18, stiffness: 80 }
              : { duration: 1.2, ease: 'easeOut' }
            }
            onClick={scrollToProjects}
            className="clay-btn clay-btn-primary text-lg w-full sm:w-auto"
          >
            Explore Projects
          </motion.button>
          <motion.button
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
            transition={inView
              ? { duration: 0.8, delay: 0.5, type: 'spring', damping: 18, stiffness: 80 }
              : { duration: 1.2, ease: 'easeOut' }
            }
            onClick={scrollToContact}
            className="clay-btn clay-btn-secondary text-lg w-full sm:w-auto"
          >
            Contact Me
          </motion.button>
        </div>
      </div>
    </section>
  )
}

export default Hero
