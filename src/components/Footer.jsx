import React from 'react'
import { motion } from 'framer-motion'
import { Github, Mail } from 'lucide-react'
import '../styles/morphisms.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0f172a] border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Copyright Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, type: 'spring', damping: 20, stiffness: 65 }}
            className="text-center md:text-left"
          >
            <p className="text-white text-lg font-bold">
              Peddireddy Ganesh Reddy
            </p>
            <p className="text-text-secondary text-sm mt-1">
              © {currentYear} All rights reserved.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, type: 'spring', damping: 20, stiffness: 65 }}
            className="flex gap-5"
          >
            <motion.a
              href="https://github.com/Ganesh179650/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded bg-[#2A3138] border border-white/5 flex items-center justify-center text-white hover:text-accent-primary transition-colors shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              style={{
                boxShadow: '0 6px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
            >
              <Github size={20} />
            </motion.a>

            <motion.a
              href="mailto:gr179650@gmail.com"
              className="w-12 h-12 rounded bg-[#2A3138] border border-white/5 flex items-center justify-center text-white hover:text-accent-primary transition-colors shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              style={{
                boxShadow: '0 6px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
            >
              <Mail size={20} />
            </motion.a>
          </motion.div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
