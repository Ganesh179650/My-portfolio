import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Github } from 'lucide-react'
import '../styles/morphisms.css'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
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
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Get In Touch
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded-full mx-auto mt-4 shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
          <p className="text-text-secondary text-lg mt-4">
            Let's connect and build something sculpted and smart together.
          </p>
        </motion.div>

        {/* 3-Column Clay Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch justify-center">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              target={info.link.startsWith('http') ? '_blank' : undefined}
              rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="clay-card p-8 flex flex-col items-center text-center gap-5 w-full bg-[#1b2745] hover:shadow-2xl"
            >
              <div className="w-16 h-16 rounded-[22px] bg-accent-primary/15 flex items-center justify-center text-accent-primary flex-shrink-0 shadow-inner">
                {info.icon}
              </div>
              <div className="min-w-0 flex flex-col items-center">
                <p className="text-text-secondary text-xs font-bold uppercase tracking-wider">{info.label}</p>
                <p className="text-white text-base md:text-lg font-bold break-all mt-1">{info.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
