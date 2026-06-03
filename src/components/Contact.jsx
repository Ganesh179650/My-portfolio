import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Github, MapPin } from 'lucide-react'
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
      link: 'https://github.com/Ganesh179650/',
    },
    
  ]

  return (
    <section id="contact" className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="neo-text text-4xl md:text-5xl font-bold mb-4 border-4 border-black bg-white p-4 inline-block">
            Get In Touch
          </h2>
          <p className="text-text-secondary text-lg mt-4">
            Have a project in mind? Let's work together to build something amazing.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link?.startsWith('http') ? '_blank' : undefined}
                rel={info.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="glassmorphism glassmorphism-hover p-6 rounded-xl flex items-center gap-4 block"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary">
                  {info.icon}
                </div>
                <div>
                  <p className="text-text-secondary text-sm">{info.label}</p>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
