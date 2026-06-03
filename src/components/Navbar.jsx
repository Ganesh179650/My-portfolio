import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText } from 'lucide-react'
import '../styles/morphisms.css'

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
      transition={{ duration: 0.6, type: 'spring' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 px-4' : 'py-6 px-6'
      }`}
    >
      {/* Navigation Container Bar (Molded Clay design when scrolled or fixed) */}
      <div
        className={`max-w-7xl mx-auto px-6 py-3 transition-all duration-300 ${
          isScrolled 
            ? 'clay-nav' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="text-2xl font-extrabold bg-gradient-to-r from-accent-primary to-accent-highlight bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ganesh.
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-white hover:text-accent-primary font-semibold text-sm transition-colors relative py-1"
                whileHover={{ scale: 1.05 }}
              >
                {link.name}
              </motion.a>
            ))}
            
            {/* Claymorphism Resume Download Link */}
            <motion.a
              href="/GANESH-RESUME.pdf"
              download
              className="clay-btn clay-btn-primary py-2 px-5 text-xs inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText size={14} />
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white bg-[#1b2745] p-2.5 rounded-[15px] shadow-md border border-white/5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.4, type: 'spring' }}
              className="md:hidden mt-4 bg-[#131c31] rounded-[24px] shadow-2xl p-6 border border-white/5"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-white hover:text-accent-primary font-semibold text-base py-1"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                
                <a
                  href="/GANESH-RESUME.pdf"
                  download
                  className="clay-btn clay-btn-primary py-2.5 px-6 text-sm w-full text-center inline-flex justify-center items-center gap-2 mt-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FileText size={16} />
                  Resume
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
