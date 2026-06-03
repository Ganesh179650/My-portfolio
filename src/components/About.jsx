import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Eye, Globe, Zap, Code } from 'lucide-react'
import '../styles/morphisms.css'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const highlights = [
    { icon: <Cpu size={24} />, text: 'IoT Systems Development' },
    { icon: <Eye size={24} />, text: 'Computer Vision & AI' },
    { icon: <Globe size={24} />, text: 'Full-Stack Web Development' },
    { icon: <Code size={24} />, text: 'Embedded Systems Programming' },
    { icon: <Zap size={24} />, text: 'Real-time Sensor Integration' },
  ]

  return (
    <section id="about" className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="neo-text text-4xl md:text-5xl font-bold mb-4 border-4 border-black bg-white p-4 inline-block">
            About Me
          </h2>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glassmorphism p-8 md:p-12 rounded-2xl"
        >
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <p className="text-lg md:text-xl text-white leading-relaxed mb-6">
              Highly motivated B.Tech student and Full-Stack Developer with hands-on experience in Artificial Intelligence, Machine Learning, IoT, Computer Vision, and Web Development.
            </p>
            <p className="text-lg md:text-xl text-white leading-relaxed mb-6">
              Skilled in designing and developing innovative, real-world solutions using Python, Java, Angular, OpenCV, ESP32, Arduino, and Firebase.
            </p>
            <p className="text-lg md:text-xl text-white leading-relaxed">
              Strong problem-solving, analytical, and adaptability skills with a passion for leveraging emerging technologies to create scalable and impactful applications.
            </p>
          </motion.div>

          {/* Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Key Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="glassmorphism glassmorphism-hover p-6 rounded-xl flex items-center gap-4"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-12 h-12 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary flex-shrink-0">
                    {highlight.icon}
                  </div>
                  <span className="text-white font-medium">{highlight.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
