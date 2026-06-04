import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Github } from 'lucide-react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const contactDetails = [
    {
      icon: <Mail size={24} />,
      label: 'EMAIL ROUTE',
      value: 'gr179650@gmail.com',
      link: 'mailto:gr179650@gmail.com',
      color: 'rgba(56, 189, 248, 0.25)', // Cyan glow
      hoverBorder: 'group-hover:border-[#38bdf8]/30',
      iconColor: 'text-[#38bdf8]'
    },
    {
      icon: <Phone size={24} />,
      label: 'PHONE PORTAL',
      value: '+91 9949411053',
      link: 'tel:+919949411053',
      color: 'rgba(74, 222, 128, 0.25)', // Green glow
      hoverBorder: 'group-hover:border-[#4ade80]/30',
      iconColor: 'text-[#4ade80]'
    },
    {
      icon: <Github size={24} />,
      label: 'GITHUB CONSOLE',
      value: 'github.com/Ganesh179650',
      link: 'https://github.com/Ganesh179650',
      color: 'rgba(244, 114, 182, 0.25)', // Pink glow
      hoverBorder: 'group-hover:border-[#f472b6]/30',
      iconColor: 'text-[#f472b6]'
    },
  ]

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 bg-[#050508] border-t border-white/5 overflow-hidden">
      {/* Background atmospheric blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-purple/3 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Large Statement Heading */}
        <div className="overflow-hidden mb-16 select-none text-center">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[6.5vw] font-display font-extrabold leading-none tracking-tighter text-white uppercase"
          >
            LET'S <span className="bg-gradient-to-r from-accent-primary via-accent-cyan to-accent-pink bg-clip-text text-transparent">BUILD.</span>
          </motion.h2>
        </div>

        {/* 3-Column Direct Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {contactDetails.map((detail, idx) => (
            <motion.a
              key={idx}
              href={detail.link}
              target={detail.link.startsWith('http') ? '_blank' : undefined}
              rel={detail.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass-card p-8 border border-white/5 flex flex-col justify-between items-center text-center group relative overflow-hidden transition-all duration-300 hover:shadow-2xl`}
              style={{
                boxShadow: `0 15px 30px rgba(0, 0, 0, 0.4)`
              }}
            >
              {/* Radial glow background on card hover */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-3xl"
                style={{ backgroundColor: detail.color }}
              />

              {/* Icon Container */}
              <div className={`p-4 bg-white/5 rounded-2xl ${detail.iconColor} border border-white/10 group-hover:scale-110 transition-transform duration-350 z-10`}>
                {detail.icon}
              </div>

              {/* Label & Details */}
              <div className="mt-8 space-y-2 z-10">
                <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase block">
                  {detail.label}
                </span>
                <span className="text-base font-bold text-white tracking-wide group-hover:text-accent-primary transition-colors block break-all">
                  {detail.value}
                </span>
              </div>

              {/* Gloss Sheen strip */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/2 to-transparent pointer-events-none" />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Contact
