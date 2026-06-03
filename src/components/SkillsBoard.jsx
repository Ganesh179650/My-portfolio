import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Globe, Eye, Network } from 'lucide-react'
import '../styles/morphisms.css'

const SkillsBoard = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Embedded Systems',
      icon: <Cpu className="text-accent-primary" size={24} />,
      skills: ['Embedded C', 'Python', 'JAVA', 'ESP32', 'Arduino', 'Sensor Interfacing'],
      glow: 'shadow-[0_0_15px_rgba(0,217,255,0.1)] border-accent-primary/20',
    },
    {
      title: 'Software & Web',
      icon: <Globe className="text-accent-secondary" size={24} />,
      skills: ['Full-Stack Web Development', 'Git & GitHub', 'Linux (Debian)', 'Firebase'],
      glow: 'shadow-[0_0_15px_rgba(255,0,110,0.1)] border-accent-secondary/20',
    },
    {
      title: 'AI/Vision',
      icon: <Eye className="text-accent-primary" size={24} />,
      skills: ['Computer Vision', 'OpenCV', 'RPi Camera', 'MediaPipe'],
      glow: 'shadow-[0_0_15px_rgba(0,217,255,0.1)] border-accent-primary/20',
    },
    {
      title: 'Other',
      icon: <Network className="text-accent-secondary" size={24} />,
      skills: ['Computer Networks', 'IoT Systems'],
      glow: 'shadow-[0_0_15px_rgba(255,0,110,0.1)] border-accent-secondary/20',
    },
  ]

  return (
    <section id="skills" className="relative py-20 px-4 overflow-hidden">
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
            Skills & Tech Stack
          </h2>

        </motion.div>

        {/* Cyber-morphic Pinned Board */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glassmorphism bg-[#0e1638]/90 p-8 md:p-12 rounded-3xl relative shadow-[0_0_50px_rgba(0,217,255,0.15)] border border-accent-primary/30 max-w-5xl mx-auto"
        >
          {/* Cybernetic Corner Screws/Rivets */}
          <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-zinc-700 border border-zinc-500 shadow-inner flex items-center justify-center">
            <div className="w-0.5 h-3 bg-zinc-950 rotate-45"></div>
          </div>
          <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-zinc-700 border border-zinc-500 shadow-inner flex items-center justify-center">
            <div className="w-3 h-0.5 bg-zinc-950 rotate-12"></div>
          </div>
          <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-zinc-700 border border-zinc-500 shadow-inner flex items-center justify-center">
            <div className="w-0.5 h-3 bg-zinc-950 -rotate-45"></div>
          </div>
          <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-zinc-700 border border-zinc-500 shadow-inner flex items-center justify-center">
            <div className="w-3 h-0.5 bg-zinc-950 rotate-90"></div>
          </div>

          {/* Grid of Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + catIndex * 0.1 }}
                className={`bg-[#050b21]/60 backdrop-blur-sm p-6 rounded-2xl border ${category.glow} relative`}
              >
                {/* Category title badge pinned to the section */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
                  <div className="p-2 bg-white/10 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Badges Grid */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="skeuo-badge px-4 py-2.5 text-white text-sm font-semibold flex items-center justify-center cursor-pointer m-1"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsBoard
