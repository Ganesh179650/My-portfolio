import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, X, ZoomIn } from 'lucide-react'
import '../styles/morphisms.css'

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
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

  return (
    <section id="certifications" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1 border-t border-white/5">
      {/* Drifting Ambient Clay Spheres */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-accent-secondary/15 animate-clay-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-accent-primary/15 animate-clay-float" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Certifications
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded-full mx-auto mt-4 shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
          <p className="text-text-secondary text-lg mt-4 max-w-xl mx-auto">
            Professional credentials and specializations completed in IoT, AI, and Software Engineering.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedCert(cert)}
              className="clay-card p-5 cursor-pointer bg-[#1b2745] hover:shadow-2xl flex flex-col justify-between group"
            >
              {/* Molded Inner Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden bg-slate-950/40 p-2 shadow-inner border border-white/5 flex items-center justify-center">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-full object-cover rounded-[18px] transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to placeholder if not loaded
                    e.target.src = "https://api.dicebear.com/7.x/identicon/svg?seed=" + cert.title;
                  }}
                />
                {/* Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[24px]">
                  <div className="p-3 bg-accent-primary/20 rounded-full text-accent-primary backdrop-blur-sm shadow-lg scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn size={22} />
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="mt-5 flex gap-3.5 items-start">
                <div className="p-2.5 bg-accent-primary/10 rounded-xl text-accent-primary flex-shrink-0 shadow-inner">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm md:text-base leading-tight group-hover:text-accent-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-text-secondary text-xs mt-1 font-semibold">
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
            {/* Claymorphism Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="clay-board p-6 md:p-8 bg-[#131c31] max-w-4xl w-full relative flex flex-col border border-white/5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#1b2745] hover:bg-accent-secondary p-3 rounded-full text-white transition-colors shadow-md border border-white/5"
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
              <div className="w-full max-h-[70vh] rounded-[32px] overflow-hidden bg-slate-950/50 p-3 shadow-inner border border-white/5 flex justify-center items-center">
                <img
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[60vh] object-contain rounded-[20px]"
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
