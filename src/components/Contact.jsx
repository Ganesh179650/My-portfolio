import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Github } from 'lucide-react'
import '../styles/morphisms.css'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.01,
    rootMargin: "150px 0px 150px 0px"
  })

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'gr179650@gmail.com',
      link: 'mailto:gr179650@gmail.com',
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 9949411053',
      link: 'tel:+919949411053',
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      value: 'github.com/Ganesh179650',
      link: 'https://github.com/Ganesh179650',
    },
  ]

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1">
      {/* Background Spheres */}
      <div className="absolute top-1/4 left-1/4 w-12 h-12 rounded-full bg-accent-primary/20 animate-clay-float" style={{ animationDelay: '0.6s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-16 h-16 rounded-full bg-accent-secondary/20 animate-clay-float" style={{ animationDelay: '1.6s' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={inView ? { duration: 0.6 } : { duration: 1.2, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Get In Touch
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded mx-auto mt-4 shadow-[0_0_10px_rgba(0,180,255,0.5)]" />
          <p className="text-text-secondary text-lg mt-4 font-mono">
            // TELEMETRY_COMMUNICATION_LINK
          </p>
        </motion.div>

        {/* 3-Column Clay Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch justify-center">
          {contactInfo.map((info, index) => {
            const getContactInitialDirection = (idx) => {
              switch (idx % 3) {
                case 0: return { opacity: 0, x: -120, y: 0 }
                case 1: return { opacity: 0, x: 0, y: 120 }
                case 2: return { opacity: 0, x: 120, y: 0 }
                default: return { opacity: 0, y: 120 }
              }
            }

            return (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : undefined}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={getContactInitialDirection(index)}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : getContactInitialDirection(index)}
                transition={inView
                  ? { duration: 0.8, delay: index * 0.1, type: 'spring', damping: 20, stiffness: 65 }
                  : { duration: 1.5, ease: 'easeOut' }
                }
                whileHover={{ scale: 1.05, y: -6 }}
                className="clay-card p-8 flex flex-col items-center text-center gap-5 w-full hover:shadow-2xl"
              >
                <div className="w-16 h-16 rounded bg-[#2A3138] border border-white/5 flex items-center justify-center text-accent-primary flex-shrink-0 shadow-inner">
                  {info.icon}
                </div>
                <div className="min-w-0 flex flex-col items-center">
                  <p className="text-text-secondary text-xs font-bold uppercase tracking-wider">{info.label}</p>
                  <p className="text-white text-base md:text-lg font-bold break-all mt-1">{info.value}</p>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Contact
