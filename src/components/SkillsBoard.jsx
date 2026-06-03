import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Eye, Globe, Network } from 'lucide-react'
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
      skills: ['Embedded C', 'Python', 'Java', 'ESP32', 'Arduino', 'Linux (Debian)'],
    },
    {
      title: 'AI & Vision',
      icon: <Eye className="text-accent-primary" size={24} />,
      skills: ['OpenCV', 'MediaPipe', 'Computer Vision'],
    },
    {
      title: 'Web Development',
      icon: <Globe className="text-accent-secondary" size={24} />,
      skills: ['React', 'Node.js', 'MongoDB', 'Firebase', 'GitHub'],
    },
    {
      title: 'Networking & IoT',
      icon: <Network className="text-accent-secondary" size={24} />,
      skills: ['Computer Networks', 'IoT Systems', 'IoT'],
    },
  ]

  return (
    <section id="skills" className="relative py-24 px-6 overflow-hidden bg-clay-grad-1">
      {/* Decorative spheres */}
      <div className="absolute top-10 left-20 w-16 h-16 rounded-full bg-accent-primary/20 animate-clay-float" style={{ animationDelay: '0.4s' }} />
      <div className="absolute bottom-10 right-16 w-20 h-20 rounded-full bg-accent-secondary/25 animate-clay-float" style={{ animationDelay: '1.4s' }} />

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
            Skills
          </h2>
          <div className="w-24 h-2 bg-accent-primary rounded-full mx-auto mt-4 shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
        </motion.div>

        {/* Giant Floating Clay Board */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="clay-board p-8 md:p-14 relative max-w-5xl mx-auto"
        >
          {/* Custom sculpted clay rivets/screws at corners for skeuo-clay feel */}
          <div className="absolute top-5 left-5 w-5 h-5 rounded-full bg-[#1b2745] shadow-inner flex items-center justify-center border border-white/5">
            <div className="w-2 h-2 rounded-full bg-accent-primary/40" />
          </div>
          <div className="absolute top-5 right-5 w-5 h-5 rounded-full bg-[#1b2745] shadow-inner flex items-center justify-center border border-white/5">
            <div className="w-2 h-2 rounded-full bg-accent-primary/40" />
          </div>
          <div className="absolute bottom-5 left-5 w-5 h-5 rounded-full bg-[#1b2745] shadow-inner flex items-center justify-center border border-white/5">
            <div className="w-2 h-2 rounded-full bg-accent-secondary/40" />
          </div>
          <div className="absolute bottom-5 right-5 w-5 h-5 rounded-full bg-[#1b2745] shadow-inner flex items-center justify-center border border-white/5">
            <div className="w-2 h-2 rounded-full bg-accent-secondary/40" />
          </div>

          {/* Grid of Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + catIndex * 0.1 }}
                className="bg-[#0f172a] p-6 md:p-8 rounded-[32px] shadow-[inset_3px_3px_8px_rgba(0,0,0,0.4),inset_-3px_-3px_8px_rgba(255,255,255,0.03)] border border-white/5 flex flex-col"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/5">
                  <div className="p-3 bg-[#1b2745] rounded-2xl shadow-md text-white flex-shrink-0">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Badges Grid */}
                <div className="flex flex-wrap gap-3.5 mt-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ y: -6, scale: 1.05, boxShadow: '0 12px 20px rgba(0,0,0,0.3)' }}
                      whileTap={{ scale: 0.95 }}
                      className="clay-badge text-sm md:text-base cursor-pointer"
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
