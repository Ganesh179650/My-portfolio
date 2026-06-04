import React from 'react'
import { motion } from 'framer-motion'
import { Github, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const techStack = [
    'React & Vite',
    'Three.js (Fiber)',
    'GSAP & ScrollTrigger',
    'Tailwind CSS',
    'Framer Motion',
    'Lenis Scroll'
  ]

  return (
    <footer className="bg-[#050508] border-t border-white/5 py-16 px-6 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">

        {/* Branding & Subtext */}
        <div className="text-center md:text-left space-y-4">
          <div>
            <h3 className="text-lg font-display font-extrabold text-white tracking-widest uppercase">
              PEDDIREDDY GANESH REDDY
            </h3>
            <p className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase mt-1">
              IoT Engineer | Computer Vision Developer | Full Stack Developer
            </p>
          </div>
          <p className="text-text-muted text-[11px] font-mono">
            © {currentYear} ALL RIGHTS RESERVED BY PEDDIREDDY GANESH REDDY .
          </p>
        </div>



        {/* Social Portals */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <span className="text-[9px] font-mono tracking-widest text-text-secondary uppercase"></span>
          <div className="flex gap-4">
            <motion.a
              href="https://github.com/Ganesh179650/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-accent-cyan/10 hover:text-accent-cyan text-white flex items-center justify-center transition-all border border-white/10"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={16} />
            </motion.a>

            <motion.a
              href="mailto:gr179650@gmail.com"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-accent-primary/10 hover:text-accent-primary text-white flex items-center justify-center transition-all border border-white/10"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={16} />
            </motion.a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
