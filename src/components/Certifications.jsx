import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, X, ZoomIn } from 'lucide-react'

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const [selectedCert, setSelectedCert] = useState(null)

  const certifications = [
    { id: 1, title: 'IoT & Embedded Systems', issuer: 'ECE Department', img: '/certification1.jpg' },
    { id: 2, title: 'Computer Vision & OpenCV', issuer: 'Self-Directed / Coursera', img: '/certification2.jpg' },
    { id: 3, title: 'Full Stack Development', issuer: 'Dev Academy', img: '/certification3.png' },
    { id: 4, title: 'AI & Machine Learning', issuer: 'AI Research Lab', img: '/certification4.jpg' },
    { id: 5, title: 'Cybersecurity Analyst', issuer: 'Security Essentials', img: '/certification5.jpg' },
    { id: 6, title: 'Arduino Robotics & Control', issuer: 'Robotics Workshop', img: '/certification6.jpg' },
    { id: 7, title: 'Cloud Infrastructure & IoT', issuer: 'Cloud practitioner', img: '/certification7.jpg' },
    { id: 8, title: 'Python Advanced Programming', issuer: 'Coding Institute', img: '/certification8.jpg' },
  ]

  return (
    <section id="certifications" ref={ref} className="relative py-28 px-6 bg-[#050508] border-t border-white/5 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-accent-cyan/3 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mt-2 leading-none">
              CERTIFICATES.
            </h2>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-accent-primary hidden md:block mb-4 origin-left"
          />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setSelectedCert(cert)}
              className="glass-card premium-pulse-card p-5 cursor-pointer hover:shadow-2xl flex flex-col justify-between group relative"
              style={{
                '--card-glow-color': 'rgba(56, 189, 248, 0.45)',
                '--card-glow-bg': 'rgba(56, 189, 248, 0.05)',
                '--card-glow-shadow': 'rgba(56, 189, 248, 0.25)',
              }}
            >
              {/* Inner Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-black/60 p-2 border border-white/5 flex items-center justify-center">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = "https://api.dicebear.com/7.x/identicon/svg?seed=" + cert.title;
                  }}
                />
                {/* Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-[#050508]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-lg">
                  <div className="p-3 bg-accent-primary/20 rounded-full text-accent-primary backdrop-blur-sm shadow-lg scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn size={18} />
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="mt-5 flex gap-3.5 items-start">
                <div className="p-2 bg-white/5 rounded-lg text-accent-primary flex-shrink-0 border border-white/10">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm leading-tight group-hover:text-accent-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-text-muted text-[10px] font-mono uppercase tracking-widest mt-1">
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="glass-card max-w-2xl w-full p-6 md:p-8 relative flex flex-col border border-white/10 bg-[#0a0a12]/95"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 bg-white/5 hover:bg-accent-pink/20 hover:text-accent-pink p-2.5 rounded-full text-white transition-colors border border-white/10"
                onClick={() => setSelectedCert(null)}
              >
                <X size={16} />
              </button>

              <h3 className="text-lg md:text-xl font-display font-extrabold text-white mb-1 pr-12">
                {selectedCert.title}
              </h3>
              <p className="text-accent-primary text-xs font-mono tracking-wider mb-6">
                {selectedCert.issuer}
              </p>

              {/* Large Image Container */}
              <div className="w-full max-h-[60vh] rounded-xl overflow-hidden bg-black/50 p-4 border border-white/5 flex justify-center items-center">
                <img
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[50vh] object-contain rounded-lg"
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
