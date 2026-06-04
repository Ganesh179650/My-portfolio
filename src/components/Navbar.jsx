import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        isScrolled ? 'py-3' : 'py-6'
      }`}
    >
      {/* Navigation Container Bar */}
      <div
        className={`max-w-6xl mx-auto px-6 py-3.5 mx-4 md:mx-auto rounded-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0a0a12]/80 border border-white/5 shadow-[0_15px_30px_rgba(0,0,0,0.4)] backdrop-blur-md' 
            : 'bg-transparent border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="text-xl md:text-2xl font-display font-extrabold tracking-wider bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-pink bg-clip-text text-transparent"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            GANESH.
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-text-secondary hover:text-white font-medium text-sm transition-colors relative py-1"
                whileHover={{ scale: 1.02 }}
              >
                {link.name}
                {/* Micro-dot hover indicator */}
                <span className="absolute bottom-0 left-1/2 w-1 h-1 rounded-full bg-accent-primary transform -translate-x-1/2 opacity-0 hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
            
            {/* Resume Download Link */}
            <motion.a
              href="/GANESH-RESUME.pdf"
              download
              className="relative px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-widest text-[#050508] bg-accent-primary hover:bg-[#5cf293] shadow-[0_5px_15px_rgba(74,222,128,0.2)] transition-all duration-300 flex items-center gap-2"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <FileText size={13} />
              RESUME
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-primary p-2.5 rounded-full bg-white/5 border border-white/5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden mt-3 bg-bg-secondary rounded-2xl shadow-2xl p-6 border border-white/5 backdrop-blur-lg"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-text-secondary hover:text-white font-medium text-base py-1.5 transition-colors border-b border-white/5"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                
                <a
                  href="/GANESH-RESUME.pdf"
                  download
                  className="px-6 py-3 text-center rounded-full text-xs font-mono font-bold tracking-widest text-[#050508] bg-accent-primary hover:bg-[#5cf293] shadow-md flex justify-center items-center gap-2 mt-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FileText size={14} />
                  RESUME
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar
