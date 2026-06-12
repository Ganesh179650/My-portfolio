import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Github } from 'lucide-react'

const contactDetails = [
  {
    icon: <Mail size={28} />,
    label: 'EMAIL',
    value: 'gr179650@gmail.com',
    link: 'mailto:gr179650@gmail.com',
    color: '#FFE600',
  },
  {
    icon: <Phone size={28} />,
    label: 'PHONE',
    value: '+91 9949411053',
    link: 'tel:+919949411053',
    color: '#FF2D78',
  },
  {
    icon: <Github size={28} />,
    label: 'GITHUB',
    value: 'github.com/Ganesh179650',
    link: 'https://github.com/Ganesh179650',
    color: '#00CFFF',
  },
]

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.1 })

  return (
    <section id="contact" ref={ref} className="relative py-32 px-8 md:px-16 bg-nb-black overflow-hidden">
      {/* Top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-nb-purple" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="nb-section-tag">07 — CONTACT</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
          className="font-display font-bold uppercase leading-none mb-4"
          style={{ fontSize: 'clamp(3rem, 11vw, 10rem)' }}
        >
          <span className="text-nb-white">LET'S</span>
          <br />
          <span style={{ color: 'transparent', WebkitTextStroke: '3px #FFE600' }}>BUILD.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-nb-white/50 font-mono text-sm max-w-md mb-16 border-l-4 border-nb-yellow pl-5"
        >
          Open to collaborations, freelance projects, and full-time opportunities.
          Don't hesitate — I respond fast.
        </motion.p>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactDetails.map((detail, idx) => (
            <motion.a
              key={idx}
              href={detail.link}
              target={detail.link.startsWith('http') ? '_blank' : undefined}
              rel={detail.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-nb-black p-8 flex flex-col gap-5 group relative nb-hover-card"
              style={{
                border: `3px solid ${detail.color}`,
                boxShadow: `6px 6px 0px ${detail.color}`,
                transition: 'transform 0.15s, box-shadow 0.15s',
                '--card-accent': detail.color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-3px,-3px)'
                e.currentTarget.style.boxShadow = `9px 9px 0px ${detail.color}`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0,0)'
                e.currentTarget.style.boxShadow = `6px 6px 0px ${detail.color}`
              }}
            >
              {/* Icon block */}
              <div className="p-4 w-fit" style={{ background: detail.color, color: '#0a0a0a' }}>
                {detail.icon}
              </div>

              {/* Label */}
              <div>
                <p className="font-mono font-bold text-[11px] tracking-widest uppercase mb-1" style={{ color: detail.color }}>
                  {detail.label}
                </p>
                <p className="font-bold text-nb-white text-base break-all leading-snug">
                  {detail.value}
                </p>
              </div>

              {/* Arrow indicator */}
              <div
                className="mt-auto font-mono font-bold text-xl"
                style={{ color: detail.color }}
              >
                →
              </div>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-0 h-0"
                style={{
                  borderStyle: 'solid',
                  borderWidth: '0 0 32px 32px',
                  borderColor: `transparent transparent ${detail.color} transparent`,
                }}
              />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Contact
