import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, X, ZoomIn } from 'lucide-react'
import '../styles/morphisms.css'

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.01,
    rootMargin: "150px 0px 150px 0px"
  })

  const [selectedCert, setSelectedCert] = useState(null)

  const certifications = [
    { id: 1, title: 'IoT & Embedded Systems', issuer: 'Industry Credential', img: '/certification1.jpg' },
    { id: 2, title: 'Computer Vision & OpenCV', issuer: 'Specialization Course', img: '/certification2.jpg' },
    { id: 3, title: 'Full Stack Development', issuer: 'Developer Academy', img: '/certification3.png' },
    { id: 4, title: 'AI & Machine Learning', issuer: 'Expert Training', img: '/certification4.jpg' },
    { id: 5, title: 'Cybersecurity Analyst', issuer: 'Security Essentials', img: '/certification5.jpg' },
    { id: 6, title: 'Arduino Robotics & Control', issuer: 'Robotics Center', img: '/certification6.jpg' },
    { id: 7, title: 'Cloud Infrastructure & IoT', issuer: 'Cloud Practitioner', img: '/certification7.jpg' },
    { id: 8, title: 'Python Advanced Programming', issuer: 'Software Institute', img: '/certification8.jpg' },
  ]

  const getCertInitialDirection = (idx) => {
    switch (idx % 8) {
      case 0: return { opacity: 0, x: -120, y: 0 }
      case 1: return { opacity: 0, x: 0, y: -120 }
      case 2: return { opacity: 0, x: 120, y: 0 }
      case 3: return { opacity: 0, x: 0, y: 120 }
      case 4: return { opacity: 0, x: -120, y: -120 }
      case 5: return { opacity: 0, x: 120, y: -120 }
      case 6: return { opacity: 0, x: -120, y: 120 }
      case 7: return { opacity: 0, x: 120, y: 120 }
      default: return { opacity: 0, y: 120 }
    }
  }

  return (
    <section id="certifications" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1 border-t border-white/5">
      {/* Technical Lab Telemetry Points in background */}
      <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-accent-primary animate-ping" />
      <div className="absolute bottom-20 right-10 w-3 h-3 rounded-full bg-accent-secondary animate-ping" style={{ animationDuration: '3s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={inView ? { duration: 0.6 } : { duration: 1.2, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Certifications
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded mx-auto mt-4 shadow-[0_0_10px_rgba(0,180,255,0.5)]" />

        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={getCertInitialDirection(index)}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : getCertInitialDirection(index)}
              transition={inView
                ? { duration: 0.8, delay: index * 0.08, type: 'spring', damping: 20, stiffness: 65 }
                : { duration: 1.5, ease: 'easeOut' }
              }
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedCert(cert)}
              className="clay-card p-5 cursor-pointer hover:shadow-2xl flex flex-col justify-between group"
            >
              {/* Molded Inner Image Container */}
              <div className="relative w-full aspect-[4/3] rounded overflow-hidden bg-slate-950/60 p-2 shadow-inner border border-white/5 flex items-center justify-center">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-full object-cover rounded-sm transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = "https://api.dicebear.com/7.x/identicon/svg?seed=" + cert.title;
                  }}
                />
                {/* Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
                  <div className="p-3 bg-accent-primary/20 rounded text-accent-primary backdrop-blur-sm shadow-lg scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn size={22} />
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="mt-5 flex gap-3.5 items-start">
                <div className="p-2.5 bg-[#2A3138] rounded text-accent-primary flex-shrink-0 shadow-inner border border-white/5">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm md:text-base leading-tight group-hover:text-accent-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-text-secondary text-xs mt-1 font-mono uppercase tracking-wider">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            {/* Skeuomorphic Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="clay-card p-6 md:p-8 bg-[#2A3138] max-w-4xl w-full relative flex flex-col border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#1E2328] hover:bg-accent-secondary p-3 rounded text-white transition-colors shadow-md border border-white/5"
                onClick={() => setSelectedCert(null)}
              >
                <X size={20} />
              </button>

              <h3 className="text-xl md:text-2xl font-bold text-white mb-1 pr-12">
                {selectedCert.title}
              </h3>
              <p className="text-accent-primary text-xs md:text-sm font-semibold mb-6">
                {selectedCert.issuer}
              </p>

              {/* Large Image Container */}
              <div className="w-full max-h-[70vh] rounded overflow-hidden bg-slate-950/70 p-3 shadow-inner border border-white/5 flex justify-center items-center">
                <img
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[60vh] object-contain rounded-sm"
                  onError={(e) => {
                    e.target.src = "https://api.dicebear.com/7.x/identicon/svg?seed=" + selectedCert.title;
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications
