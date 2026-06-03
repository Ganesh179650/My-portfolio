import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Eye, Globe, Zap, Code, GraduationCap } from 'lucide-react'
import '../styles/morphisms.css'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const highlights = [
    { icon: <Cpu size={22} />, text: 'IoT Systems Development' },
    { icon: <Eye size={22} />, text: 'Computer Vision & AI' },
    { icon: <Globe size={22} />, text: 'Full-Stack Web Development' },
    { icon: <Code size={22} />, text: 'Embedded Systems Programming' },
    { icon: <Zap size={22} />, text: 'Real-time Sensor Integration' },
  ]

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1">
      {/* Decorative Floating Clay Spheres */}
      <div className="absolute top-10 left-10 w-16 h-16 rounded-full bg-accent-secondary/35 animate-clay-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-16 right-20 w-24 h-24 rounded-full bg-accent-primary/25 animate-clay-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 right-10 w-12 h-12 rounded-full bg-accent-highlight/30 animate-clay-float" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-10 left-16 w-20 h-20 rounded-full bg-accent-secondary/20 animate-clay-float" style={{ animationDelay: '3.5s' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            About Me
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded-full mx-auto mt-4 shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
        </motion.div>

        {/* Giant Molded Clay Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="clay-board p-8 md:p-14 text-white relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Molded Profile Image Panel */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.03, rotate: 2 }}
                className="p-4 clay-card w-full max-w-[280px] aspect-square flex items-center justify-center bg-[#1b2745]"
              >
                <div className="w-full h-full rounded-[30px] overflow-hidden border-2 border-accent-primary/20 shadow-inner">
                  <img
                    src="/gani.jpg"
                    alt="Peddireddy Ganesh Reddy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Ganesh";
                    }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Right: Summary & Education Panel */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Professional Summary */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-accent-highlight">
                  Professional Summary
                </h3>
                <p className="text-text-secondary leading-relaxed text-base md:text-lg">
                  Highly motivated B.Tech student and Full-Stack Developer with hands-on experience in Artificial Intelligence, Machine Learning, IoT, Computer Vision, and Web Development.
                </p>
                <p className="text-text-secondary leading-relaxed text-base md:text-lg">
                  Skilled in designing and developing innovative, real-world solutions using Python, Java, OpenCV, ESP32, Arduino, and modern web frameworks.
                </p>
              </div>

              {/* Education section embedded into molded panel */}
              <div className="p-6 clay-card bg-[#1b2745] flex gap-5 items-start">
                <div className="p-3 bg-accent-secondary/20 rounded-2xl text-accent-secondary flex-shrink-0">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">
                    Bachelor of Technology (B.Tech)
                  </h4>
                  <p className="text-accent-primary font-semibold text-sm">
                    Electronics & Communication Engineering / Internet of Things Focus
                  </p>
                  <p className="text-text-secondary text-sm mt-2 leading-relaxed">
                    Developing hardware-software integrations, microcontrollers protocols, sensor networking, and real-time cloud data pipelines.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Highlights Sub-section */}
          <div className="mt-14 pt-10 border-t border-white/5">
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              Highlights
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="clay-badge flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary">
                    {highlight.icon}
                  </div>
                  <span className="text-white text-sm font-semibold">{highlight.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default About
